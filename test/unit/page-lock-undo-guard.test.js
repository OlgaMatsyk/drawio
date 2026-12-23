const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/main/webapp/js/diagramly/EditorUi.js'), 'utf8');

function extract(startMarker) {
	const start = source.indexOf(startMarker);
	if (start < 0) throw new Error('missing ' + startMarker);
	const end = source.indexOf('\n\t};\n', start);
	return source.slice(start, end + 5);
}

function loadGuards(locked) {
	const calls = { hint: 0, undo: 0, redo: 0 };
	const ui = {
		isCurrentPageLocked: () => locked,
		editor: { graph: { showLockedPageHint: () => { calls.hint++; } } },
		healCurrentPage: () => {},
		sanitizeRealtimeTerminals: () => {},
	};
	const context = {
		calls,
		repairPointQueue: [],
		repairParentQueue: [],
		repairRestoreQueue: [],
		drainRepairParents: () => [],
		drainRepairRestores: () => {},
		drainRepairPoints: () => {},
		editorUiUndo: function () { calls.undo++; },
		editorUiRedo: function () { calls.redo++; },
		EditorUi: { prototype: {} },
		ui,
	};
	vm.createContext(context);
	vm.runInContext(
		extract('EditorUi.prototype.undo = function()') + '\n' +
		extract('EditorUi.prototype.redo = function()') + '\n' +
		'this.undo = EditorUi.prototype.undo; this.redo = EditorUi.prototype.redo;',
		context);
	return { undo: () => context.undo.call(ui), redo: () => context.redo.call(ui), calls };
}

test('undo on a locked page is refused with the hint', () => {
	const { undo, calls } = loadGuards(true);
	undo();
	assert.equal(calls.undo, 0);
	assert.equal(calls.hint, 1);
});

test('redo on a locked page is refused with the hint', () => {
	const { redo, calls } = loadGuards(true);
	redo();
	assert.equal(calls.redo, 0);
	assert.equal(calls.hint, 1);
});

test('undo and redo on an unlocked page run the editor step', () => {
	const { undo, redo, calls } = loadGuards(false);
	undo();
	redo();
	assert.equal(calls.undo, 1);
	assert.equal(calls.redo, 1);
	assert.equal(calls.hint, 0);
});
