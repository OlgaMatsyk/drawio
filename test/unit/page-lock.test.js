const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/main/webapp/js/diagramly/Pages.js'), 'utf8');

function loadDiagramPage() {
	const start = source.indexOf('function DiagramPage(');
	const end = source.indexOf('Returns the stored initial view');
	const code = source.slice(start, source.lastIndexOf('/**', end));
	const context = { Editor: { guid: () => 'guid' } };
	vm.createContext(context);
	vm.runInContext(code + '\nthis.DiagramPage = DiagramPage;', context);
	return context.DiagramPage;
}

function diagramNode(attrs) {
	const map = new Map(Object.entries(attrs || {}));
	return {
		getAttribute: (k) => (map.has(k) ? map.get(k) : null),
		setAttribute: (k, v) => map.set(k, String(v)),
		removeAttribute: (k) => map.delete(k),
		attributes: map,
	};
}

const DiagramPage = loadDiagramPage();

test('a page without the locked attribute is unlocked', () => {
	const page = new DiagramPage(diagramNode({ id: 'p1' }));
	assert.equal(page.isPageLocked(), false);
});

test('locked="1" reads as locked', () => {
	const page = new DiagramPage(diagramNode({ id: 'p1', locked: '1' }));
	assert.equal(page.isPageLocked(), true);
});

test('any other locked value reads as unlocked and is kept on save', () => {
	const node = diagramNode({ id: 'p1', locked: '2' });
	const page = new DiagramPage(node);
	assert.equal(page.isPageLocked(), false);
	assert.equal(node.attributes.get('locked'), '2');
});

test('setPageLocked(true) writes locked="1" and setPageLocked(false) removes it', () => {
	const node = diagramNode({ id: 'p1' });
	const page = new DiagramPage(node);
	page.setPageLocked(true);
	assert.equal(node.attributes.get('locked'), '1');
	assert.equal(page.isPageLocked(), true);
	page.setPageLocked(false);
	assert.equal(node.attributes.has('locked'), false);
	assert.equal(page.isPageLocked(), false);
});

test('the page lock does not touch other attributes', () => {
	const node = diagramNode({ id: 'p1', name: 'Page-1', group: 'g' });
	const page = new DiagramPage(node);
	page.setPageLocked(true);
	assert.equal(node.attributes.get('name'), 'Page-1');
	assert.equal(node.attributes.get('group'), 'g');
	assert.equal(node.attributes.get('id'), 'p1');
});
