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
