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

test('a restore of a device file loads the snapshot without writing the file', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'restore.drawio' })
		};
		const file = new LocalFile(ui, null, 'restore.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const list = () => new Promise((resolve) => file.getRevisions((revs, restore) => resolve({ revs, restore })));
		const xmlOf = (rev) => new Promise((resolve) => rev.getXml(resolve));
		const labels = () => graph.getChildVertices(graph.getDefaultParent()).map((c) => c.value).sort();

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();

		const writesBefore = writes.length;
		const { revs, restore } = await list();
		restore(await xmlOf(revs[0]));
		const afterRestore = {
			writesAdded: writes.length - writesBefore,
			modified: file.isModified(),
			autosaveScheduled: file.autosaveThread != null,
			labels: labels(),
			count: file.getRevisionCount()
		};

		await save();
		const after = await list();

		return {
			afterRestore,
			snapshotCountAfterSave: after.revs.length,
			snapshotWithSecond: (await xmlOf(after.revs[1])).includes('second'),
			currentHasSecond: (await xmlOf(after.revs[2])).includes('second')
		};
	});

	expect(result.afterRestore.writesAdded).toBe(0);
	expect(result.afterRestore.modified).toBe(true);
	expect(result.afterRestore.autosaveScheduled).toBe(false);
	expect(result.afterRestore.labels).toEqual(['first']);
	expect(result.afterRestore.count).toBe(1);
	expect(result.snapshotCountAfterSave).toBe(3);
	expect(result.snapshotWithSecond).toBe(true);
	expect(result.currentHasSecond).toBe(false);
});

test('a restore of a browser-storage file loads the snapshot without saving it', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const title = 'restore-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));

		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await callback((ok, fail) => file.save(false, ok, fail));

		let saveCalls = 0;
		const originalSaveFile = file.saveFile;
		file.saveFile = function()
		{
			saveCalls++;
			return originalSaveFile.apply(this, arguments);
		};

		const { revs, restore } = await new Promise((resolve) => file.getRevisions((r, fn) => resolve({ revs: r, restore: fn })));
		const xml = await new Promise((resolve) => revs[0].getXml(resolve));
		restore(xml);

		return {
			saveCalls,
			modified: file.isModified(),
			autosaveScheduled: file.autosaveThread != null,
			restoredHasSecond: graph.getChildVertices(graph.getDefaultParent()).some((c) => c.value == 'second'),
			count: file.getRevisionCount()
		};
	});

	expect(result.saveCalls).toBe(0);
	expect(result.modified).toBe(true);
	expect(result.autosaveScheduled).toBe(false);
	expect(result.restoredHasSecond).toBe(false);
	expect(result.count).toBe(1);
});

test('a restore of a device file with a pending autosave loads the version without writing the file', async ({ page }) => {
	await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		const waitUntil = (cond) => new Promise((resolve) => {
			const poll = () => (cond() ? resolve() : setTimeout(poll, 10));
			poll();
		});
		let closed = 0;
		window.__restoreWrites = 0;
		const handle = {
			createWritable: async () => {
				window.__restoreWrites++;
				return {
					write: async () => {},
					close: async () => { closed++; },
					abort: async () => {}
				};
			},
			getFile: async () => ({ lastModified: 1, name: 'restore-pending.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'restore-pending.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		ui.setFileData(diagram('second'));
		const before = closed;
		ui.actions.get('save').funct();
		await waitUntil(() => closed > before);

		file.autosaveDelay = 5000;
		const cell = graph.getChildVertices(graph.getDefaultParent())[0];
		graph.model.setValue(cell, 'third');
		window.__restoreFile = file;
		window.__changedAt = Date.now();
		window.__restoreWritesBefore = window.__restoreWrites;
		ui.actions.get('revisionHistory').funct();
	});

	await page.waitForSelector('h3:has-text("Revision History (1 saved)")');
	const dialog = page.locator('div:has(> h3:has-text("Revision History (1 saved)"))');
	await dialog.locator('tbody tr').nth(1).click();
	await dialog.getByRole('button', { name: 'Restore', exact: true }).click();
	await page.getByRole('button', { name: 'OK', exact: true }).click();

	await page.waitForFunction(() => Date.now() > window.__changedAt + window.__restoreFile.autosaveDelay + 500);

	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const revs = await new Promise((resolve) => window.__restoreFile.getRevisions((r) => resolve(r)));
		const snapshotXml = await new Promise((resolve) => revs[0].getXml(resolve));
		const cellsOf = (xml) => Array.from(mxUtils.parseXml(xml).getElementsByTagName('mxCell'))
			.map((c) => [c.getAttribute('id'), c.getAttribute('value'), c.getAttribute('parent'), c.getAttribute('vertex')]);
		return {
			writes: window.__restoreWrites - window.__restoreWritesBefore,
			labels: ui.editor.graph.getChildVertices(ui.editor.graph.getDefaultParent()).map((c) => c.value),
			status: ui.statusContainer.textContent,
			autosaveScheduled: window.__restoreFile.autosaveThread != null,
			snapshotCells: cellsOf(snapshotXml),
			currentCells: cellsOf(mxUtils.getXml(ui.editor.getGraphXml()))
		};
	});

	expect(result.writes).toBe(0);
	expect(result.labels).toEqual(['first']);
	expect(result.status).toContain('Unsaved changes');
	expect(result.autosaveScheduled).toBe(false);
	expect(result.currentCells).toEqual(result.snapshotCells);
});

test('a restore followed by a save keeps the file as stored before the restore in one new snapshot', async ({ page }) => {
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
		window.__stored = [];
		const handle = {
			createWritable: async () => ({
				write: async (data) => { window.__stored.push(data); },
				close: async () => { closed++; },
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'restore-then-save.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'restore-then-save.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		window.__restoreSaveFile = file;
		for (const label of ['second', 'third']) {
			ui.setFileData(diagram(label));
			const before = closed;
			ui.actions.get('save').funct();
			await waitUntil(() => closed > before);
		}
		window.__storedBeforeRestore = window.__stored.length;
		ui.actions.get('revisionHistory').funct();
	});

	await page.waitForSelector('h3:has-text("Revision History (2 saved)")');
	const dialog = page.locator('div:has(> h3:has-text("Revision History (2 saved)"))');
	await dialog.locator('tbody tr').nth(2).click();
	await dialog.getByRole('button', { name: 'Restore', exact: true }).click();
	await page.getByRole('button', { name: 'OK', exact: true }).click();

	await page.evaluate(async () => {
		const ui = window.__ui;
		const before = window.__stored.length;
		ui.actions.get('save').funct();
		await new Promise((resolve) => {
			const poll = () => (window.__stored.length > before ? resolve() : setTimeout(poll, 10));
			poll();
		});
	});

	const result = await page.evaluate(async () => {
		const file = window.__restoreSaveFile;
		const revs = await new Promise((resolve) => file.getRevisions((r) => resolve(r)));
		const xmlOf = (rev) => new Promise((resolve) => rev.getXml(resolve));
		const stored = window.__stored[window.__stored.length - 1];
		return {
			snapshotCount: revs.length - 1,
			storedRevisionElements: (stored.match(/<revision\b/g) || []).length,
			newestSnapshotHoldsThird: (await xmlOf(revs[revs.length - 2])).includes('value="third"'),
			storedShowsFirst: stored.includes('value="first"') && !stored.includes('value="third"'),
			writesAfterRestore: window.__stored.length - window.__storedBeforeRestore
		};
	});

	expect(result.snapshotCount).toBe(3);
	expect(result.storedRevisionElements).toBe(3);
	expect(result.newestSnapshotHoldsThird).toBe(true);
	expect(result.storedShowsFirst).toBe(true);
	expect(result.writesAfterRestore).toBe(1);
});
