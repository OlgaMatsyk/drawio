const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
	testDir: 'integration',
	timeout: 180000,
	use: { baseURL: 'http://localhost:8080' },
	webServer: {
		command: 'node integration/serve.js',
		url: 'http://localhost:8080/index.html',
		reuseExistingServer: true
	}
});
