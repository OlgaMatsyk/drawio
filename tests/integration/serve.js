const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..', 'src', 'main', 'webapp');
const PORT = Number(process.env.PORT || 8080);
const TYPES = {
	'.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
	'.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml',
	'.gif': 'image/gif', '.jpg': 'image/jpeg', '.txt': 'text/plain', '.xml': 'application/xml',
	'.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.ico': 'image/x-icon'
};

http.createServer((req, res) => {
	const url = new URL(req.url, 'http://localhost');
	const file = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
	if (!file.startsWith(ROOT)) {
		res.writeHead(403).end();
		return;
	}
	fs.readFile(file, (err, data) => {
		if (err) {
			res.writeHead(404).end();
			return;
		}
		res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
		res.end(data);
	});
}).listen(PORT, () => console.log(`serving ${ROOT} on ${PORT}`));
