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

test('removing the revision history from the File menu asks first and the next save writes no history', async ({ page }) => {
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
			getFile: async () => ({ lastModified: 1, name: 'remove-menu.drawio' })
		};
		const file = new LocalFile(ui, null, 'remove-menu.drawio', false, handle, { lastModified: 1 }, true);
		const save = () => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const waitUntil = (cond) => new Promise((resolve) => {
			const poll = () => (cond() ? resolve() : setTimeout(poll, 10));
			poll();
		});
		const fileMenuLabels = () => {
			const popup = new mxPopupMenu();
			popup.init();
			ui.menus.get('file').funct(popup, null);
			return Array.from(popup.div.querySelectorAll('td')).map((td) => td.textContent.trim()).filter((t) => t.length > 0);
		};

		graph.insertVertex(graph.getDefaultParent(), null, 'first', 0, 0, 80, 30);
		await save();
		graph.insertVertex(graph.getDefaultParent(), null, 'second', 0, 120, 80, 30);
		await save();
		ui.fileLoaded(file);
		const second = graph.getChildVertices(graph.getDefaultParent()).find((c) => c.value == 'second');
		graph.model.setValue(second, 'third');
		const countBefore = file.getRevisionCount();

		const labelsBefore = fileMenuLabels();
		const revisionIndex = labelsBefore.indexOf('Revision History...');
		const removeFollows = revisionIndex >= 0 && labelsBefore[revisionIndex + 1] === 'Remove Revision History';

		let confirmText = null;
		const originalConfirm = ui.confirm;
		ui.confirm = (msg, okFn) => { confirmText = msg; okFn(); };
		ui.actions.get('removeRevisionHistory').funct();
		ui.confirm = originalConfirm;

		const modified = file.isModified();
		const diagramLabels = graph.getChildVertices(graph.getDefaultParent()).map((c) => c.value).sort();
		const writesBefore = writes.length;
		ui.actions.get('save').funct();
		await waitUntil(() => writes.length > writesBefore);
		const stored = writes[writes.length - 1];

		const labelsAfter = fileMenuLabels();

		return {
			countBefore,
			removeFollows,
			confirmText,
			modified,
			diagramLabels,
			revisionsInStored: (stored.match(/<revision\b/g) || []).length,
			writesAdded: writes.length - writesBefore,
			countAfter: file.getRevisionCount(),
			removeEntriesAfter: labelsAfter.filter((l) => l === 'Remove Revision History').length,
			revisionEntriesAfter: labelsAfter.filter((l) => l === 'Revision History...').length,
			statusText: ui.statusContainer.textContent
		};
	});

	expect(result.countBefore).toBe(1);
	expect(result.removeFollows).toBe(true);
	expect(result.confirmText).toBe('This removes the revision history from the file, including earlier content that was deleted from the diagram. The current diagram is not changed. The file is changed when you save it. Remove the revision history?');
	expect(result.modified).toBe(true);
	expect(result.diagramLabels).toContain('third');
	expect(result.revisionsInStored).toBe(0);
	expect(result.writesAdded).toBe(1);
	expect(result.countAfter).toBe(0);
	expect(result.removeEntriesAfter).toBe(0);
	expect.soft(result.revisionEntriesAfter).toBe(0);
	expect.soft(result.statusText).not.toContain('Revision History');
});
