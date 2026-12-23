const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { DOMParser, XMLSerializer } = require('@xmldom/xmldom');

const WEBAPP = path.join(__dirname, '..', '..', 'src', 'main', 'webapp', 'js');

// Same encoding as grapheditor/Graph.js compress/decompress (URI-encode, raw deflate, base64).
const graph = {
	compress: (data) => zlib.deflateRawSync(Buffer.from(encodeURIComponent(data), 'utf8')).toString('base64'),
	decompress: (data) => decodeURIComponent(zlib.inflateRawSync(Buffer.from(data, 'base64')).toString('utf8'))
};

function loadDiagramly(files) {
	const mxUtils = {
		extend: (ctor, sup) => { ctor.prototype = Object.create(sup.prototype); ctor.prototype.constructor = ctor; },
		parseXml: (xml) => {
			const doc = new DOMParser({ errorHandler: { error: (m) => { throw new Error(m); }, fatalError: (m) => { throw new Error(m); } } })
				.parseFromString(xml, 'text/xml');
			return doc;
		},
		getXml: (node) => new XMLSerializer().serializeToString(node)
	};
	const sandbox = {
		console, Date, Buffer,
		urlParams: {},
		mxUtils,
		mxEventSource: function () {},
		mxResources: { get: (k) => k },
		EditorUi: { debug: () => {}, isElectronApp: false },
		App: { MODE_DEVICE: 'device', MODE_BROWSER: 'browser', MODE_GOOGLE: 'google' },
		Graph: graph
	};
	vm.createContext(sandbox);
	for (const f of files) {
		vm.runInContext(fs.readFileSync(path.join(WEBAPP, 'diagramly', f), 'utf8'), sandbox, { filename: f });
	}
	return sandbox;
}

module.exports = { loadDiagramly, graph };
