const { test, expect } = require('@playwright/test');
const { openFile, fixture } = require('./support');

const savedXml = () => new XMLSerializer().serializeToString(window.__ui.getXmlFileData(true, false, true));

// Reads the saved file in the page, where DOMParser exists.
const savedDiagrams = (xml) => {
	const doc = new DOMParser().parseFromString(xml, 'text/xml');
	return {
		root: doc.getElementsByTagName('mxfile')[0].hasAttribute('locked'),
		diagrams: Array.from(doc.getElementsByTagName('diagram')).map((d) => ({
			name: d.getAttribute('name'),
			locked: d.hasAttribute('locked') ? d.getAttribute('locked') : null,
			body: d.textContent
		}))
	};
};

const tabOf = (page, name) => page.locator('div', { has: page.locator('span', { hasText: new RegExp('^' + name + '$') }) }).last();

test('T7: a lock is saved as locked="1" on its page and reopens locked', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');
	await page.evaluate(() => window.__ui.setPageLock(window.__ui.pages[1], true));

	const xml = await page.evaluate(savedXml);
	const saved = await page.evaluate(savedDiagrams, xml);
	expect(saved.diagrams[1].locked).toBe('1');
	expect(saved.diagrams[0].locked).toBe(null);

	await page.goto('/index.html?dev=1#R' + encodeURIComponent(xml));
	await page.waitForFunction(() => window.__ui && window.__ui.pages && window.__ui.pages.length === 3);
	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(true);
	expect(await page.evaluate(() => window.__ui.pages[0].isPageLocked())).toBe(false);
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	await expect(page.locator('.gePageTab img[alt="Locked"]')).toHaveCount(1);
});

test('T8: a file with no locked attribute is saved without one', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');
	const xml = await page.evaluate(savedXml);
	const out = await page.evaluate(savedDiagrams, xml);
	const inp = await page.evaluate(savedDiagrams, fixture('three-pages.drawio'));

	expect(out.root).toBe(false);
	expect(out.diagrams.length).toBe(inp.diagrams.length);
	out.diagrams.forEach((d, i) => {
		expect(d.locked).toBe(null);
		expect(d.name).toBe(inp.diagrams[i].name);
		expect(d.body).toBe(inp.diagrams[i].body);
	});
	await expect(page.locator('.gePageTab img[alt="Locked"]')).toHaveCount(0);
});

test('T9: unlocking a page keeps the cell-level lock of its shapes and the file lock', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));

	await tabOf(page, 'Page-2').click({ button: 'right' });
	await page.getByText('Unlock page', { exact: true }).click();
	await page.getByRole('button', { name: 'OK' }).click();
	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(false);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	const cellLocked = await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		return graph.isCellLocked(graph.getChildVertices(graph.getDefaultParent())[0]);
	});
	expect(cellLocked).toBe(true);

	const xml = await page.evaluate(savedXml);
	const saved = await page.evaluate(savedDiagrams, xml);
	expect(saved.root).toBe(false);
	expect(saved.diagrams[1].locked).toBe(null);
});
