const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '../../src/main/webapp');
const diffSync = fs.readFileSync(path.join(root, 'js/diagramly/DiffSync.js'), 'utf8');

test('the page attribute sync applies locked="1" and clears it on an empty value', () => {
	const blocks = [...diffSync.matchAll(/if \(pageDiff\.locked != null\)\s*\{[^{}]*\}/g)].map((m) => m[0]);
	assert.equal(blocks.length, 2);
	for (const block of blocks) {
		const calls = [];
		const page = { setPageLocked: (v) => calls.push(v) };
		vm.runInContext(block, vm.createContext({ page, pageDiff: { locked: '1' } }));
		vm.runInContext(block, vm.createContext({ page, pageDiff: { locked: '' } }));
		vm.runInContext(block, vm.createContext({ page, pageDiff: {} }));
		assert.deepEqual(calls, [true, false]);
	}
});

const dia = fs.readFileSync(path.join(root, 'resources/dia.txt'), 'utf8');

function resource(key) {
	const line = dia.split('\n').find((l) => l.startsWith(key + '='));
	assert.ok(line, 'missing resource ' + key);
	return line.slice(key.length + 1);
}

test('the page lock strings exist with plain wording', () => {
	assert.equal(resource('lockPage'), 'Lock page');
	assert.equal(resource('unlockPage'), 'Unlock page');
	assert.equal(resource('unlockThisPage'), 'Unlock this page?');
	assert.equal(resource('lockedPageHint'), 'This page is locked. Right-click its tab to unlock it.');
});

test('the page lock strings do not use security wording', () => {
	for (const key of ['lockPage', 'unlockPage', 'unlockThisPage', 'lockedPageHint']) {
		assert.doesNotMatch(resource(key), /secur|permission/i, key);
	}
});
