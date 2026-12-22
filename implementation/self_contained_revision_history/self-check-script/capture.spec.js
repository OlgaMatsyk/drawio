const { test } = require(process.env.PLAYWRIGHT_PATH || '/workdir/repositories/drawio/tests/node_modules/@playwright/test');
const path = require('path');
const SHOTS = path.join(__dirname, '..', 'screenshots');

test.use({ viewport: { width: 1280, height: 800 } });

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


test('S5 S6: device file list and count', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const writes = [];
		const stubHandle = { createWritable: async () => ({ write: async (d) => { writes.push(d); }, close: async () => {}, abort: async () => {} }), getFile: async () => ({ lastModified: 1, name: 'shots.drawio' }) };
		const file = new LocalFile(ui, null, 'shots.drawio', false, stubHandle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		ui.fileLoaded(file);
		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'third', 0, 240, 80, 30);
		await save();
		file.addAllSavedStatus();
	});
	const status = page.locator('.geStatus, #statusContainer').first();
	await page.waitForFunction(() => window.__ui.statusContainer.textContent.includes('Revision History (2)'));
	await status.screenshot({ path: path.join(SHOTS, 'S6-01-status-count.png') });

	await page.evaluate(() => new Promise((resolve) => { const ui = window.__ui; ui.getRevisions((revs, restoreFn) => { const dlg = new RevisionDialog(ui, revs, restoreFn); ui.showDialog(dlg.container, 640, 480, true, true); dlg.init(); resolve(); }, () => resolve()); }));
	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	await page.waitForTimeout(800);
	await page.screenshot({ path: path.join(SHOTS, 'S5-01-revision-list.png') });
	const dialogTitle = page.locator('h3:has-text("Revision History (2 saved)")').first();
	await dialogTitle.screenshot({ path: path.join(SHOTS, 'S6-02-dialog-title.png') });

});

test('S7: restore shows the snapshot and the unsaved status', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const writes = [];
		const handle = { createWritable: async () => ({ write: async (d) => { writes.push(d); }, close: async () => {}, abort: async () => {} }), getFile: async () => ({ lastModified: 1, name: 'restore.drawio' }) };
		const file = new LocalFile(ui, null, 'restore.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) => file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'third', 0, 240, 80, 30);
		await save();
		window.__restoreFile = file;
	});
	await page.waitForTimeout(500);
	await page.screenshot({ path: path.join(SHOTS, 'S7-01-before-restore.png') });
	await page.evaluate(async () => {
		const file = window.__restoreFile;
		const { revs, restore } = await new Promise((resolve) => file.getRevisions((r, fn) => resolve({ revs: r, restore: fn })));
		const xml = await new Promise((resolve) => revs[0].getXml(resolve));
		restore(xml);
	});
	await page.waitForFunction(() => window.__restoreFile.isModified());
	await page.waitForTimeout(800);
	await page.screenshot({ path: path.join(SHOTS, 'S7-02-restored-unsaved.png') });
});

test('S8: remove revision history from the File menu', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const handle = { createWritable: async () => ({ write: async () => {}, close: async () => {}, abort: async () => {} }), getFile: async () => ({ lastModified: 1, name: 'remove.drawio' }) };
		const file = new LocalFile(ui, null, 'remove.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) => file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		ui.fileLoaded(file);
		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		file.addAllSavedStatus();
	});
	await page.waitForFunction(() => window.__ui.statusContainer.textContent.includes('Revision History (1)'));

	// The File menu does not open for the mouse in this harness (see self-check.md, S8); the action the menu item runs is started directly.
	await page.evaluate(() => window.__ui.actions.get('removeRevisionHistory').funct());
	await page.waitForFunction(() => document.body.innerText.includes('Remove') || document.querySelectorAll('button').length > 0, null, { timeout: 20000 });
	await page.waitForTimeout(500);
	await page.screenshot({ path: path.join(SHOTS, 'S8-02-confirm-dialog.png') });
	await page.locator('button:visible', { hasText: /^OK$/ }).last().click();
	await page.waitForFunction(() => window.__ui.getCurrentFile().revisionHistoryRemoved === true, null, { timeout: 20000 });
	await page.evaluate(async () => {
		const file = window.__ui.getCurrentFile();
		await new Promise((resolve, reject) => file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		file.addAllSavedStatus();
	});
	await page.waitForFunction(() => window.__ui.statusContainer.textContent.includes('Revision History (0)'), null, { timeout: 20000 });
	const text = await page.evaluate(() => window.__ui.statusContainer.textContent);
	require('fs').writeFileSync(path.join(SHOTS, '..', 'output', 'S8-status-text.txt'), 'status text after removal: ' + text + '\n');
	await page.locator('#statusContainer, .geStatus').first().screenshot({ path: path.join(SHOTS, 'S8-03-removed-status.png') });
});

test('S9: over-limit save shows the message', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const writes = [];
		const stubHandle = (w, name) => ({ createWritable: async () => ({ write: async (d) => { w.push(d); }, close: async () => {}, abort: async () => {} }), getFile: async () => ({ lastModified: 1, name: name }) });
		const file = new LocalFile(ui, null, 'too-big.drawio', false, stubHandle(writes, 'too-big.drawio'), { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		ui.fileLoaded(file);
		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		const limit = DrawioFile.MAX_REVISION_CHARS;
		DrawioFile.MAX_REVISION_CHARS = 10;
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		try { await save(); } finally { DrawioFile.MAX_REVISION_CHARS = limit; }
	});
	await page.waitForFunction(() => window.__ui.statusContainer.textContent.includes('could not be saved'));
	await page.locator('#statusContainer, .geStatus').first().screenshot({ path: path.join(SHOTS, 'S9-01-history-not-saved.png') });
});
