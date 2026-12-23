/* Copies only what the game needs into site/, ready to upload. Notes, tests and 3D sources stay out. */
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..'), out = path.join(root, 'site');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'src'), path.join(out, 'src'), { recursive: true, filter: (f) => path.relative(root, f) !== path.join('src', 'scene3d') });
fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));
fs.writeFileSync(path.join(out, '_headers'), '/*\n  X-Robots-Tag: noindex\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n'); // asks search engines to leave it out
for (const f of ['cabin', 'hammersmith-one', 'lato']) fs.copyFileSync(path.join(root, 'node_modules', '@fontsource', f, 'LICENSE'), path.join(out, 'src', 'fonts', `${f}-LICENSE.txt`)); // the font licence asks for this
console.log('Ready in site/');
