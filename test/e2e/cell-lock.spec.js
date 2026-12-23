const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

test('On an unlocked page the cell-level lock action still locks a shape, and the shape keeps its locked style', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	const cellId = await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		const cell = graph.insertVertex(graph.getDefaultParent(), null, 'Rectangle', 300, 300, 100, 60);
		graph.setSelectionCell(cell);
		return cell.getId();
	});

	const before = await page.evaluate((id) => {
		const cell = window.__ui.editor.graph.getModel().getCell(id);
		return { x: cell.geometry.x, y: cell.geometry.y };
	}, cellId);

	await page.evaluate(() => window.__ui.actions.get('lockUnlock').funct());

	expect(await page.evaluate((id) => window.__ui.editor.graph.getModel().getCell(id).getStyle(), cellId)).toContain('locked=1');
	expect(await page.evaluate((id) => window.__ui.editor.graph.isCellMovable(window.__ui.editor.graph.getModel().getCell(id)), cellId)).toBe(false);

	const center = await page.evaluate((id) => {
		const graph = window.__ui.editor.graph;
		const state = graph.view.getState(graph.getModel().getCell(id));
		const rect = graph.container.getBoundingClientRect();
		return { x: rect.left + state.x + state.width / 2, y: rect.top + state.y + state.height / 2 };
	}, cellId);
	await page.mouse.move(center.x, center.y);
	await page.mouse.down();
	await page.mouse.move(center.x + 80, center.y + 80, { steps: 8 });
	await page.mouse.up();

	const after = await page.evaluate((id) => {
		const cell = window.__ui.editor.graph.getModel().getCell(id);
		return { x: cell.geometry.x, y: cell.geometry.y };
	}, cellId);
	expect(after).toEqual(before);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	await expect(page.locator('.gePageTab').first().locator('img[alt="Locked"]')).toHaveCount(0);
});
