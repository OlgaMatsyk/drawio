const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
	testDir: './e2e',
	timeout: 60000,
	workers: 1,
	use: {
		baseURL: 'http://127.0.0.1:8123',
		headless: true
	},
	webServer: {
		command: 'python3 -m http.server 8123 --directory ../src/main/webapp --bind 127.0.0.1',
		url: 'http://127.0.0.1:8123/index.html?dev=1',
		reuseExistingServer: true,
		timeout: 120000
	}
});
