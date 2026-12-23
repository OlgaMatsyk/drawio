const { test, expect } = require('@playwright/test');
const { openEditor } = require('./support/editor');

test.beforeEach(async ({ page }) => {
	await openEditor(page);
});

test('saving a typical diagram with history is not noticeably slower than without it', async ({ page }) => {
	const result = await page.evaluate(async () => {
		const ui = window.__ui;
		const graph = ui.editor.graph;
		const parent = graph.getDefaultParent();
		const handleFor = (writes) => ({
			createWritable: async () => ({
				write: async (data) => { writes.push(data); },
				close: async () => {},
				abort: async () => {}
			}),
			getFile: async () => ({ lastModified: 1, name: 'timing.drawio' })
		});
		const save = (file) => new Promise((resolve, reject) =>
			file.save(false, resolve, (e) => reject(new Error(String(e && e.error ? e.error.message : e)))));
		const addShapes = (prefix) => {
			graph.getModel().beginUpdate();
			try {
				for (let i = 0; i < 100; i++) {
					graph.insertVertex(parent, null, prefix + i, (i % 10) * 90, Math.floor(i / 10) * 60, 80, 40);
				}
			} finally {
				graph.getModel().endUpdate();
			}
		};

		const withoutWrites = [];
		const without = new LocalFile(ui, null, 'timing.drawio', false, handleFor(withoutWrites), { lastModified: 1 }, true);
		addShapes('shape ');
		const startWithout = performance.now();
		await save(without);
		const withoutMs = performance.now() - startWithout;

		const withWrites = [];
		const opened = ui.getFileData();
		const withFile = new LocalFile(ui, opened, 'timing.drawio', false, handleFor(withWrites), { lastModified: 1 }, true);
		ui.fileLoaded(withFile);
		graph.insertVertex(parent, null, 'changed', 0, 400, 80, 40);
		const startWith = performance.now();
		await save(withFile);
		const withMs = performance.now() - startWith;

		return {
			withoutMs,
			withMs,
			snapshotsWithout: (withoutWrites[withoutWrites.length - 1].match(/<revision\b/g) || []).length,
			snapshotsWith: (withWrites[withWrites.length - 1].match(/<revision\b/g) || []).length
		};
	});

	expect(result.snapshotsWithout).toBe(0);
	expect(result.snapshotsWith).toBe(1);
	expect(result.withMs - result.withoutMs).toBeLessThanOrEqual(1000);
});
