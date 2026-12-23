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

test('saving a device file keeps the replaced version as a snapshot', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'test.drawio' })
		};
		const file = new LocalFile(ui, null, 'test.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();

		const match = writes[1].match(/<revision modified="[^"]*">([^<]*)<\/revision>/);

		return {
			count: writes.length,
			firstHasRevision: writes[0].indexOf('<revision') >= 0,
			secondRevisions: (writes[1].match(/<revision\b/g) || []).length,
			snapshot: match != null ? Graph.decompress(match[1]) : null,
			first: writes[0]
		};
	});

	expect(result.count).toBe(2);
	expect(result.firstHasRevision).toBe(false);
	expect(result.secondRevisions).toBe(1);
	expect(result.snapshot).toBe(result.first);
});

test('a device file saved twice keeps the replaced versions as two revision elements after the pages', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const parent = graph.getDefaultParent();
		const writesOf = () => {
			const writes = [];
			const handle = {
				createWritable: async () => ({
					write: async (data) => { writes.push(data); },
					close: async () => {},
					abort: async () => {}
				}),
				getFile: async () => ({ lastModified: 1, name: 'history.drawio' })
			};
			return { writes, handle };
		};
		const save = (file) => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		graph.insertVertex(parent, null, 'first', 0, 0, 80, 30);
		const opened = ui.getFileData();
		const history = writesOf();
		const file = new LocalFile(ui, opened, 'history.drawio', false, history.handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);

		graph.insertVertex(parent, null, 'second', 0, 120, 80, 30);
		await save(file);
		graph.insertVertex(parent, null, 'third', 0, 240, 80, 30);
		await save(file);

		const stored = history.writes[1];
		const revisions = [];
		const re = /<revision modified="([^"]*)">([^<]*)<\/revision>/g;
		let m;
		while ((m = re.exec(stored)) != null) {
			revisions.push({ modified: m[1], snapshot: Graph.decompress(m[2]) });
		}

		const plain = writesOf();
		const plainFile = new LocalFile(ui, ui.getFileData(), 'plain.drawio', false, plain.handle, { lastModified: 1 }, true);
		await save(plainFile);
		const pagesOf = (xml) => (xml.match(/<diagram[\s\S]*?<\/diagram>/g) || []);

		return {
			revisionCount: revisions.length,
			firstIsOpened: revisions.length > 0 && revisions[0].snapshot === opened,
			isoTimes: revisions.every((r) => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(r.modified)),
			pagesMatch: JSON.stringify(pagesOf(stored)) === JSON.stringify(pagesOf(plain.writes[0])),
			revisionsAfterPages: stored.indexOf('<revision') > stored.indexOf('</diagram>')
		};
	});

	expect(result.revisionCount).toBe(2);
	expect(result.firstIsOpened).toBe(true);
	expect(result.isoTimes).toBe(true);
	expect(result.pagesMatch).toBe(true);
	expect(result.revisionsAfterPages).toBe(true);
});

test('twelve saves keep ten snapshots and drop the two oldest', async ({ page }) => {
	const statuses = await page.evaluate(async () => {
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
			getFile: async () => ({ lastModified: 1, name: 'twelve.drawio' })
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'twelve.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const saveThrough = async (label) => {
			ui.setFileData(diagram(label));
			const before = closed;
			ui.actions.get('save').funct();
			await waitUntil(() => closed > before);
		};
		const statusAfter = {};

		for (let n = 1; n <= 12; n++) {
			await saveThrough('v' + n);
			if (n === 10 || n === 12) {
				statusAfter[n] = ui.statusContainer.textContent;
			}
		}

		const revs = await new Promise((resolve) => ui.getRevisions((r) => resolve(r), () => resolve([])));
		const xmls = await Promise.all(revs.map((rev) => new Promise((resolve) => rev.getXml(resolve))));
		const labels = xmls.map((xml) => {
			const m = /value="([^"]*)"/.exec(xml);
			return m != null ? m[1] : null;
		});

		ui.actions.get('revisionHistory').funct();

		return {
			statusAfter10: statusAfter[10],
			statusAfter12: statusAfter[12],
			labels: labels
		};
	});

	await page.waitForSelector('h3:has-text("Revision History (10 saved)")');
	const rows = page.locator('div:has(> h3:has-text("Revision History (10 saved)")) tbody tr');

	expect(statuses.statusAfter10).toContain('Revision History (10)');
	expect(statuses.statusAfter12).toContain('Revision History (10)');
	await expect(rows).toHaveCount(11);
	expect(statuses.labels).toEqual(['v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10', 'v11', 'v12']);
});

test('the first save of a new diagram keeps no snapshot and the second save keeps one', async ({ page }) => {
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
		const dialogWith = (text) => [...document.querySelectorAll('.geDialog')].find((d) => d.innerText.includes(text));
		const clickButton = (dlg, text) => [...dlg.querySelectorAll('button')].find((b) => b.innerText.trim() === text).click();
		const writes = [];
		const handle = {
			createWritable: async () => ({
				write: async (data) => { writes.push(data); },
				close: async () => {},
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'new-diagram.drawio' })
		};
		window.showSaveFilePicker = async () => handle;

		ui.actions.get('new').funct();
		await waitUntil(() => dialogWith('Diagram Name:') != null);
		clickButton(dialogWith('Diagram Name:'), 'Create');
		await waitUntil(() => dialogWith('Diagram Name:') == null);

		ui.setFileData(diagram('first'));
		ui.actions.get('saveAs').funct();
		await waitUntil(() => dialogWith('Save as:') != null);
		const saveDialog = dialogWith('Save as:');
		const where = [...saveDialog.querySelectorAll('select')].find((s) => [...s.options].some((o) => o.value === 'device'));
		where.value = 'device';
		where.dispatchEvent(new Event('change'));
		clickButton(saveDialog, 'Save');
		await waitUntil(() => writes.length > 0);
		const file = ui.getCurrentFile();

		ui.setFileData(diagram('second'));
		ui.actions.get('save').funct();
		await waitUntil(() => writes.length > 1);
		ui.fileLoaded(file);

		ui.actions.get('revisionHistory').funct();

		const match = /<revision modified="[^"]*">([^<]*)<\/revision>/.exec(writes[1]);

		return {
			count: writes.length,
			firstHasRevision: writes[0].indexOf('<revision') >= 0,
			revisions: (writes[1].match(/<revision\b/g) || []).length,
			snapshot: match != null ? Graph.decompress(match[1]) : null,
			first: writes[0]
		};
	});

	await page.waitForSelector('h3:has-text("Revision History (1 saved)")');

	expect(result.count).toBe(2);
	expect(result.firstHasRevision).toBe(false);
	expect(result.revisions).toBe(1);
	expect(result.snapshot).toBe(result.first);
});

test('a two-page file keeps one snapshot that covers both pages', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const page1 = (label) => '<diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram>';
		const page2 = '<diagram id="d2" name="Page-2"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="3" value="page two" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram>';
		const diagrams = (label) => '<mxfile>' + page1(label) + page2 + '</mxfile>';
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
			getFile: async () => ({ lastModified: 1, name: 'two-pages.drawio' })
		};
		ui.setFileData(diagrams('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'two-pages.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);

		ui.setFileData(diagrams('changed'));
		const before = closed;
		ui.actions.get('save').funct();
		await waitUntil(() => closed > before);

		ui.actions.get('revisionHistory').funct();

		const revs = await new Promise((resolve) => ui.getRevisions((r) => resolve(r), () => resolve([])));
		const snapshot = await new Promise((resolve) => revs[0].getXml(resolve));

		return {
			revisionCount: revs.length,
			pageCount: (snapshot.match(/<diagram\b/g) || []).length,
			snapshotHasFirst: snapshot.indexOf('value="first"') >= 0,
			snapshotHasPageTwo: snapshot.indexOf('value="page two"') >= 0
		};
	});

	await page.waitForSelector('h3:has-text("Revision History (1 saved)")');
	const dialog = page.locator('.geDialog').filter({ hasText: 'Revision History (1 saved)' });
	await dialog.locator('tbody tr').nth(1).click();
	await expect(dialog).toContainText('first');
	await dialog.locator('select').selectOption({ index: 1 });
	await expect(dialog).toContainText('page two');

	expect(result.revisionCount).toBe(2);
	expect(result.pageCount).toBe(2);
	expect(result.snapshotHasFirst).toBe(true);
	expect(result.snapshotHasPageTwo).toBe(true);
});
