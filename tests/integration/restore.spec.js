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

test('a restore of a device file loads the snapshot without writing the file', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'restore.drawio' })
		};
		const file = new LocalFile(ui, null, 'restore.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const list = () => new Promise((resolve) => file.getRevisions((revs, restore) => resolve({ revs, restore })));
		const xmlOf = (rev) => new Promise((resolve) => rev.getXml(resolve));
		const labels = () => graph.getChildVertices(graph.getDefaultParent()).map((c) => c.value).sort();

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();

		const writesBefore = writes.length;
		const { revs, restore } = await list();
		restore(await xmlOf(revs[0]));
		const afterRestore = {
			writesAdded: writes.length - writesBefore,
			modified: file.isModified(),
			autosaveScheduled: file.autosaveThread != null,
			labels: labels(),
			count: file.getRevisionCount()
		};

		await save();
		const after = await list();

		return {
			afterRestore,
			snapshotCountAfterSave: after.revs.length,
			snapshotWithSecond: (await xmlOf(after.revs[1])).includes('second'),
			currentHasSecond: (await xmlOf(after.revs[2])).includes('second')
		};
	});

	expect(result.afterRestore.writesAdded).toBe(0);
	expect(result.afterRestore.modified).toBe(true);
	expect(result.afterRestore.autosaveScheduled).toBe(false);
	expect(result.afterRestore.labels).toEqual(['first']);
	expect(result.afterRestore.count).toBe(1);
	expect(result.snapshotCountAfterSave).toBe(3);
	expect(result.snapshotWithSecond).toBe(true);
	expect(result.currentHasSecond).toBe(false);
});

test('a restore of a browser-storage file loads the snapshot without saving it', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const title = 'restore-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));

		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await callback((ok, fail) => file.save(false, ok, fail));

		let saveCalls = 0;
		const originalSaveFile = file.saveFile;
		file.saveFile = function()
		{
			saveCalls++;
			return originalSaveFile.apply(this, arguments);
		};

		const { revs, restore } = await new Promise((resolve) => file.getRevisions((r, fn) => resolve({ revs: r, restore: fn })));
		const xml = await new Promise((resolve) => revs[0].getXml(resolve));
		restore(xml);

		return {
			saveCalls,
			modified: file.isModified(),
			autosaveScheduled: file.autosaveThread != null,
			restoredHasSecond: graph.getChildVertices(graph.getDefaultParent()).some((c) => c.value == 'second'),
			count: file.getRevisionCount()
		};
	});

	expect(result.saveCalls).toBe(0);
	expect(result.modified).toBe(true);
	expect(result.autosaveScheduled).toBe(false);
	expect(result.restoredHasSecond).toBe(false);
	expect(result.count).toBe(1);
});
