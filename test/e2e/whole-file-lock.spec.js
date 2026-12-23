const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

const tabOf = (page, name) => page.locator('div', { has: page.locator('span', { hasText: new RegExp('^' + name + '$') }) }).last();
const menuItem = (page, label) => page.locator('.mxPopupMenu tr', { hasText: label });
const xml = () => new XMLSerializer().serializeToString(window.__ui.editor.getGraphXml());

test('A whole-file lock still disables editing and page actions, and a page lock change does not alter the whole-file lock', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');
	await page.evaluate(() => {
		window.__ui.selectPage(window.__ui.pages[0]);
		window.__ui.getCurrentFile().setLocked(true);
	});
	expect(await page.evaluate(() => window.__ui.getCurrentFile().isLocked())).toBe(true);
	const before = await page.evaluate(xml);

	await page.evaluate(() => window.__ui.actions.get('insertRectangle').funct());
	expect(await page.evaluate(xml)).toBe(before);

	await tabOf(page, 'Page-2').click({ button: 'right' });
	await expect(menuItem(page, 'Lock page')).toHaveCount(0);
	await expect(menuItem(page, 'Unlock page')).toHaveCount(0);
	await page.keyboard.press('Escape');

	await expect(tabOf(page, 'Page-2').locator('img[alt="Locked"]')).toHaveCount(0);
	expect(await page.evaluate(() => window.__ui.getCurrentFile().isLocked())).toBe(true);

	await page.evaluate(() => window.__ui.actions.get('properties').funct());
	await expect(page.locator('.geDialogCheckRow', { hasText: 'Locked' }).locator('input[type="checkbox"]')).toBeChecked();
	await page.keyboard.press('Escape');
});
