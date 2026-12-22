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

test('removing the revision history of a device file takes effect on the next save', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'remove.drawio' })
		};
		const file = new LocalFile(ui, null, 'remove.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		const countBefore = file.getRevisionCount();

		const action = ui.actions.get('removeRevisionHistory');
		file.revisionHistoryRemoved = true;
		file.setModified(true);
		const modifiedAfterRequest = file.isModified();

		await save();
		const stored = writes[writes.length - 1];

		return {
			countBefore,
			modifiedAfterRequest,
			hasAction: action != null,
			revisionsInStored: (stored.match(/<revision\b/g) || []).length,
			flagCleared: file.revisionHistoryRemoved === false,
			countAfter: file.getRevisionCount(),
			diagramKept: stored.indexOf('second') >= 0
		};
	});

	expect(result.countBefore).toBe(1);
	expect(result.modifiedAfterRequest).toBe(true);
	expect(result.hasAction).toBe(true);
	expect(result.revisionsInStored).toBe(0);
	expect(result.flagCleared).toBe(true);
	expect(result.countAfter).toBe(0);
	expect(result.diagramKept).toBe(true);
});
