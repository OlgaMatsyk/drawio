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

test('saving a browser-storage file keeps the replaced version in the stored entry', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const title = 'revision-storage-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));

		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		const inserted = file.getData();

		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));

		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await callback((ok, fail) => file.save(false, ok, fail));

		const stored = await new Promise((resolve, reject) => StorageFile.getFileContent(ui, title, resolve, reject));
		const match = stored.match(/<revision modified="[^"]*">([^<]*)<\/revision>/g) || [];
		const snapshot = match.length == 1 ? Graph.decompress(match[0].replace(/^[^>]*>|<\/revision>$/g, '')) : null;

		return {
			revisions: match.length,
			snapshot: snapshot,
			inserted: inserted,
			pagesChanged: stored.replace(/\s*<revision\b[^>]*>[^<]*<\/revision>/g, '') !== inserted
		};
	});

	expect(result.revisions).toBe(1);
	expect(result.snapshot).toBe(result.inserted);
	expect(result.pagesChanged).toBe(true);
});
