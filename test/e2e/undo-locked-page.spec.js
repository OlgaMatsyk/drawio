const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

const vertexCount = () => window.__ui.editor.graph.getChildVertices(window.__ui.editor.graph.getDefaultParent()).length;

test('T6: undo on a locked page does nothing and undo on an unlocked page works', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');

	await page.evaluate(() => {
		window.__ui.selectPage(window.__ui.pages[0]);
		const graph = window.__ui.editor.graph;
		graph.insertVertex(graph.getDefaultParent(), null, 'edit', 300, 300, 50, 50);
	});
	const page1After = await page.evaluate(vertexCount);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	expect(await page.evaluate(() => window.__ui.isCurrentPageLocked())).toBe(true);
	const page2Before = await page.evaluate(vertexCount);
	await page.evaluate(() => window.__ui.undo());
	expect(await page.evaluate(vertexCount)).toBe(page2Before);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	await page.evaluate(() => window.__ui.undo());
	expect(await page.evaluate(vertexCount)).toBe(page1After - 1);
});
