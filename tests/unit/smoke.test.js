const test = require('node:test');
const assert = require('node:assert');
const { loadDiagramly } = require('./load');

test('DrawioFile loads in the sandbox', () => {
	const ctx = loadDiagramly(['DrawioFile.js']);
	assert.strictEqual(typeof ctx.DrawioFile, 'function');
});
