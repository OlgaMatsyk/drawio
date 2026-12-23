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

test('a device file shows its snapshot count in the status bar and the dialog title', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const handle = {
			createWritable: async () => ({
				write: async () => {},
				close: async () => {},
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'counted.drawio' })
		};
		const file = new LocalFile(ui, ui.getFileData(), 'counted.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const countBeforeSave = file.getRevisionCount();

		graph.insertVertex(graph.getDefaultParent(), null, 'added', 0, 0, 80, 30);
		await new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		file.addAllSavedStatus();

		const dlg = new RevisionDialog(ui, [], null);
		return {
			countBeforeSave: countBeforeSave,
			count: file.getRevisionCount(),
			status: ui.statusContainer.textContent,
			title: dlg.container.querySelector('h3').textContent
		};
	});

	expect(result.countBeforeSave).toBe(0);
	expect(result.count).toBe(1);
	expect(result.status).toContain('Revision History (1)');
	expect(result.title).toBe('Revision History (1 saved)');
});

test('a device file loaded with snapshots shows their count after load', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'loaded.drawio' })
		};
		const save = (file) => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const first = new LocalFile(ui, ui.getFileData(), 'loaded.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(first);
		graph.insertVertex(graph.getDefaultParent(), null, 'one', 0, 0, 80, 30);
		await save(first);
		graph.insertVertex(graph.getDefaultParent(), null, 'two', 0, 120, 80, 30);
		await save(first);

		const loaded = new LocalFile(ui, writes[writes.length - 1], 'loaded.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(loaded);
		loaded.addAllSavedStatus();

		return {
			count: loaded.getRevisionCount(),
			status: ui.statusContainer.textContent
		};
	});

	expect(result.count).toBe(2);
	expect(result.status).toContain('Revision History (2)');
});

test('the status bar link and the dialog title show the number of kept snapshots after each change', async ({ page }) => {
	const steps = await page.evaluate(async () => {
		const ui = window.__ui;
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		const waitUntil = (cond) => new Promise((resolve) => {
			const poll = () => (cond() ? resolve() : setTimeout(poll, 10));
			poll();
		});
		let closed = 0;
		window.__countedWrites = [];
		const handle = {
			createWritable: async () => ({
				write: async (data) => { window.__countedWrites.push(data); },
				close: async () => { closed++; },
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'counted-steps.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'counted-steps.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const save = async (label) => {
			ui.setFileData(diagram(label));
			const before = closed;
			ui.actions.get('save').funct();
			await waitUntil(() => closed > before);
		};
		const link = () => {
			const m = ui.statusContainer.textContent.match(/Revision History \((\d+)\)/);
			return m ? m[1] : null;
		};
		const out = {};
		await save('second');
		out.afterFirstSave = link();
		await save('third');
		out.afterSecondSave = link();
		window.__countedSave = save;
		window.__countedFile = file;
		window.__countedLink = link;
		return out;
	});
	expect(steps.afterFirstSave).toBe('1');
	expect(steps.afterSecondSave).toBe('2');

	await page.evaluate(() => window.__ui.actions.get('revisionHistory').funct());
	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	const dialog = page.locator('div:has(> h3:has-text("Revision History (2 saved)"))');
	await page.getByRole('dialog').getByRole('button', { name: 'Close', exact: true }).click();

	await page.evaluate(() => window.__ui.actions.get('revisionHistory').funct());
	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	await dialog.locator('tbody tr').nth(2).click();
	await dialog.getByRole('button', { name: 'Restore', exact: true }).click();
	await page.getByRole('button', { name: 'OK', exact: true }).click();

	const afterRestore = await page.evaluate(() => window.__countedLink());
	expect(afterRestore).toBeNull();

	await page.evaluate(async () => {
		const ui = window.__ui;
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		ui.setFileData(diagram('fourth'));
		ui.actions.get('save').funct();
	});
	await page.waitForFunction(() => window.__countedLink() === '3');

	const removed = await page.evaluate(async () => {
		const ui = window.__ui;
		const originalConfirm = ui.confirm;
		ui.confirm = (msg, okFn) => okFn();
		ui.actions.get('removeRevisionHistory').funct();
		ui.confirm = originalConfirm;
		const before = window.__countedWrites.length;
		ui.actions.get('save').funct();
		await new Promise((resolve) => {
			const poll = () => (window.__countedWrites.length > before ? resolve() : setTimeout(poll, 10));
			poll();
		});
		const stored = window.__countedWrites[window.__countedWrites.length - 1];
		return { link: window.__countedLink(), revisionElements: (stored.match(/<revision\b/g) || []).length };
	});
	expect.soft(removed.link).toBeNull();
	expect(removed.revisionElements).toBe(0);
});
