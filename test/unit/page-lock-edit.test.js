const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/main/webapp/js/diagramly/EditorUi.js'), 'utf8');

function loadIsCurrentPageLocked() {
	const start = source.indexOf('EditorUi.prototype.isCurrentPageLocked');
	const end = source.indexOf('};', start) + 2;
	const context = { EditorUi: function() {} };
	vm.createContext(context);
	vm.runInContext(source.slice(start, end), context);
	return context.EditorUi.prototype.isCurrentPageLocked;
}

const isCurrentPageLocked = loadIsCurrentPageLocked();

test('no current page is not locked', () => {
	assert.equal(isCurrentPageLocked.call({ currentPage: null }), false);
});

test('the current page reports its own lock', () => {
	assert.equal(isCurrentPageLocked.call({ currentPage: { isPageLocked: () => true } }), true);
	assert.equal(isCurrentPageLocked.call({ currentPage: { isPageLocked: () => false } }), false);
});
