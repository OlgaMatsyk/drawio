const { test } = require(process.env.PLAYWRIGHT_PATH || '/workdir/repositories/drawio/tests/node_modules/@playwright/test');
const path = require('path');
const SHOTS = path.join(__dirname, '..', 'screenshots');


async function dismissLoadError(page) {
	const msg = page.getByText('Not a diagram file', { exact: true });
	if (await msg.isVisible().catch(() => false)) {
		await page.locator('button:visible', { hasText: /^OK$/ }).last().click();
		await msg.waitFor({ state: 'detached', timeout: 10000 }).catch(() => {});
		await page.waitForTimeout(300);
	}
}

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

test('S7: restore from the revision dialog', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const handle = { createWritable: async () => ({ write: async () => {}, close: async () => {}, abort: async () => {} }), getFile: async () => ({ lastModified: 1, name: 'restore.drawio' }) };
		const file = new LocalFile(ui, null, 'restore.drawio', false, handle, { lastModified: 1 }, true);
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
		await new Promise((resolve) => file.getRevisions((revs, restoreFn) => { const dlg = new RevisionDialog(ui, revs, restoreFn); ui.showDialog(dlg.container, 640, 480, true, true); dlg.init(); resolve(); }, () => resolve()));
	});
	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	const rows = page.locator('div:has(> h3:has-text("Revision History (2 saved)")) tbody tr');
	await rows.last().click();
	await page.waitForFunction(() => !document.body.innerText.includes('Loading...'), null, { timeout: 20000 });
	await page.waitForTimeout(1000);
	await page.screenshot({ path: path.join(SHOTS, 'S7-01-before-restore.png') });
	await page.getByRole('button', { name: 'Restore', exact: true }).click();
	await page.getByText('Are you sure?', { exact: true }).waitFor({ timeout: 20000 });
	await page.locator('button:visible', { hasText: /^OK$/ }).last().click();
	await page.waitForFunction(() => document.body.innerText.includes('Unknown error') || window.__ui.getCurrentFile().isModified(), null, { timeout: 20000 });
	await page.waitForTimeout(800);
	await page.evaluate(() => window.__ui.hideDialog());
	await dismissLoadError(page);
	await page.getByText('Revision History (2 saved)', { exact: true }).waitFor({ state: 'detached', timeout: 20000 });
	await page.waitForTimeout(500);
	await page.screenshot({ path: path.join(SHOTS, 'S7-02-after-restore-click.png') });
});

test('S8: remove revision history from the File menu', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const handle = { createWritable: async () => ({ write: async () => {}, close: async () => {}, abort: async () => {} }), getFile: async () => ({ lastModified: 1, name: 'remove.drawio' }) };
		const file = new LocalFile(ui, null, 'remove.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) => file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		ui.fileLoaded(file);
		ui.setFileData('<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/></root></mxGraphModel></diagram></mxfile>');
		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		file.addAllSavedStatus();
	});
	await page.waitForFunction(() => window.__ui.statusContainer.textContent.includes('Revision History (1)'));
	await page.evaluate(() => {
		const b = [...document.querySelectorAll('.geMenubar a.geItem')].find((e) => e.textContent === 'File');
		['mousedown', 'mouseup', 'click'].forEach((t) => b.dispatchEvent(new MouseEvent(t, { bubbles: true })));
	});
	await page.getByText('Remove Revision History', { exact: false }).first().waitFor({ timeout: 20000 });
	await page.waitForTimeout(500);
	await dismissLoadError(page);
	await page.evaluate(() => {
		const b = [...document.querySelectorAll('.geMenubar a.geItem')].find((e) => e.textContent === 'File');
		['mousedown', 'mouseup', 'click'].forEach((t) => b.dispatchEvent(new MouseEvent(t, { bubbles: true })));
	});
	await page.getByText('Remove Revision History', { exact: false }).first().waitFor({ timeout: 20000 });
	await page.waitForTimeout(500);
	const popupShown = await page.getByText('Not a diagram file', { exact: true }).isVisible();
	require('fs').writeFileSync(path.join(SHOTS, '..', 'output', 'S8-popup.txt'), popupShown ? 'An "Error loading file: Not a diagram file" popup is on screen over the File menu in the picture S8-01.\n' : 'No error popup on screen.\n');
	await page.screenshot({ path: path.join(SHOTS, 'S8-01-file-menu.png') });
	await page.evaluate(() => window.__ui.actions.get('removeRevisionHistory').funct());
	await page.locator('button:visible', { hasText: /^OK$/ }).last().waitFor({ timeout: 20000 });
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
