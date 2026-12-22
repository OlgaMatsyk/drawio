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
