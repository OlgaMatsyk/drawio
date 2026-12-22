const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/main/webapp/js/diagramly/Pages.js'), 'utf8');

function extractFunction(name) {
	const start = source.indexOf('EditorUi.prototype.' + name + ' = function');
	if (start < 0) throw new Error('missing ' + name);
	return source.slice(start, source.indexOf('\n};', start) + 3);
}

function element(tag) {
	const attrs = new Map();
	return {
		tag,
		attrs,
		style: {},
		children: [],
		setAttribute: (k, v) => attrs.set(k, String(v)),
		getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
		appendChild(child) { this.children.push(child); },
	};
}

function loadEditorUi(names, globals) {
	const context = Object.assign({ EditorUi: { prototype: {} }, Editor: {} }, globals);
	vm.createContext(context);
	vm.runInContext(names.map(extractFunction).join('\n'), context);
	return context.EditorUi.prototype;
}

const stubUtils = {
	bind: (scope, fn) => fn.bind(scope),
	write: (el, text) => el.appendChild({ text }),
};
const stubResources = { get: (key) => key };

function page(locked, name) {
	let isLocked = locked;
	return {
		name,
		getName: () => name,
		getId: () => 'id-' + name,
		isPageLocked: () => isLocked,
		setPageLocked: (v) => { isLocked = v; },
	};
}

test('setPageLock(page, true) locks the page, marks the file modified and refreshes the tabs', () => {
	const calls = [];
	const p = page(false, 'A');
	const ui = loadEditorUi(['setPageLock'], {
		mxUtils: stubUtils,
		mxResources: stubResources,
	});
	const self = {
		editor: { setModified: (v) => calls.push(['modified', v]) },
		updateTabContainer: () => calls.push(['tabs']),
		confirm: () => calls.push(['confirm']),
	};
	ui.setPageLock.call(self, p, true);
	assert.equal(p.isPageLocked(), true);
	assert.deepEqual(calls, [['modified', true], ['tabs']]);
});

test('setPageLock(page, false) asks first and unlocks only when confirmed', () => {
	const p = page(true, 'A');
	const asked = [];
	const ui = loadEditorUi(['setPageLock'], {
		mxUtils: stubUtils,
		mxResources: stubResources,
	});
	const self = {
		editor: { setModified: () => {} },
		updateTabContainer: () => {},
		confirm: (msg, ok) => { asked.push(msg); ok(); },
	};
	ui.setPageLock.call(self, p, false);
	assert.deepEqual(asked, ['unlockThisPage']);
	assert.equal(p.isPageLocked(), false);
});

test('setPageLock(page, false) on decline leaves the page locked', () => {
	const p = page(true, 'A');
	const ui = loadEditorUi(['setPageLock'], {
		mxUtils: stubUtils,
		mxResources: stubResources,
	});
	const self = {
		editor: { setModified: () => { throw new Error('must not mark modified'); } },
		updateTabContainer: () => { throw new Error('must not refresh'); },
		confirm: () => {},
	};
	ui.setPageLock.call(self, p, false);
	assert.equal(p.isPageLocked(), true);
});

function tabUi(currentPage) {
	const ui = loadEditorUi(['createTabForPage', 'appendPageLockIcon'], {
		mxUtils: stubUtils,
		mxResources: stubResources,
		document: { createElement: (tag) => element(tag) },
		Editor: { lockedImage: 'data:lock' },
	});
	return {
		currentPage,
		createTab: () => element('div'),
		addTabListeners: () => {},
		createTabForPage: ui.createTabForPage,
		appendPageLockIcon: ui.appendPageLockIcon,
	};
}

test('a locked page that is not current shows a lock icon with the Locked name', () => {
	const p = page(true, 'B');
	const ui = tabUi(page(false, 'A'));
	const tab = ui.createTabForPage(p, 2);
	const icon = tab.children.find((c) => c.tag === 'img');
	assert.ok(icon);
	assert.equal(icon.getAttribute('src'), 'data:lock');
	assert.equal(icon.getAttribute('alt'), 'locked');
	assert.equal(icon.getAttribute('title'), 'locked');
});

test('the current page shows no lock icon even when it is locked', () => {
	const p = page(true, 'B');
	const ui = tabUi(p);
	const tab = ui.createTabForPage(p, 1);
	assert.equal(tab.children.some((c) => c.tag === 'img'), false);
});

test('an unlocked page shows no lock icon', () => {
	const p = page(false, 'B');
	const ui = tabUi(page(false, 'A'));
	const tab = ui.createTabForPage(p, 2);
	assert.equal(tab.children.some((c) => c.tag === 'img'), false);
});

test('appendPageLockIcon adds the lock image to the given element', () => {
	const ui = tabUi(page(false, 'A'));
	const label = element('td');
	ui.appendPageLockIcon(label);
	assert.equal(label.children.length, 1);
	assert.equal(label.children[0].getAttribute('src'), 'data:lock');
	assert.equal(label.children[0].getAttribute('alt'), 'locked');
});
