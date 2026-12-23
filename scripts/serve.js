// Tiny local server for development. The game also opens straight from index.html.
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
const types = { '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const port = process.env.PORT || 4180;

http.createServer((req, res) => {
  const name = new URL(req.url, 'http://localhost').pathname;
  // Only the game itself is served, never the notes or anything else in the folder.
  const file = name === '/' ? 'index.html' : /^\/src\/(fonts\/|voices\/|img\/)?[\w-]+\.(js|css|woff2|mp3|jpg)$/.test(name) ? name.slice(1) : null;
  fs.readFile(path.join(root, file || 'missing'), (err, data) => {
    res.writeHead(err ? 404 : 200, { 'Content-Type': (types[path.extname(file || '')] || 'text/plain; charset=utf-8'), 'Cache-Control': 'no-store' });
    res.end(err ? 'Not found' : data);
  });
}).listen(port, '127.0.0.1', () => console.log(`Number Line: http://localhost:${port}`));
