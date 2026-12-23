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

test('saving a device file keeps the replaced version as a snapshot', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'test.drawio' })
		};
		const file = new LocalFile(ui, null, 'test.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();

		const match = writes[1].match(/<revision modified="[^"]*">([^<]*)<\/revision>/);

		return {
			count: writes.length,
			firstHasRevision: writes[0].indexOf('<revision') >= 0,
			secondRevisions: (writes[1].match(/<revision\b/g) || []).length,
			snapshot: match != null ? Graph.decompress(match[1]) : null,
			first: writes[0]
		};
	});

	expect(result.count).toBe(2);
	expect(result.firstHasRevision).toBe(false);
	expect(result.secondRevisions).toBe(1);
	expect(result.snapshot).toBe(result.first);
});

test('a device file saved twice keeps the replaced versions as two revision elements after the pages', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const parent = graph.getDefaultParent();
		const writesOf = () => {
			const writes = [];
			const handle = {
				createWritable: async () => ({
					write: async (data) => { writes.push(data); },
					close: async () => {},
					abort: async () => {}
				}),
				getFile: async () => ({ lastModified: 1, name: 'history.drawio' })
			};
			return { writes, handle };
		};
		const save = (file) => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		graph.insertVertex(parent, null, 'first', 0, 0, 80, 30);
		const opened = ui.getFileData();
		const history = writesOf();
		const file = new LocalFile(ui, opened, 'history.drawio', false, history.handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);

		graph.insertVertex(parent, null, 'second', 0, 120, 80, 30);
		await save(file);
		graph.insertVertex(parent, null, 'third', 0, 240, 80, 30);
		await save(file);

		const stored = history.writes[1];
		const revisions = [];
		const re = /<revision modified="([^"]*)">([^<]*)<\/revision>/g;
		let m;
		while ((m = re.exec(stored)) != null) {
			revisions.push({ modified: m[1], snapshot: Graph.decompress(m[2]) });
		}

		const plain = writesOf();
		const plainFile = new LocalFile(ui, ui.getFileData(), 'plain.drawio', false, plain.handle, { lastModified: 1 }, true);
		await save(plainFile);
		const pagesOf = (xml) => (xml.match(/<diagram[\s\S]*?<\/diagram>/g) || []);

		return {
			revisionCount: revisions.length,
			firstIsOpened: revisions.length > 0 && revisions[0].snapshot === opened,
			isoTimes: revisions.every((r) => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(r.modified)),
			pagesMatch: JSON.stringify(pagesOf(stored)) === JSON.stringify(pagesOf(plain.writes[0])),
			revisionsAfterPages: stored.indexOf('<revision') > stored.indexOf('</diagram>')
		};
	});

	expect(result.revisionCount).toBe(2);
	expect(result.firstIsOpened).toBe(true);
	expect(result.isoTimes).toBe(true);
	expect(result.pagesMatch).toBe(true);
	expect(result.revisionsAfterPages).toBe(true);
});
