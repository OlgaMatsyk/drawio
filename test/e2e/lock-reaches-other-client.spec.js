const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

test('T13: a page lock change is sent as a locked attribute and applied by a second client', async ({ page, context }) => {
	await openFile(page, 'three-pages.drawio');

	const diff = await page.evaluate(() => {
		const ui = window.__ui;
		const copyOf = (p) => {
			const c = Object.create(p);
			c.node = p.node.cloneNode(true);
			return c;
		};
		const before = ui.pages.map((p) => copyOf(p));
		ui.pages[1].setPageLocked(true);
		return JSON.parse(JSON.stringify(ui.diffPages(before, ui.pages, {}, {})));
	});
	const pageId = await page.evaluate(() => window.__ui.pages[1].getId());
	const pageDiff = diff.u[pageId];
	expect(Object.keys(pageDiff || {})).toEqual(['locked']);
	expect(pageDiff.locked).toBe('1');

	const second = await context.newPage();
	await openFile(second, 'three-pages.drawio');
	const applied = await second.evaluate((d) => {
		const ui = window.__ui;
		const strip = (n) => {
			const c = n.cloneNode(true);
			c.removeAttribute('locked');
			return c.outerHTML;
		};
		const beforeHtml = strip(ui.pages[1].node);
		ui.pages = ui.patchPages(ui.pages, d, null, null, null, null, null);
		ui.updateTabContainer();
		return {
			locked: ui.pages[1].isPageLocked(),
			otherAttributesUnchanged: strip(ui.pages[1].node) === beforeHtml
		};
	}, diff);

	expect(applied.locked).toBe(true);
	expect(applied.otherAttributesUnchanged).toBe(true);
	await expect(second.locator('.gePageTab img[alt="Locked"][title="Locked"]')).toHaveCount(1);
	await second.close();
});
