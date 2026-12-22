const { test, expect } = require('@playwright/test');
const { openFile } = require('./support');

// Page 1 is unlocked and serves as the control for every refused path on page 2.
const probes = {
	insertVertex: () => {
		const graph = window.__ui.editor.graph;
		graph.insertVertex(graph.getDefaultParent(), null, 'new', 300, 300, 50, 50);
	},
	movable: () => window.__ui.editor.graph.isCellMovable(window.__ui.editor.graph.getChildVertices(window.__ui.editor.graph.getDefaultParent())[0]),
	editable: () => window.__ui.editor.graph.isCellEditable(window.__ui.editor.graph.getChildVertices(window.__ui.editor.graph.getDefaultParent())[0]),
	selectFirstCell: () => {
		const graph = window.__ui.editor.graph;
		graph.setSelectionCell(graph.getChildVertices(graph.getDefaultParent())[0]);
		window.__ui.updateActionStates();
	},
	toFrontEnabled: () => window.__ui.actions.get('toFront').isEnabled(),
	groupEnabled: () => window.__ui.actions.get('group').isEnabled(),
	insertImageEnabled: () => window.__ui.actions.get('insertImage').isEnabled(),
	rotationEnabled: () => window.__ui.actions.get('rotation').isEnabled(),
	turnEnabled: () => window.__ui.actions.get('turn').isEnabled(),
	autosizeEnabled: () => window.__ui.actions.get('autosize').isEnabled(),
	layoutMenuEnabled: () => window.__ui.menus.get('layout').enabled
};

const xml = () => new XMLSerializer().serializeToString(window.__ui.editor.getGraphXml());

test('T3: refused edits on a locked page; the same paths on the unlocked page 1 still work', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	expect(await page.evaluate(() => window.__ui.isCurrentPageLocked())).toBe(true);

	const lockedXml = await page.evaluate(xml);
	await page.evaluate(probes.insertVertex);
	expect(await page.evaluate(xml)).toBe(lockedXml);

	await page.evaluate(probes.selectFirstCell);
	expect(await page.evaluate(probes.movable)).toBe(false);
	expect(await page.evaluate(probes.editable)).toBe(false);
	expect(await page.evaluate(probes.toFrontEnabled)).toBe(false);
	expect(await page.evaluate(probes.groupEnabled)).toBe(false);
	expect(await page.evaluate(probes.insertImageEnabled)).toBe(false);
	expect(await page.evaluate(probes.rotationEnabled)).toBe(false);
	expect(await page.evaluate(probes.turnEnabled)).toBe(false);
	expect(await page.evaluate(probes.autosizeEnabled)).toBe(false);
	await page.evaluate(() => window.__ui.updateActionStates());
	expect(await page.evaluate(probes.layoutMenuEnabled)).toBe(false);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	expect(await page.evaluate(() => window.__ui.isCurrentPageLocked())).toBe(false);

	const unlockedXml = await page.evaluate(xml);
	await page.evaluate(probes.insertVertex);
	expect(await page.evaluate(xml)).not.toBe(unlockedXml);
	await page.evaluate(probes.selectFirstCell);
	expect(await page.evaluate(probes.movable)).toBe(true);
	expect(await page.evaluate(probes.editable)).toBe(true);
	expect(await page.evaluate(probes.toFrontEnabled)).toBe(true);
	expect(await page.evaluate(probes.insertImageEnabled)).toBe(true);
	expect(await page.evaluate(probes.rotationEnabled)).toBe(true);
	expect(await page.evaluate(probes.turnEnabled)).toBe(true);
	expect(await page.evaluate(probes.autosizeEnabled)).toBe(true);
	await page.evaluate(() => window.__ui.updateActionStates());
	expect(await page.evaluate(probes.layoutMenuEnabled)).toBe(true);
});
