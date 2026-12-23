const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

const tabOf = (page, name) => page.locator('div', { has: page.locator('span', { hasText: new RegExp('^' + name + '$') }) }).last();
const hint = 'This page is locked. Right-click its tab to unlock it.';

test('the page lock texts are English and none of them calls the lock secure or a permission', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await tabOf(page, 'Page-2').click({ button: 'right' });
	const menuEntry = page.getByText('Unlock page', { exact: true });
	await expect(menuEntry).toBeVisible();
	const menuText = await menuEntry.textContent();
	await page.keyboard.press('Escape');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	const lockIcon = page.locator('.gePageTab img[alt="Locked"]');
	await expect(lockIcon).toHaveCount(1);
	const tooltip = await lockIcon.getAttribute('title');

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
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
	const status = await page.evaluate(() => window.__ui.statusContainer.textContent);
	await page.evaluate(() => window.__ui.editor.graph.stopEditing(true));

	expect(menuText).toBe('Unlock page');
	expect(tooltip).toBe('Locked');
	expect(status).toContain(hint);

	const forbidden = /secure|security|permission|password/i;
	for (const text of [menuText, tooltip, status]) {
		expect(text).not.toMatch(forbidden);
	}
});
