const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/main/webapp/js/grapheditor/Graph.js'), 'utf8');

function loadShowLockedPageHint() {
	const marker = 'Graph.prototype.showLockedPageHint = function';
	const start = source.indexOf(marker);
	if (start < 0) throw new Error('missing showLockedPageHint');
	const end = source.indexOf('\n\t\t};', start) + 5;
	const context = { Graph: function() {}, mxResources: { get: (key) => key } };
	vm.createContext(context);
	vm.runInContext(source.slice(start, end), context);
	return context.Graph.prototype.showLockedPageHint;
}

const showLockedPageHint = loadShowLockedPageHint();

function graphWithUi() {
	const messages = [];
	const ui = { setStatusText: (text) => messages.push(text) };
	return { graph: { editorUi: ui }, ui, messages };
}

test('the hint is shown on the first refused gesture', () => {
	const { graph, messages } = graphWithUi();
	showLockedPageHint.call(graph);
	assert.deepEqual(messages, ['lockedPageHint']);
});

test('the hint is shown once while the page stays the same', () => {
	const { graph, messages } = graphWithUi();
	showLockedPageHint.call(graph);
	showLockedPageHint.call(graph);
	assert.equal(messages.length, 1);
});

test('the hint can show again after the once-flag is reset by a page switch', () => {
	const { graph, ui, messages } = graphWithUi();
	showLockedPageHint.call(graph);
	ui.lockedPageHintShown = false;
	showLockedPageHint.call(graph);
	assert.equal(messages.length, 2);
});

test('no hint without an editor UI', () => {
	assert.doesNotThrow(() => showLockedPageHint.call({ editorUi: null }));
});
