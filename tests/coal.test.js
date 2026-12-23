const test = require('node:test');
const assert = require('node:assert/strict');
const Coal = require('../src/coal.js');

const play = (seconds, r, decide, dt = 1 / 60) => {
  const run = Coal.create(seconds, r), seen = { jump: 0, coal: 0, log: 0 };
  let steps = 0;
  while (!run.over) { if (decide(run)) run.jump(); for (const e of run.tick(dt)) seen[e]++; assert.ok(++steps < 1e5); }
  return { run, seen };
};
const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const logAhead = (run) => run.y === 0 && run.items.some((i) => i.what === 'log' && !i.hit && i.x - run.x > 0 && i.x - run.x < 3.6);

test('coal run is earned with 5 right answers, longer for more, never over 25 seconds', () => {
  assert.equal(Coal.earned(0), 0); assert.equal(Coal.earned(4), 0); assert.ok(Coal.earned(5) >= 10);
  for (let n = 5; n < 60; n++) { assert.ok(Coal.earned(n + 1) >= Coal.earned(n)); assert.ok(Coal.earned(n) <= 25); }
});

test('every log can be jumped, on any layout and at slow or fast frame rates', () => {
  for (let s = 1; s <= 60; s++) for (const dt of [1 / 144, 1 / 60, 1 / 20]) {
    const { run, seen } = play(25, seeded(s), logAhead, dt);
    assert.equal(seen.log, 0, `layout ${s} at ${dt}`);
    assert.equal(run.coal, seen.coal); assert.ok(run.coal > 15);
  }
});

test('doing nothing still finishes, spills no more coal than there is, and collects less', () => {
  for (let s = 1; s <= 60; s++) {
    const idle = play(20, seeded(s), () => false), good = play(20, seeded(s), logAhead);
    assert.ok(idle.seen.log > 0); assert.ok(idle.run.coal >= 0); assert.ok(idle.run.coal < good.run.coal);
  }
});

test('all the coal in a layout can be reached', () => {
  const jumps = (run) => run.y === 0 && run.items.some((i) => (i.what === 'log' || i.y > 3) && !i.hit && !i.gone && i.x - run.x > 0 && i.x - run.x < 4.2);
  for (let s = 1; s <= 40; s++) { const { run } = play(25, seeded(s), jumps); assert.equal(run.items.filter((i) => i.what === 'coal' && !i.gone).length, 0, `layout ${s}`); }
});

test('holding or tapping without stopping never jumps in mid-air', () => {
  let top = 0; const run = Coal.create(15, seeded(3));
  while (!run.over) { run.jump(); run.tick(1 / 60); top = Math.max(top, run.y); }
  assert.ok(top < 2.6, String(top));
});
