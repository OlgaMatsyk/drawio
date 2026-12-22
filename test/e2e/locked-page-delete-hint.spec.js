const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

const hint = 'This page is locked. Right-click its tab to unlock it.';

test('T11: a refused double-click or Delete on a locked page shows the hint', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	const status = () => page.evaluate(() => window.__ui.statusContainer.textContent);

	const center = await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		const cell = graph.getChildVertices(graph.getDefaultParent())[0];
		graph.setSelectionCell(cell);
		graph.scrollCellToVisible(cell);
		const state = graph.view.getState(cell);
		const rect = graph.container.getBoundingClientRect();
		const c = graph.container;
		return { x: rect.left + state.getCenterX() - c.scrollLeft, y: rect.top + state.getCenterY() - c.scrollTop };
	});
	await page.mouse.dblclick(center.x, center.y);
	await expect.poll(status).toContain(hint);
	await page.evaluate(() => window.__ui.editor.graph.stopEditing(true));

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		graph.setSelectionCells(graph.getChildVertices(graph.getDefaultParent()));
	});
	await page.keyboard.press('Delete');
	await expect.poll(status).toContain(hint);
	await page.screenshot({ path: test.info().outputPath('T11-locked-hint.png') });
});
