const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
	await page.route('**/js/main.js', async (route) => {
		const response = await route.fetch();
		const body = (await response.text()).replace('App.main();',
			'App.main(function(u){window.__ui=u;});');
		await route.fulfill({ response, body });
	});
	await page.goto('/index.html?dev=1');
	await page.waitForFunction(() => window.__ui != null, null, { timeout: 150000 });
});

test('a device file lists its snapshot and then the current content', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const writes = [];
		const handle = {
			createWritable: async () => ({
				write: async (data) => { writes.push(data); },
				close: async () => {},
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'revisions.drawio' })
		};
		const file = new LocalFile(ui, null, 'revisions.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const list = () => new Promise((resolve) => file.getRevisions((revs) => resolve(revs)));
		const xmlOf = (rev) => new Promise((resolve) => rev.getXml(resolve));

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		const beforeSnapshots = await list();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		const revs = await list();

		return {
			supported: file.isRevisionHistorySupported(),
			beforeSnapshots: beforeSnapshots.length,
			count: revs.length,
			snapshotXml: await xmlOf(revs[0]),
			currentXml: await xmlOf(revs[1]),
			firstWrite: writes[0],
			lastWrite: writes[1],
			snapshotDate: revs[0].modifiedDate
		};
	});

	expect(result.supported).toBe(true);
	expect(result.beforeSnapshots).toBe(0);
	expect(result.count).toBe(2);
	expect(result.snapshotXml).toBe(result.firstWrite);
	expect(result.currentXml).toBe(result.lastWrite.replace(/\s*<revision\b[^>]*>[^<]*<\/revision>/g, ''));
	expect(result.snapshotDate).toBeTruthy();
});

test('a browser-storage file lists its snapshot and then the current content', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const title = 'revision-list-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));

		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));
		const beforeSnapshots = await new Promise((resolve) => file.getRevisions((revs) => resolve(revs)));

		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await callback((ok, fail) => file.save(false, ok, fail));
		const revs = await new Promise((resolve) => file.getRevisions((r) => resolve(r)));
		const xml = (rev) => new Promise((resolve) => rev.getXml(resolve));

		return {
			supported: file.isRevisionHistorySupported(),
			beforeSnapshots: beforeSnapshots.length,
			count: revs.length,
			snapshotXml: await xml(revs[0]),
			currentXml: await xml(revs[1])
		};
	});

	expect(result.supported).toBe(true);
	expect(result.beforeSnapshots).toBe(0);
	expect(result.count).toBe(2);
	expect(result.snapshotXml).toContain('<mxfile');
	expect(result.currentXml).not.toContain('<revision');
});
