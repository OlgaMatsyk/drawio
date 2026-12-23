const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

test('T10 (default theme): a locked tab shows the icon and its menu offers Unlock page', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	expect(await page.evaluate(() => Editor.currentTheme)).toBe('kennedy');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await expect(page.locator('.gePageTab img[alt="Locked"][title="Locked"]')).toHaveCount(1);
	await page.locator('.gePageTab', { hasText: 'Page-2' }).click({ button: 'right' });
	await expect(page.getByText('Unlock page', { exact: true })).toBeVisible();
	await expect(page.getByText('Lock page', { exact: true })).toHaveCount(0);
	await page.keyboard.press('Escape');
});

test('T10 (simple theme): a locked tab shows the icon and its menu offers Unlock page', async ({ page }) => {
	await openFile(page, 'page-locked.drawio', 'simple');
	expect(await page.evaluate(() => Editor.currentTheme)).toBe('simple');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await expect(page.locator('.gePageTab img[alt="Locked"][title="Locked"]')).toHaveCount(1);
	await expect(page.locator('.gePageTab', { hasText: 'Page-2' }).locator('img[alt="Locked"]')).toHaveAttribute('title', 'Locked');
	await page.locator('.gePageTab', { hasText: 'Page-2' }).click({ button: 'right' });
	await expect(page.getByText('Unlock page', { exact: true })).toBeVisible();
	await expect(page.getByText('Lock page', { exact: true })).toHaveCount(0);
	await page.keyboard.press('Escape');
});

test('T10 (sketch theme): the footer page list shows the lock icon on the locked page', async ({ page }) => {
	await openFile(page, 'page-locked.drawio', 'sketch');
	expect(await page.evaluate(() => Editor.currentTheme)).toBe('sketch');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await page.getByRole('button', { name: 'Page-1' }).click();
	await expect(page.locator('img[alt="Locked"][title="Locked"]:visible')).toHaveCount(1);
});

test('T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => { window.__ui.editor.graph.setEnabled(false); window.__ui.selectPage(window.__ui.pages[0]); });

	await expect(page.locator('.gePageTab img[alt="Locked"][title="Locked"]')).toHaveCount(1);
	await page.locator('.gePageTab', { hasText: 'Page-2' }).click({ button: 'right' });
	await expect(page.getByText('Unlock page', { exact: true })).toHaveCount(0);
	await expect(page.getByText('Lock page', { exact: true })).toHaveCount(0);
	await page.keyboard.press('Escape');
});
