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

test('the Restore button of the revision dialog loads the revision without an error', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const handle = { createWritable: async () => ({ write: async () => {}, close: async () => {}, abort: async () => {} }), getFile: async () => ({ lastModified: 1, name: 'restore-dialog.drawio' }) };
		const file = new LocalFile(ui, null, 'restore-dialog.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) => file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		ui.fileLoaded(file);
		ui.setFileData('<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/></root></mxGraphModel></diagram></mxfile>');
		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'third', 0, 240, 80, 30);
		await save();
		file.addAllSavedStatus();
		await new Promise((resolve) => file.getRevisions((revs, restoreFn) => {
			const dlg = new RevisionDialog(ui, revs, restoreFn);
			ui.showDialog(dlg.container, 640, 480, true, true);
			dlg.init();
			resolve();
		}, () => resolve()));
	});

	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	const rows = page.locator('div:has(> h3:has-text("Revision History (2 saved)")) tbody tr');
	await rows.last().click();
	await page.waitForFunction(() => !document.body.innerText.includes('Loading...'), null, { timeout: 20000 });
	await page.getByRole('button', { name: 'Restore', exact: true }).click();
	await page.getByText('Are you sure?', { exact: true }).waitFor({ timeout: 20000 });
	await page.locator('button:visible', { hasText: /^OK$/ }).last().click();
	await page.waitForFunction(() => document.body.innerText.includes('Unknown error') || window.__ui.getCurrentFile().isModified(), null, { timeout: 20000 });
	await page.waitForTimeout(800);

	const state = await page.evaluate(() => ({
		error: document.body.innerText.includes('Unknown error'),
		labels: window.__ui.editor.graph.getChildVertices(window.__ui.editor.graph.getDefaultParent()).map((c) => c.value).sort(),
		modified: window.__ui.getCurrentFile().isModified()
	}));
	expect(state.error).toBe(false);
	expect(state.modified).toBe(true);
	expect(state.labels).toEqual(['first']);
});
