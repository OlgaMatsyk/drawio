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

test('a device file lists its snapshot and then the current content', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'revisions.drawio' })
		};
		const file = new LocalFile(ui, null, 'revisions.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const list = () => new Promise((resolve) => file.getRevisions((revs) => resolve(revs)));
		const xmlOf = (rev) => new Promise((resolve) => rev.getXml(resolve));

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		const beforeSnapshots = await list();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		const revs = await list();

		return {
			supported: file.isRevisionHistorySupported(),
			beforeSnapshots: beforeSnapshots.length,
			count: revs.length,
			snapshotXml: await xmlOf(revs[0]),
			currentXml: await xmlOf(revs[1]),
			firstWrite: writes[0],
			lastWrite: writes[1],
			snapshotDate: revs[0].modifiedDate
		};
	});

	expect(result.supported).toBe(true);
	expect(result.beforeSnapshots).toBe(0);
	expect(result.count).toBe(2);
	expect(result.snapshotXml).toBe(result.firstWrite);
	expect(result.currentXml).toBe(result.lastWrite.replace(/\s*<revision\b[^>]*>[^<]*<\/revision>/g, ''));
	expect(result.snapshotDate).toBeTruthy();
});

test('a browser-storage file lists its snapshot and then the current content', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const title = 'revision-list-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));

		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));
		const beforeSnapshots = await new Promise((resolve) => file.getRevisions((revs) => resolve(revs)));

		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await callback((ok, fail) => file.save(false, ok, fail));
		const revs = await new Promise((resolve) => file.getRevisions((r) => resolve(r)));
		const xml = (rev) => new Promise((resolve) => rev.getXml(resolve));

		return {
			supported: file.isRevisionHistorySupported(),
			beforeSnapshots: beforeSnapshots.length,
			count: revs.length,
			snapshotXml: await xml(revs[0]),
			currentXml: await xml(revs[1])
		};
	});

	expect(result.supported).toBe(true);
	expect(result.beforeSnapshots).toBe(0);
	expect(result.count).toBe(2);
	expect(result.snapshotXml).toContain('<mxfile');
	expect(result.currentXml).not.toContain('<revision');
});

test('a device file saved twice lists the current content first and then the snapshots newest first', async ({ page }) => {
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
		let closed = 0;
		const handle = {
			createWritable: async () => ({
				write: async () => {},
				close: async () => { closed++; },
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'listed.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'listed.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const saveThrough = async (label) => {
			ui.setFileData(diagram(label));
			const before = closed;
			ui.actions.get('save').funct();
			await waitUntil(() => closed > before);
		};
		await saveThrough('second');
		await saveThrough('third');

		const revs = await new Promise((resolve) => ui.getRevisions((r) => resolve(r), () => resolve([])));
		const xmls = await Promise.all(revs.map((rev) => new Promise((resolve) => rev.getXml(resolve))));
		const labels = xmls.map((xml) => {
			const m = /value="([^"]*)"/.exec(xml);
			return m != null ? m[1] : null;
		});

		ui.actions.get('revisionHistory').funct();

		return { labels: labels };
	});

	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	const dialog = page.locator('div:has(> h3:has-text("Revision History (2 saved)"))');
	const rows = dialog.locator('tbody tr');

	await expect(rows).toHaveCount(3);
	await expect(rows.nth(0)).toContainText('Current');
	expect(result.labels).toEqual(['first', 'second', 'third']);

	const expectedRowLabels = ['third', 'second', 'first'];
	for (let i = 0; i < expectedRowLabels.length; i++) {
		await rows.nth(i).click();
		await expect(dialog.getByText(expectedRowLabels[i], { exact: true })).toHaveCount(1);
	}
});

test('selecting a version in the Revision History dialog previews it without changing the file', async ({ page }) => {
	await page.evaluate(async () => {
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
		window.__previewWrites = 0;
		const handle = {
			createWritable: async () => {
				window.__previewWrites++;
				return {
					write: async () => {},
					close: async () => { closed++; },
					abort: async () => {}
				};
			},
			getFile: async () => ({ lastModified: 1, name: 'preview.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'preview.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const saveThrough = async (label) => {
			ui.setFileData(diagram(label));
			const before = closed;
			ui.actions.get('save').funct();
			await waitUntil(() => closed > before);
		};
		await saveThrough('second');
		await saveThrough('third');

		ui.actions.get('revisionHistory').funct();
	});
	const writesBefore = await page.evaluate(() => window.__previewWrites);

	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	const dialog = page.locator('div:has(> h3:has-text("Revision History (2 saved)"))');
	const rows = dialog.locator('tbody tr');

	await rows.nth(2).click();
	const preview = dialog.locator('div[style*="left: 240px"]');
	await expect(preview.getByText('first', { exact: true })).toHaveCount(1);

	const after = await page.evaluate(() => ({
		status: window.__ui.statusContainer.textContent,
		writes: window.__previewWrites
	}));
	expect(after.status).not.toContain('Saving');
	expect(after.writes).toBe(writesBefore);
});

test('a file without snapshots opens unchanged and its dialog lists no rows', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		window.__emptyWrites = 0;
		const handle = {
			createWritable: async () => {
				window.__emptyWrites++;
				return { write: async () => {}, close: async () => {}, abort: async () => {} };
			},
			getFile: async () => ({ lastModified: 1, name: 'empty.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'empty.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		ui.updateStatus(() => file.addAllSavedStatus());
	});

	await expect(page.locator('body')).toContainText('first');
	const status = await page.evaluate(() => window.__ui.statusContainer.textContent);
	expect(status).toContain('Revision History (0)');

	const label = await page.evaluate(() => window.__ui.editor.graph.getModel().getCell('2').value);
	expect(label).toBe('first');

	await page.evaluate(() => window.__ui.actions.get('revisionHistory').funct());
	await page.waitForSelector('h3:has-text("Revision History (0 saved)")');
	const dialog = page.locator('div:has(> h3:has-text("Revision History (0 saved)"))');
	await expect(dialog.locator('tbody tr')).toHaveCount(0);

	const writes = await page.evaluate(() => window.__emptyWrites);
	expect(writes).toBe(0);
});
