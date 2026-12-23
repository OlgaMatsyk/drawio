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

const selectLinkedCell = () => {
	const graph = window.__ui.editor.graph;
	graph.setSelectionCell(graph.getChildVertices(graph.getDefaultParent())[0]);
	window.__ui.updateActionStates();
};

test('On a locked page the text, style, data, link, tooltip, delete, cut, layer, cell-lock and replace paths are refused', async ({ page }) => {
	await openFile(page, 'page-locked-link.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	expect(await page.evaluate(() => window.__ui.isCurrentPageLocked())).toBe(true);

	await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		const cell = graph.getChildVertices(graph.getDefaultParent())[0];
		cell.value.setAttribute('label', 'Locked text');
		cell.value.setAttribute('tooltip', 'Locked tooltip');
		graph.refresh(cell);
	});
	const lockedXml = await page.evaluate(xml);
	await page.evaluate(selectLinkedCell);

	expect(await page.evaluate(() => window.__ui.editor.graph.getLabel(window.__ui.editor.graph.getSelectionCell()))).toBe('Locked text');
	expect(await page.evaluate(() => window.__ui.editor.graph.getTooltipForCell(window.__ui.editor.graph.getSelectionCell()))).toBe('Locked tooltip');

	const textBefore = await page.evaluate(() => window.__ui.editor.graph.getLabel(window.__ui.editor.graph.getSelectionCell()));
	await page.evaluate(() => window.__ui.editor.graph.startEditingAtCell(window.__ui.editor.graph.getSelectionCell()));
	expect(await page.evaluate(() => window.__ui.editor.graph.isEditing())).toBe(false);
	expect(await page.evaluate(() => window.__ui.editor.graph.getLabel(window.__ui.editor.graph.getSelectionCell()))).toBe(textBefore);
	expect(await page.evaluate(xml)).toBe(lockedXml);

	for (const name of ['editStyle', 'editData', 'editLink', 'editTooltip', 'cut', 'delete', 'lockUnlock']) {
		expect.soft(await page.evaluate((n) => window.__ui.actions.get(n)?.isEnabled() ?? 'not registered', name), name).toBe(false);
	}
	expect(await page.evaluate(xml)).toBe(lockedXml);
	expect(await page.evaluate(() => window.__ui.editor.graph.isCellEditable(window.__ui.editor.graph.getSelectionCell()))).toBe(false);
	expect(await page.evaluate(() => window.__ui.editor.graph.isCellMovable(window.__ui.editor.graph.getSelectionCell()))).toBe(false);
	expect(await page.evaluate(() => window.__ui.editor.graph.isCellDeletable(window.__ui.editor.graph.getSelectionCell()))).toBe(false);
	expect(await page.evaluate(xml)).toBe(lockedXml);

	await page.evaluate(() => window.__ui.actions.get('delete').funct());
	expect(await page.evaluate(() => window.__ui.editor.graph.getChildVertices(window.__ui.editor.graph.getDefaultParent()).length)).toBe(1);
	expect(await page.evaluate(xml)).toBe(lockedXml);

	const layerCount = await page.evaluate(() => window.__ui.editor.graph.model.getChildCount(window.__ui.editor.graph.model.getRoot()));
	await page.evaluate(() => window.__ui.actions.get('layers').funct());
	const addLayer = page.locator('[title="Add Layer"]').first();
	await expect(addLayer).toBeVisible();
	await addLayer.click();
	expect(await page.evaluate(() => window.__ui.editor.graph.model.getChildCount(window.__ui.editor.graph.model.getRoot()))).toBe(layerCount);
	expect(await page.evaluate(xml)).toBe(lockedXml);

	const layerRow = page.getByRole('listitem').first();
	await expect(layerRow.getByRole('button', { name: 'Hide' })).toBeDisabled();
	await expect(layerRow.getByRole('button', { name: 'Lock/Unlock' })).toBeDisabled();
	await expect(page.locator('a[title="Options"]').first()).toHaveClass(/mxDisabled/);
	await expect(page.locator('a[title="Delete"]').first()).toHaveClass(/mxDisabled/);
	await expect(layerRow).not.toHaveAttribute('draggable', 'true');
	expect(await page.evaluate(() => window.__ui.editor.graph.model.getChildCount(window.__ui.editor.graph.model.getRoot()))).toBe(layerCount);
	expect(await page.evaluate(xml)).toBe(lockedXml);

	await layerRow.dblclick();
	expect(await page.locator('[contenteditable="true"]').count()).toBe(0);
	expect(await page.evaluate(xml)).toBe(lockedXml);

	await page.evaluate(() => window.__ui.actions.get('findReplace').funct());
	const findInput = page.locator('input[placeholder="Find"]').first();
	await findInput.fill('Locked');
	await findInput.press('Enter');
	await expect(page.getByRole('button', { name: 'Replace', exact: true })).toBeDisabled();
	expect(await page.evaluate(xml)).toBe(lockedXml);
});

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

test('On a locked page the page settings background, grid, guides, size and scale do not change', async ({ page }) => {
	await openFile(page, 'page-locked.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	expect(await page.evaluate(() => window.__ui.isCurrentPageLocked())).toBe(true);

	const settings = () => page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		return {
			background: graph.background,
			gridEnabled: graph.isGridEnabled(),
			gridSize: graph.gridSize,
			guidesEnabled: graph.graphHandler.guidesEnabled,
			pageFormat: { width: graph.pageFormat.width, height: graph.pageFormat.height },
			pageScale: graph.pageScale
		};
	});
	const before = await settings();
	const lockedXml = await page.evaluate(xml);

	await page.evaluate(() => window.__ui.actions.get('pageSetup').funct());
	await page.evaluate(() => window.__ui.editor.graph.setGridEnabled(true));
	await page.locator('input[type=number]:visible').first().fill('20');
	await page.getByRole('button', { name: 'Apply', exact: true }).click();

	await page.evaluate(() => window.__ui.setBackgroundColor('#FFEECC'));
	await page.evaluate(() => window.__ui.actions.get('guides').funct());
	await page.evaluate(() => window.__ui.setPageFormat({ width: 1000, height: 800 }));
	await page.evaluate(() => window.__ui.setPageScale(2));

	expect(await settings()).toEqual(before);
	expect(await page.evaluate(xml)).toBe(lockedXml);
});

test('A page locked while its text editor is open on one of its shapes cancels the edit and keeps the text unchanged', async ({ page }) => {
	await openFile(page, 'three-pages.drawio');
	await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		window.__ui.selectPage(window.__ui.pages[0]);
		graph.insertVertex(graph.getDefaultParent(), null, 'Original', 300, 300, 120, 60);
		const cell = graph.getChildVertices(graph.getDefaultParent())[0];
		graph.setSelectionCell(cell);
		graph.startEditingAtCell(cell);
	});
	expect(await page.evaluate(() => window.__ui.editor.graph.isEditing())).toBe(true);

	await page.evaluate(() => window.__ui.editor.graph.cellEditor.textarea.focus());
	await page.keyboard.type('changed');

	const page1Tab = page.locator('div', { has: page.locator('span', { hasText: /^Page-1$/ }) }).last();
	await page1Tab.click({ button: 'right' });
	await page.getByText('Lock page', { exact: true }).click();

	expect(await page.evaluate(() => window.__ui.editor.graph.isEditing())).toBe(false);
	expect(await page.evaluate(() => window.__ui.pages[0].isPageLocked())).toBe(true);

	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
	expect(await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		return graph.getLabel(graph.getChildVertices(graph.getDefaultParent())[0]);
	})).toBe('Original');
});
