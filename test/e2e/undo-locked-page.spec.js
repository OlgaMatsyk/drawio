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

const xml = () => new XMLSerializer().serializeToString(window.__ui.editor.getGraphXml());

test('Paste and undo on a locked page leave its XML unchanged, and page 1 still accepts an insert', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');

	await page.evaluate(() => {
		window.__ui.selectPage(window.__ui.pages[0]);
		const graph = window.__ui.editor.graph;
		const cell = graph.insertVertex(graph.getDefaultParent(), null, 'pasted', 300, 300, 50, 50);
		graph.setSelectionCell(cell);
		window.__ui.actions.get('copy').funct();
	});

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	const page2Before = await page.evaluate(xml);
	await page.evaluate(() => window.__ui.actions.get('paste').funct());
	expect(await page.evaluate(xml)).toBe(page2Before);

	await page.evaluate(() => window.__ui.undo());
	expect(await page.evaluate(xml)).toBe(page2Before);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	const page1Before = await page.evaluate(vertexCount);
	await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		graph.insertVertex(graph.getDefaultParent(), null, 'Inserted', 400, 400, 50, 50);
	});
	expect(await page.evaluate(vertexCount)).toBe(page1Before + 1);
});

const tabOf = (page, name) => page.locator('div', { has: page.locator('span', { hasText: new RegExp('^' + name + '$') }) }).last();
const undoHistoryLength = () => window.__ui.editor.undoManager.history.length;

test('Undo and redo on a locked page leave it unchanged and lock or unlock is not in the undo history', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');

	await page.evaluate(() => {
		window.__ui.selectPage(window.__ui.pages[0]);
		const graph = window.__ui.editor.graph;
		graph.insertVertex(graph.getDefaultParent(), null, 'edit', 300, 300, 50, 50);
	});
	const page1After = await page.evaluate(vertexCount);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	const page2Before = await page.evaluate(vertexCount);
	for (let i = 0; i < 3; i++) {
		await page.evaluate(() => window.__ui.undo());
	}
	expect(await page.evaluate(() => window.__ui.statusContainer.textContent)).toContain('This page is locked. Right-click its tab to unlock it.');
	for (let i = 0; i < 3; i++) {
		await page.evaluate(() => window.__ui.redo());
	}
	expect(await page.evaluate(vertexCount)).toBe(page2Before);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	const historyBeforeUnlock = await page.evaluate(undoHistoryLength);
	await tabOf(page, 'Page-2').click({ button: 'right' });
	await page.getByText('Unlock page', { exact: true }).click();
	await page.getByRole('button', { name: 'OK' }).click();
	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(false);
	expect(await page.evaluate(undoHistoryLength)).toBe(historyBeforeUnlock);

	const historyBeforeLock = await page.evaluate(undoHistoryLength);
	await tabOf(page, 'Page-2').click({ button: 'right' });
	await page.getByText('Lock page', { exact: true }).click();
	expect(await page.evaluate(() => window.__ui.pages[1].isPageLocked())).toBe(true);
	expect(await page.evaluate(undoHistoryLength)).toBe(historyBeforeLock);

	await page.evaluate(() => window.__ui.undo());
	expect(await page.evaluate(vertexCount)).toBe(page1After - 1);
});
