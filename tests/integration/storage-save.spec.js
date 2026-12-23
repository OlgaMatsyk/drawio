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

test('saving a browser-storage file keeps the replaced version in the stored entry', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const title = 'revision-storage-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));

		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		const inserted = file.getData();

		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));

		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await callback((ok, fail) => file.save(false, ok, fail));

		const stored = await new Promise((resolve, reject) => StorageFile.getFileContent(ui, title, resolve, reject));
		const match = stored.match(/<revision modified="[^"]*">([^<]*)<\/revision>/g) || [];
		const snapshot = match.length == 1 ? Graph.decompress(match[0].replace(/^[^>]*>|<\/revision>$/g, '')) : null;

		return {
			revisions: match.length,
			snapshot: snapshot,
			inserted: inserted,
			pagesChanged: stored.replace(/\s*<revision\b[^>]*>[^<]*<\/revision>/g, '') !== inserted
		};
	});

	expect(result.revisions).toBe(1);
	expect(result.snapshot).toBe(result.inserted);
	expect(result.pagesChanged).toBe(true);
});

test('a browser-storage file saved twice keeps two snapshots of the replaced versions in its stored entry', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const diagram = (label) => '<mxfile><diagram id="d1" name="Page-1"><mxGraphModel><root>' +
			'<mxCell id="0"/><mxCell id="1" parent="0"/>' +
			'<mxCell id="2" value="' + label + '" vertex="1" parent="1"><mxGeometry x="0" y="0" width="80" height="30" as="geometry"/></mxCell>' +
			'</root></mxGraphModel></diagram></mxfile>';
		const title = 'revision-two-saves-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));
		const stored = () => new Promise((resolve, reject) => StorageFile.getFileContent(ui, title, resolve, reject));

		ui.setFileData(diagram('first'));
		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));
		ui.fileLoaded(file);

		const labelOf = (data) => (data.match(/value="([^"]*)"/) || [])[1];
		const pagesOf = (xml) => xml.replace(/\s*<revision\b[^>]*>[^<]*<\/revision>/g, '');
		const waitForPages = async (label) => {
			for (let i = 0; i < 300; i++) {
				if (labelOf(pagesOf(await stored())) === label) return;
				await new Promise((resolve) => setTimeout(resolve, 50));
			}
			throw new Error('stored entry never showed label ' + label);
		};
		const saveThrough = async (label) => {
			ui.setFileData(diagram(label));
			ui.actions.get('save').funct();
			await waitForPages(label);
		};

		await saveThrough('second');
		await saveThrough('third');

		const xml = await stored();
		const revisions = [];
		const re = /<revision modified="([^"]*)">([^<]*)<\/revision>/g;
		let m;
		while ((m = re.exec(xml)) != null) {
			revisions.push(Graph.decompress(m[2]));
		}

		return {
			revisionCount: revisions.length,
			firstLabel: revisions.length > 0 ? labelOf(revisions[0]) : null,
			secondLabel: revisions.length > 1 ? labelOf(revisions[1]) : null,
			pagesLabel: labelOf(pagesOf(xml))
		};
	});

	expect(result.revisionCount).toBe(2);
	expect(result.firstLabel).toBe('first');
	expect(result.secondLabel).toBe('second');
	expect(result.pagesLabel).toBe('third');
});
