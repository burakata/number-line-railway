/* All the browser tests, five pages at a time in one browser. Run with: npm run test:browser
   One topic alone: node tests/browser/game.test.js mine */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('./open.js');

const only = process.argv[2], TOPICS = ['today', 'play', 'mine', 'mistakes', 'map', 'players', 'yard'].filter((topic) => !only || topic === only);
assert.ok(TOPICS.length, `no topic is called ${only}`);
test('in the browser', { concurrency: 5 }, async (t) => { for (const topic of TOPICS) require(`./${topic}.js`)(t); });

// By itself, after the others: drawn by the processor it holds up every other page of the same browser, and the game counts at most a quarter of a second for each picture.
test('the 3D railway draws and the game plays in front of it', { skip: only && 'one topic alone' }, async (t) => {
  const G = await open(t, { flat: false, size: [800, 600], wait: 40000 }); // about one picture a second without a graphics card
  await G.play('express');
  assert.ok(await G.run(() => __scene.detail.triangles) > 1000, 'the 3D scene is the one in use');
  await G.answer(); assert.equal(await G.run(() => __run().right), 1);
});
