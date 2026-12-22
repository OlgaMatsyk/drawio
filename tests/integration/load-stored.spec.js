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

test('a device file opened in the editor keeps its replaced version on the first save', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'opened.drawio' })
		};
		const initial = ui.getFileData();
		const file = new LocalFile(ui, initial, 'opened.drawio', false, handle, { lastModified: 1 }, true);
		ui.fileLoaded(file);
		const flagAfterLoad = file.storedVersion;

		graph.insertVertex(graph.getDefaultParent(), null, 'added', 0, 0, 80, 30);
		await new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		return {
			flagAfterLoad: flagAfterLoad,
			count: writes.length,
			revisions: (writes[0].match(/<revision\b/g) || []).length
		};
	});

	expect(result.flagAfterLoad).toBe(true);
	expect(result.count).toBe(1);
	expect(result.revisions).toBe(1);
});

test('a new file that was never loaded keeps no snapshot on its first save', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'new.drawio' })
		};
		const file = new LocalFile(ui, ui.getFileData(), 'new.drawio', false, handle, { lastModified: 1 }, true);
		const flagBefore = file.storedVersion;

		graph.insertVertex(graph.getDefaultParent(), null, 'added', 0, 0, 80, 30);
		await new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));

		return {
			flagBefore: flagBefore,
			revisions: (writes[0].match(/<revision\b/g) || []).length
		};
	});

	expect(result.flagBefore).toBe(false);
	expect(result.revisions).toBe(0);
});
