const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

test('T13: a page lock change is sent as a locked attribute and applied by a second client', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');

	const result = await page.evaluate(() => {
		const ui = window.__ui;
		const copyOf = (p, locked) => {
			const c = Object.create(p);
			c.node = p.node.cloneNode(true);
			if (locked != null) c.node.removeAttribute('locked');
			return c;
		};
		const before = ui.pages.map((p) => copyOf(p));
		const otherClient = ui.pages.map((p) => copyOf(p));
		const target = ui.pages[1];

		target.setPageLocked(true);
		const diff = ui.diffPages(before, ui.pages, {}, {});
		const pageDiff = diff[EditorUi.DIFF_UPDATE][target.getId()];

		const patched = ui.patchPages(otherClient, diff, null, null, null, null, null);
		const applied = patched.find((p) => p.getId() === target.getId());
		const strip = (n) => { const c = n.cloneNode(true); c.removeAttribute('locked'); return c.outerHTML; };

		return {
			diffKeys: Object.keys(pageDiff || {}),
			lockedValue: pageDiff && pageDiff.locked,
			appliedLocked: applied ? applied.isPageLocked() : null,
			otherAttributesUnchanged: applied ? strip(applied.node) === strip(ui.pages[1].node) : false
		};
	});

	expect(result.diffKeys).toEqual(['locked']);
	expect(result.lockedValue).toBe('1');
	expect(result.appliedLocked).toBe(true);
	expect(result.otherAttributesUnchanged).toBe(true);
});
