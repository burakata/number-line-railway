const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// A name that no part gives would be undefined without any error until a child taps the wrong button.
test('the parts of the game are all loaded, in an order where each finds what it takes from the others', () => {
  const root = path.join(__dirname, '..'), page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const loaded = [...page.matchAll(/<script src="src\/game\/([\w-]+\.js)"><\/script>/g)].map((m) => m[1]);
  assert.deepEqual([...loaded].sort(), fs.readdirSync(path.join(root, 'src/game')).sort(), 'index.html loads every part once');
  const names = (text, shape) => [...text.matchAll(shape)].flatMap((m) => m[1].split(',').map((n) => n.trim()).filter(Boolean));
  const parts = loaded.map((file) => [file, fs.readFileSync(path.join(root, 'src/game', file), 'utf8')]), given = new Set(), every = new Set(parts.flatMap(([, text]) => names(text, /Object\.assign\(Game, \{([^}]*)\}\)/g)));
  for (const [file, text] of parts) {
    for (const name of names(text, /const \{([^}]*)\} = Game;/g)) assert.ok(given.has(name), `${file} takes ${name}, which no earlier part gives`);
    for (const [, name] of text.matchAll(/\bGame\.(\w+)/g)) assert.ok(every.has(name), `${file} calls Game.${name}, which no part gives`);
    for (const name of names(text, /Object\.assign\(Game, \{([^}]*)\}\)/g)) { assert.ok(!given.has(name), `${name} is given twice`); given.add(name); }
  }
});

// Where two rules are equally strong the later one wins, so the order of the files is part of how the game looks.
test('every style file is loaded once, the shared one first', () => {
  const root = path.join(__dirname, '..'), page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const loaded = [...page.matchAll(/<link rel="stylesheet" href="src\/([\w-]+\.css)">/g)].map((m) => m[1]);
  assert.deepEqual([...loaded].sort(), fs.readdirSync(path.join(root, 'src')).filter((f) => f.endsWith('.css')).sort());
  assert.equal(loaded[0], 'base.css');
});
