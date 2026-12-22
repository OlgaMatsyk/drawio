const { defineConfig } = require(process.env.PLAYWRIGHT_PATH ? process.env.PLAYWRIGHT_PATH + '/..' : '/workdir/repositories/drawio/tests/node_modules/@playwright/test');
module.exports = defineConfig({
	testDir: __dirname,
	timeout: 240000,
	outputDir: '/workdir/pw-results',
	use: { baseURL: 'http://localhost:8080' },
	webServer: {
		command: 'node /workdir/repositories/drawio/tests/integration/serve.js',
		url: 'http://localhost:8080/index.html',
		reuseExistingServer: true
	}
});
