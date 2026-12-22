const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

test('T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	expect(await page.evaluate(() => window.__ui.isCurrentPageLocked())).toBe(true);

	const selected = await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		graph.selectAll();
		return graph.getSelectionCount();
	});
	expect(selected).toBeGreaterThan(0);

	const scaleBefore = await page.evaluate(() => window.__ui.editor.graph.view.scale);
	await page.evaluate(() => window.__ui.editor.graph.zoomIn());
	expect(await page.evaluate(() => window.__ui.editor.graph.view.scale)).toBeGreaterThan(scaleBefore);

	const copied = await page.evaluate(() => {
		const ui = window.__ui;
		const results = {};
		for (const name of ['copy', 'copyAsSvg', 'copyAsImage']) {
			try {
				ui.actions.get(name).funct();
				results[name] = 'ran';
			} catch (e) {
				results[name] = 'error: ' + e.message;
			}
		}
		return results;
	});
	expect(copied).toEqual({ copy: 'ran', copyAsSvg: 'ran', copyAsImage: 'ran' });

	const svg = await page.evaluate(() => {
		const svgNode = window.__ui.editor.graph.getSvg(null, 1, 0);
		return new XMLSerializer().serializeToString(svgNode);
	});
	expect(svg).toContain('Page-2');

	const xml = await page.evaluate(() => mxUtils.getXml(window.__ui.editor.getGraphXml()));
	expect(xml).toContain('Page-2');
});
