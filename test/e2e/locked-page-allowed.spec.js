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

test('T4: on a locked page print, follow link, tooltip and Find without replace still work', async ({ page }) => {
	await openFile(page, 'page-locked-link.drawio');
	await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
	expect(await page.evaluate(() => window.__ui.isCurrentPageLocked())).toBe(true);

	const linked = await page.evaluate(() => {
		const graph = window.__ui.editor.graph;
		const cell = graph.getChildVertices(graph.getDefaultParent())[0];
		graph.setSelectionCell(cell);
		window.__ui.updateActionStates();
		return {
			tooltip: graph.getTooltipForCell(cell),
			link: graph.getLinkForCell(cell),
			openLinkEnabled: window.__ui.actions.get('openLink').isEnabled(),
			printEnabled: window.__ui.actions.get('print').isEnabled(),
			findEnabled: window.__ui.actions.get('findReplace').isEnabled()
		};
	});
	expect(linked.link).toBe('https://example.com/');
	expect(String(linked.tooltip)).toContain('Locked link');
	expect(linked.openLinkEnabled).toBe(true);
	expect(linked.printEnabled).toBe(true);
	expect(linked.findEnabled).toBe(true);

	const opened = await page.evaluate(() => {
		window.__opened = [];
		window.open = (url) => { window.__opened.push(url); return null; };
		window.__ui.actions.get('openLink').funct();
		return window.__opened;
	});
	expect(opened).toEqual(['https://example.com/']);

	const found = await page.evaluate(() => {
		window.__ui.showSearchWindow(false);
		return window.__ui.findWindow != null && window.__ui.findWindow.window.isVisible();
	});
	expect(found).toBe(true);

	const printed = await page.evaluate(() => {
		const ui = window.__ui;
		try {
			ui.actions.get('print').funct();
			return 'ran';
		} catch (e) {
			return 'error: ' + e.message;
		}
	});
	expect(printed).toBe('ran');
});

test('on a locked page select all, zoom, copy and each export format still work and the locked page is exported', async ({ page }) => {
	test.setTimeout(180000);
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
		const results = {};
		for (const name of ['copy', 'copyAsImage', 'copyAsSvg']) {
			try {
				window.__ui.actions.get(name).funct();
				results[name] = 'ran';
			} catch (e) {
				results[name] = 'error: ' + e.message;
			}
		}
		return results;
	});
	expect(copied).toEqual({ copy: 'ran', copyAsImage: 'ran', copyAsSvg: 'ran' });

	const exportOnLockedPage = async (name, allPages = false, confirm = true) => {
		await openFile(page, 'page-locked.drawio');
		await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
		await page.evaluate(([name, allPages, confirm]) => {
			const ui = window.__ui;
			window.__saved = [];
			window.__dialogs = [];
			ui.saveData = (...a) => window.__saved.push({ name: String(a[0]), data: String(a[2]) });
			ui.showDialog = (div) => {
				window.__dialogs.push(div.outerHTML);
				window.__dialogEl = div;
			};
			ui.showExportDialog = (title, embed, btn, help, cb) => {
				cb('1', false, false, false, false, true, '0', false, true, '', false, null, null, false, false, '', false, allPages);
			};
			ui.actions.get(name).funct();
			if (confirm && window.__dialogEl) {
				window.__dialogEl.querySelector('.gePrimaryBtn').click();
			}
		}, [name, allPages, confirm]);
		if (confirm) {
			await page.waitForFunction(() => window.__saved.length > 0);
		}
		return page.evaluate(() => ({ saved: window.__saved, dialogs: window.__dialogs }));
	};

	const png = await exportOnLockedPage('exportPng');
	expect(png.saved).toHaveLength(1);
	expect(png.saved[0].name).toContain('Page-2');
	expect(png.saved[0].data.length).toBeGreaterThan(0);

	const jpg = await exportOnLockedPage('exportJpg');
	expect(jpg.saved).toHaveLength(1);
	expect(jpg.saved[0].name).toContain('Page-2');
	expect(jpg.saved[0].data.length).toBeGreaterThan(0);

	const svg = await exportOnLockedPage('exportSvg');
	expect(svg.saved).toHaveLength(1);
	expect(svg.saved[0].data).toContain('Page-2');

	const pdf = await exportOnLockedPage('exportPdf', false, false);
	expect(pdf.dialogs).toHaveLength(1);

	const xml = await exportOnLockedPage('exportXml');
	expect(xml.saved).toHaveLength(1);
	expect(xml.saved[0].data).toContain('Page-2');

	const html = await exportOnLockedPage('exportHtml');
	expect(html.saved).toHaveLength(1);
	expect(html.saved[0].data).toContain('Page-2');

	const all = await exportOnLockedPage('exportSvg', true);
	expect(all.saved.some((file) => file.data.includes('Page-2'))).toBe(true);
});
