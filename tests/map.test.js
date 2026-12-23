const { test } = require('node:test');
const assert = require('node:assert/strict');
const { STATIONS, YEARS, make } = require('../src/questions.js');
const { SIGNS, ASK, SLIPS } = require('../src/map.js');

test('map: every station has a sign and an example the game could really ask, and every line a slip', () => {
  assert.equal(SIGNS.length, STATIONS.length); assert.equal(ASK.length, STATIONS.length); assert.equal(SLIPS.length, YEARS.length);
  const shape = (q) => (q.visual ? q.visual.type : q.text.replace(/\d+/g, '#'));
  for (const s of STATIONS) {
    const asked = new Set(); for (let i = 0; i < 600; i++) asked.add(shape(make(s, i % 3)));
    const mine = ASK[s.n]; assert.ok(asked.has(mine.type || shape({ text: mine })), `${s.id}: ${JSON.stringify(mine)}`);
  }
});
