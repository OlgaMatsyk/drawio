const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

const tabOf = (page, name) => page.locator('div', { has: page.locator('span', { hasText: new RegExp('^' + name + '$') }) }).last();
const menuItem = (page, label) => page.locator('.mxPopupMenu tr', { hasText: label }).first();

test('T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await tabOf(page, 'Page-2').click({ button: 'right' });
	await expect(menuItem(page, 'Rename')).toHaveAttribute('aria-disabled', 'true');
	await expect(menuItem(page, 'Remove')).toHaveAttribute('aria-disabled', 'true');
	await expect(menuItem(page, 'Move')).not.toHaveAttribute('aria-disabled', 'true');
	await page.screenshot({ path: test.info().outputPath('T5-locked-tab-menu.png') });
	await page.keyboard.press('Escape');

	await tabOf(page, 'Page-2').click({ button: 'right' });
	await menuItem(page, 'Duplicate').click();

	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(true);
	expect(await page.evaluate(() => window.__ui.pages[2].isPageLocked())).toBe(false);
	expect(await page.evaluate(() => window.__ui.pages.length)).toBe(4);
});
