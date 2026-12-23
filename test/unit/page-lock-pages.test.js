const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/main/webapp/js/diagramly/Pages.js'), 'utf8');

function extract(startMarker) {
	const start = source.indexOf(startMarker);
	const end = source.indexOf('\n};\n', start);
	return source.slice(start, end + 4);
}

function diagramNode(attrs) {
	const map = new Map(Object.entries(attrs || {}));
	const node = {
		attributes: map,
		getAttribute: (k) => (map.has(k) ? map.get(k) : null),
		setAttribute: (k, v) => map.set(k, String(v)),
		removeAttribute: (k) => map.delete(k),
		cloneNode: () => diagramNode(Object.fromEntries(map)),
	};
	return node;
}

function loadPageCode() {
	const context = {
		Editor: { guid: () => 'guid' },
		mxUtils: { indexOf: (arr, v) => arr.indexOf(v) },
		mxGraphModel: function () { this.setRoot = (r) => { this.root = r; }; },
		mxResources: { get: (k) => k },
		EditorUi: { prototype: {} },
	};
	vm.createContext(context);
	const diagramPageStart = source.indexOf('function DiagramPage(');
	const diagramPageCode = source.slice(diagramPageStart, source.indexOf('\n};\n', source.indexOf('DiagramPage.prototype.setPageLocked')) + 4);
	vm.runInContext(diagramPageCode + '\n' + extract('EditorUi.prototype.duplicatePage = function') + '\nthis.duplicatePage = EditorUi.prototype.duplicatePage;\nthis.DiagramPage = DiagramPage;', context);
	return context;
}

function editorStub() {
	const graph = {
		isEnabled: () => true,
		isEditing: () => false,
		cloneCell: (root) => ({ id: 'root-copy', root }),
		createCellLookup: () => ({}),
		createCellMapping: () => ({}),
		updateCustomLinks: () => {},
		getViewState: () => ({}),
		model: { root: {} },
	};
	return { graph };
}

test('duplicate of a locked page gives an unlocked copy and keeps the original locked', () => {
	const ctx = loadPageCode();
	const node = diagramNode({ id: 'p2', name: 'Two', locked: '1' });
	const page = new ctx.DiagramPage(node);
	page.root = {};
	page.viewState = {};
	page.getName = () => 'Two';
	page.setName = () => {};
	const ui = {
		editor: editorStub(),
		pages: [page],
		currentPage: page,
		initDiagramNode: () => {},
		insertPage: (p) => p,
		handleError: (e) => { throw e; },
	};
	const copy = ctx.duplicatePage.call(ui, page, 'Copy');
	assert.equal(page.isPageLocked(), true);
	assert.equal(copy.isPageLocked(), false);
});

test('duplicate of an unlocked page leaves no locked attribute on the copy', () => {
	const ctx = loadPageCode();
	const page = new ctx.DiagramPage(diagramNode({ id: 'p1', name: 'One' }));
	page.root = {};
	page.viewState = {};
	page.getName = () => 'One';
	page.setName = () => {};
	const ui = {
		editor: editorStub(),
		pages: [page],
		currentPage: page,
		initDiagramNode: () => {},
		insertPage: (p) => p,
		handleError: (e) => { throw e; },
	};
	const copy = ctx.duplicatePage.call(ui, page, 'Copy');
	assert.equal(copy.isPageLocked(), false);
});
