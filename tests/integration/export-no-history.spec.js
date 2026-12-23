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

test('an export of a file with history carries no revision and the stored file keeps it', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'export.drawio' })
		};
		const file = new LocalFile(ui, null, 'export.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const list = () => new Promise((resolve) => file.getRevisions((revs) => resolve(revs)));

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		const revs = await list();

		const exported = ui.getXmlFileData(true, false, true);
		const exportedXml = mxUtils.getXml(exported);
		return {
			snapshots: revs.length,
			stored: writes[writes.length - 1],
			exported: exportedXml
		};
	});

	expect(result.snapshots).toBe(2);
	expect(result.stored).toContain('<revision');
	expect(result.exported).toContain('<mxfile');
	expect(result.exported).not.toContain('<revision');
});

test('a file with two revisions exports without revision elements while its stored data keeps them', async ({ page }) => {
	const requests = [];
	page.on('request', (request) => requests.push(request.url() + ' ' + (request.postData() || '')));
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
			getFile: async () => ({ lastModified: 1, name: 'export-two.drawio' })
		};
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		const waitFor = async (cond) => {
			for (let i = 0; i < 300 && !cond(); i++) await new Promise((r) => setTimeout(r, 50));
		};
		ui.setFileData(diagram('first'));
		const file = new LocalFile(ui, ui.getFileData(), 'export-two.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		for (const label of ['second', 'third']) {
			ui.setFileData(diagram(label));
			const before = writes.length;
			ui.actions.get('save').funct();
			await waitFor(() => writes.length > before);
		}

		const captured = {};
		const formats = ['xml', 'html', 'svg'];
		ui.saveData = (filename, format, data) => { captured[format] = data; };
		for (const format of formats) {
			ui.downloadFile(format, true);
		}
		await waitFor(() => formats.every((f) => captured[f] != null));

		const copied = [];
		navigator.clipboard.writeText = async (text) => { copied.push(String(text)); };
		graph.selectAll();
		ui.actions.get('copy').funct();
		await waitFor(() => copied.length > 0);

		const stored = writes[writes.length - 1];
		return {
			storedRevisions: (stored.match(/<revision\b/g) || []).length,
			exported: Object.fromEntries(formats.map((f) => [f, captured[f] == null ? null : String(captured[f]).slice(0, 200000)])),
			copied: copied.length ? copied[0] : null
		};
	});

	expect(result.storedRevisions).toBe(2);
	for (const request of requests) {
		expect.soft(request, 'request sent during the export steps').not.toContain('<revision');
	}
	for (const format of ['xml', 'html', 'svg']) {
		expect.soft(result.exported[format], format).not.toBeNull();
		expect.soft(result.exported[format] || '', format).not.toContain('<revision');
	}
	expect.soft(result.copied, 'copy').not.toBeNull();
	expect.soft(result.copied || '', 'copy').not.toContain('<revision');
});
