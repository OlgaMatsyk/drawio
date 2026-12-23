const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('@playwright/test');

const root = path.resolve(__dirname, '../../..');
const webroot = path.join(root, 'src/main/webapp');
const shots = path.join(root, 'implementation/page_lock/screenshots');
const fixtures = path.join(root, 'test/fixtures');
const port = 8124;

const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.txt': 'text/plain', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.gif': 'image/gif', '.json': 'application/json' };
const server = http.createServer((req, res) => {
	const p = path.join(webroot, decodeURIComponent(req.url.split('?')[0]));
	fs.readFile(p, (err, data) => {
		if (err) { res.writeHead(404); res.end(); return; }
		res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
		res.end(data);
	});
}).listen(port, '127.0.0.1');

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

const tabOf = (page, name) => page.locator('div', { has: page.locator('span', { hasText: new RegExp('^' + name + '$') }) }).last();

async function open(browser, file, theme) {
	const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
	await page.addInitScript(captureUiScript);
	const data = fs.readFileSync(path.join(fixtures, file), 'utf8');
	const ui = theme ? '&ui=' + theme : '';
	await page.goto('http://127.0.0.1:' + port + '/index.html?dev=1' + ui + '#R' + encodeURIComponent(data));
	await page.waitForFunction(() => window.__ui && window.__ui.pages && window.__ui.pages.length === 3);
	await page.waitForTimeout(500);
	return page;
}

const shot = (page, name) => page.screenshot({ path: path.join(shots, name) });

(async () => {
	fs.mkdirSync(shots, { recursive: true });
	const browser = await chromium.launch();
	try {
		// S2-01: Lock page in the tab menu of an unlocked page
		let page = await open(browser, 'three-pages.drawio');
		await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
		await tabOf(page, 'Page-2').click({ button: 'right' });
		await page.getByText('Lock page', { exact: true }).waitFor();
		await shot(page, 'S2-01-tab-menu-lock.png');
		await page.getByText('Lock page', { exact: true }).click();
		await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
		// S3-01: locked tab shows the lock icon (default theme)
		await page.locator('.gePageTab img[alt="Locked"]').waitFor();
		await shot(page, 'S3-01-locked-tab-icon.png');
		// S2-02: Unlock prompt
		await tabOf(page, 'Page-2').click({ button: 'right' });
		await page.getByText('Unlock page', { exact: true }).click();
		await page.getByText('Unlock this page?').waitFor();
		await shot(page, 'S2-02-unlock-prompt.png');
		await page.getByRole('button', { name: 'Cancel' }).click();
		await page.close();

		// S5-01: tab menu of a locked page (Rename and Remove disabled)
		page = await open(browser, 'page-locked.drawio');
		await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
		await page.locator('.gePageTab', { hasText: 'Page-2' }).first().click({ button: 'right' });
		await page.locator('.mxPopupMenu tr', { hasText: 'Rename' }).first().waitFor();
		await shot(page, 'S5-01-locked-tab-menu.png');
		await page.keyboard.press('Escape');
		await page.close();

		// S4-01: refused edit on a locked page, the cell menu with its items disabled
		page = await open(browser, 'page-locked.drawio');
		await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
		const cellAt = await page.evaluate(() => {
			const graph = window.__ui.editor.graph;
			const cell = graph.getChildVertices(graph.getDefaultParent())[0];
			graph.setSelectionCell(cell);
			graph.scrollCellToVisible(cell);
			const state = graph.view.getState(cell);
			const rect = graph.container.getBoundingClientRect();
			const c = graph.container;
			return { x: rect.left + state.getCenterX() - c.scrollLeft, y: rect.top + state.getCenterY() - c.scrollTop };
		});
		await page.mouse.click(cellAt.x, cellAt.y, { button: 'right' });
		await page.locator('.mxPopupMenu').first().waitFor();
		await page.keyboard.press('Escape');
		await page.getByText('Arrange', { exact: true }).first().click();
		await page.locator('.mxPopupMenu tr', { hasText: 'Group' }).first().waitFor();
		await page.waitForTimeout(300);
		await shot(page, 'S4-01-locked-page-arrange-menu.png');
		await page.keyboard.press('Escape');
		await page.close();

		// S3-02 / S3-03: footer page list in simple and sketch themes
		for (const [theme, n] of [['simple', 2], ['sketch', 3]]) {
			page = await open(browser, 'page-locked.drawio', theme);
			if (theme === 'sketch') {
				await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[0]));
				await page.getByRole('button', { name: 'Page-1' }).click();
				await page.locator('img[alt="Locked"][title="Locked"]:visible').waitFor();
			}
			await page.waitForTimeout(500);
			await shot(page, `S3-0${n}-locked-page-footer-${theme}.png`);
			await page.close();
		}

		// S6-01 and S8-01: hint on refused undo and on refused double-click
		const hint = 'This page is locked. Right-click its tab to unlock it.';
		page = await open(browser, 'page-locked.drawio');
		await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
		const center = await page.evaluate(() => {
			const graph = window.__ui.editor.graph;
			const cell = graph.getChildVertices(graph.getDefaultParent())[0];
			graph.setSelectionCell(cell);
			graph.scrollCellToVisible(cell);
			const state = graph.view.getState(cell);
			const rect = graph.container.getBoundingClientRect();
			const c = graph.container;
			return { x: rect.left + state.getCenterX() - c.scrollLeft, y: rect.top + state.getCenterY() - c.scrollTop };
		});
		await page.mouse.dblclick(center.x, center.y);
		await page.waitForFunction((h) => window.__ui.statusContainer.textContent.includes(h), hint);
		await shot(page, 'S8-01-locked-page-hint.png');
		await page.evaluate(() => window.__ui.editor.graph.stopEditing(true));
		await page.close();

		// S6-01: hint after a refused undo on the locked page
		page = await open(browser, 'page-locked.drawio');
		await page.evaluate(() => window.__ui.selectPage(window.__ui.pages[1]));
		await page.evaluate(() => window.__ui.undo());
		await page.waitForFunction((h) => window.__ui.statusContainer.textContent.includes(h), hint);
		await shot(page, 'S6-01-undo-refused-hint.png');
		await page.close();
	} finally {
		await browser.close();
		server.close();
	}
})().catch((e) => { console.error(e); process.exitCode = 1; });
