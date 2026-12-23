const fs = require('node:fs');
const path = require('node:path');

const fixturesDir = path.join(__dirname, '../fixtures');

function fixture(name) {
	return fs.readFileSync(path.join(fixturesDir, name), 'utf8');
}

// The app keeps its App instance in a local variable of App.main; wrap the
// App constructor so that the tests can reach the running page state.
const captureUiScript = () => {
	let ctor = null;
	Object.defineProperty(window, 'App', {
		configurable: true,
		get() {
			return ctor && new Proxy(ctor, {
				construct(target, args, newTarget) {
					const instance = Reflect.construct(target, args, newTarget);
					window.__ui = instance;
					return instance;
				}
			});
		},
		set(fn) { ctor = fn; }
	});
};

async function openFile(page, name, theme) {
	await page.addInitScript(captureUiScript);
	const ui = theme ? '&ui=' + theme : '';
	await page.goto('/index.html?dev=1' + ui + '#R' + encodeURIComponent(fixture(name)));
	await page.waitForFunction(() => window.__ui && window.__ui.pages && window.__ui.pages.length === 3);
}

module.exports = { fixture, openFile, captureUiScript };
