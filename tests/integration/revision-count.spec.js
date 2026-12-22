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
