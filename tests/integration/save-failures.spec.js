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

test('a replaced version over the size limit is not kept and the save still succeeds', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'too-big.drawio' })
		};
		const file = new LocalFile(ui, null, 'too-big.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const snapshots = () => (writes[writes.length - 1].match(/<revision\b/g) || []).length;

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		const limit = DrawioFile.MAX_REVISION_CHARS;
		DrawioFile.MAX_REVISION_CHARS = 10;
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		try {
			await save();
		} finally {
			DrawioFile.MAX_REVISION_CHARS = limit;
		}

		return {
			snapshots: snapshots(),
			saved: writes.length == 2,
			message: ui.statusContainer.textContent,
			count: file.getRevisionCount()
		};
	});

	expect(result.saved).toBe(true);
	expect(result.snapshots).toBe(0);
	expect(result.count).toBe(0);
	expect(result.message).toContain('could not be saved');
});

test('a browser-storage file that refuses the history is stored again without it', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const title = 'refused-storage-' + Date.now() + '.drawio';
		const callback = (fn) => new Promise((resolve, reject) => fn(resolve, (e) =>
			reject(new Error(String(e && e.message ? e.message : e)))));
		const hasHistory = (items) => items.some((item) => item.data != null && item.data.indexOf('<revision') >= 0);

		const file = new StorageFile(ui, null, title);
		file.updateFileData();
		await callback((ok, fail) => StorageFile.doInsertFile(file, ok, fail));
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await callback((ok, fail) => file.save(false, ok, fail));
		const countBefore = file.getRevisionCount();

		const setDatabaseItem = ui.setDatabaseItem;
		const setLocalData = ui.setLocalData;
		ui.setDatabaseItem = function(key, items, success, error)
		{
			if (hasHistory(items))
			{
				if (error != null) error({message: 'refused'});
				return;
			}
			return setDatabaseItem.apply(this, arguments);
		};
		ui.setLocalData = function(key, data, fn)
		{
			if (data.indexOf('<revision') >= 0) throw new Error('refused');
			return setLocalData.apply(this, arguments);
		};

		try
		{
			graph.insertVertex(graph.getDefaultParent(), null, 'third', 0, 240, 80, 30);
			await callback((ok, fail) => file.save(false, ok, fail));
		}
		finally
		{
			ui.setDatabaseItem = setDatabaseItem;
			ui.setLocalData = setLocalData;
		}

		const stored = await new Promise((resolve, reject) => StorageFile.getFileContent(ui, title, resolve, reject));
		return {
			countBefore: countBefore,
			storedRevisions: (stored.match(/<revision\b/g) || []).length,
			storedHasThird: stored.indexOf('third') >= 0 || Graph.decompress(stored).indexOf('third') >= 0,
			count: file.getRevisionCount(),
			message: ui.statusContainer.textContent
		};
	});

	expect(result.countBefore).toBe(1);
	expect(result.storedRevisions).toBe(0);
	expect(result.count).toBe(0);
	expect(result.message).toContain('could not be saved');
});
