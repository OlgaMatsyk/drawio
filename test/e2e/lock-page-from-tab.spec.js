const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

const tabOf = (page, name) => page.locator('div', { has: page.locator('span', { hasText: new RegExp('^' + name + '$') }) }).last();

test('T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	let nativeDialogs = 0;
	page.on('dialog', () => nativeDialogs++);

	await tabOf(page, 'Page-2').click({ button: 'right' });
	await page.getByText('Lock page', { exact: true }).click();

	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(true);
	expect(nativeDialogs).toBe(0);
	expect(await page.evaluate(() => window.__ui.editor.modified)).toBe(true);
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	await expect(page.locator('.gePageTab img[alt="Locked"]')).toHaveCount(1);
	await expect(page.locator('.gePageTab img[alt="Locked"]')).toHaveAttribute('title', 'Locked');
	await page.screenshot({ path: test.info().outputPath('T1-lock-page.png') });
});

test('T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await tabOf(page, 'Page-2').click({ button: 'right' });
	await page.getByText('Unlock page', { exact: true }).click();
	await expect(page.getByText('Unlock this page?')).toBeVisible();
	await page.getByRole('button', { name: 'Cancel' }).click();
	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(true);
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	await expect(page.locator('.gePageTab img[alt="Locked"]')).toHaveCount(1);

	await tabOf(page, 'Page-2').click({ button: 'right' });
	await page.getByText('Unlock page', { exact: true }).click();
	await page.getByRole('button', { name: 'OK' }).click();
	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(false);
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	await expect(page.locator('.gePageTab img[alt="Locked"]')).toHaveCount(0);
});

test('Locking a page other than the current one leaves the current page editable', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await tabOf(page, 'Page-3').click({ button: 'right' });
	await page.getByText('Lock page', { exact: true }).click();
	expect(await page.evaluate(() => window.__ui.pages[2].isPageLocked())).toBe(true);
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	const xml = () => page.evaluate(() => new XMLSerializer().serializeToString(window.__ui.editor.getGraphXml()));
	const insertText = (text) => page.evaluate((label) => {
		const graph = window.__ui.editor.graph;
		graph.insertVertex(graph.getDefaultParent(), null, label, 300, 300, 50, 50);
	}, text);

	const page1Before = await xml();
	await insertText('current');
	expect(await xml()).not.toBe(page1Before);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[2]));
	const lockedBefore = await xml();
	await insertText('refused');
	expect(await xml()).toBe(lockedBefore);
});
