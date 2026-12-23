const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
	await page.route('**/js/main.js', async (route) => {
		const response = await route.fetch();
		const body = (await response.text()).replace('App.main();',
			'App.main(function(u){window.__ui=u;});');
		await route.fulfill({ response, body });
	});
	await page.goto('/index.html?dev=1');
	await page.waitForFunction(() => window.__ui != null, null, { timeout: 150000 });
});

test('a device file opened in the editor keeps its replaced version on the first save', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const writes = [];
		const handle = {
			createWritable: async () => ({
				write: async (data) => { writes.push(data); },
				close: async () => {},
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'opened.drawio' })
		};
		const initial = ui.getFileData();
		const file = new LocalFile(ui, initial, 'opened.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const flagAfterLoad = file.storedVersion;

		graph.insertVertex(graph.getDefaultParent(), null, 'added', 0, 0, 80, 30);
		await new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		return {
			flagAfterLoad: flagAfterLoad,
			count: writes.length,
			revisions: (writes[0].match(/<revision\b/g) || []).length
		};
	});

	expect(result.flagAfterLoad).toBe(true);
	expect(result.count).toBe(1);
	expect(result.revisions).toBe(1);
});

test('a new file that was never loaded keeps no snapshot on its first save', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const writes = [];
		const handle = {
			createWritable: async () => ({
				write: async (data) => { writes.push(data); },
				close: async () => {},
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'new.drawio' })
		};
		const file = new LocalFile(ui, ui.getFileData(), 'new.drawio', false, handle, { lastModified: 1 }, true);
		const flagBefore = file.storedVersion;

		graph.insertVertex(graph.getDefaultParent(), null, 'added', 0, 0, 80, 30);
		await new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		return {
			flagBefore: flagBefore,
			revisions: (writes[0].match(/<revision\b/g) || []).length
		};
	});

	expect(result.flagBefore).toBe(false);
	expect(result.revisions).toBe(0);
});

test('a file with one unreadable snapshot of three opens with its diagram and lists the two readable snapshots', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		const waitUntil = (cond) => new Promise((resolve) => {
			const poll = () => (cond() ? resolve() : setTimeout(poll, 10));
			poll();
		});
		const writes = [];
		let closed = 0;
		const handle = {
			createWritable: async () => ({
				write: async (data) => { writes.push(data); },
				close: async () => { closed++; },
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'unreadable.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'unreadable.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const saveThrough = async (label) => {
			ui.setFileData(diagram(label));
			const before = closed;
			ui.actions.get('save').funct();
			await waitUntil(() => closed > before);
		};
		await saveThrough('second');
		await saveThrough('third');
		await saveThrough('fourth');

		let revisionIndex = 0;
		const stored = writes[writes.length - 1].replace(/<revision\b([^>]*)>([^<]*)<\/revision>/g,
			(match, attrs) => (++revisionIndex === 2) ? '<revision' + attrs + '>not-a-compressed-xml</revision>' : match);

		const loaded = new LocalFile(ui, stored, 'unreadable.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(loaded);
		loaded.addAllSavedStatus();

		const revs = await new Promise((resolve) => ui.getRevisions((r) => resolve(r), () => resolve([])));
		const xmls = await Promise.all(revs.map((rev) => new Promise((resolve) => rev.getXml(resolve))));
		const labels = xmls.map((xml) => {
			const m = /value="([^"]*)"/.exec(xml);
			return m != null ? m[1] : null;
		});
		const cell = ui.editor.graph.model.getCell('2');

		return {
			shown: cell != null ? ui.editor.graph.getLabel(cell) : null,
			count: loaded.getRevisionCount(),
			status: ui.statusContainer.textContent,
			labels: labels
		};
	});

	expect(result.shown).toBe('fourth');
	expect(result.count).toBe(2);
	expect(result.status).toContain('Revision History (2)');
	expect(result.labels).toEqual(['first', 'third', 'fourth']);

	await page.evaluate(() => window.__ui.actions.get('revisionHistory').funct());
	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	const dialog = page.locator('div:has(> h3:has-text("Revision History (2 saved)"))');
	await expect(dialog.locator('tbody tr')).toHaveCount(3);
	await expect(dialog.locator('tbody tr').nth(0)).toContainText('Current');

	const rows = dialog.locator('tbody tr');
	const preview = dialog.locator('div[style*="left: 240px"]');
	const expectedRowLabels = ['fourth', 'third', 'first'];
	for (let i = 0; i < expectedRowLabels.length; i++) {
		await rows.nth(i).click();
		await expect(preview.getByText(expectedRowLabels[i], { exact: true })).toHaveCount(1);
	}
});

test('a file that fails to load still opens when its snapshots are read', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		const waitUntil = (cond) => new Promise((resolve) => {
			const poll = () => (cond() ? resolve() : setTimeout(poll, 10));
			poll();
		});
		const writes = [];
		let closed = 0;
		const handle = {
			createWritable: async () => ({
				write: async (data) => { writes.push(data); },
				close: async () => { closed++; },
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'damaged.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'damaged.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		ui.setFileData(diagram('second'));
		const before = closed;
		ui.actions.get('save').funct();
		await waitUntil(() => closed > before);

		let replaced = false;
		const stored = writes[writes.length - 1].replace(/(<diagram\b[^>]*>)[\s\S]*?(<\/diagram>)/,
			(match, open, close) => { replaced = true; return open + 'not-a-compressed-diagram' + close; });

		const loaded = new LocalFile(ui, stored, 'damaged.drawio', false, handle, { lastModified: 1 }, true);
		let loadError = null;
		try {
			ui.fileLoaded(loaded);
		} catch (e) {
			loadError = String(e && e.message ? e.message : e);
		}
		loaded.addAllSavedStatus();

		const revs = await new Promise((resolve) => ui.getRevisions((r) => resolve(r), () => resolve([])));
		return {
			replaced: replaced,
			loadError: loadError,
			shownLabels: Object.values(ui.editor.graph.model.cells).filter((c) => c.vertex).map((c) => String(c.value)),
			revisionCount: revs.length - 1
		};
	});

	expect(result.replaced).toBe(true);
	expect(result.loadError).toBeNull();
	expect(result.shownLabels.some((label) => label === 'first' || label === 'second')).toBe(true);
	expect(result.revisionCount).toBe(1);
});
