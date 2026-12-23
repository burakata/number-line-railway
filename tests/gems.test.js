const test = require('node:test');
const assert = require('node:assert/strict');
const Gems = require('../src/gems.js');
const Q = require('../src/questions.js');

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const mine = (s, o = {}) => { const r = seeded(s); return Gems.createMine({ topics: [12, 13, 14], make: (n, stage) => Q.make(Q.STATIONS[n], stage, r), r, ...o }); };

test('twelve stones, four for each size of rock, each with three facts of its own', () => {
  assert.equal(new Set(Gems.GEMS.map((g) => g.id)).size, 12);
  assert.equal(new Set(Gems.GEMS.flatMap((g) => g.facts)).size, 36);
  for (const g of Gems.GEMS) { assert.equal(g.facts.length, 3); for (const f of g.facts) assert.ok(f.length <= 110, f); }
  for (const size of [0, 1, 2]) assert.equal(Gems.GEMS.filter((g) => g.size === size).length, 4);
});

test('facts open with the first, third and sixth find', () => {
  assert.deepEqual([0, 1, 2, 3, 5, 6, 40].map(Gems.known), [0, 1, 1, 2, 2, 3, 3]);
  assert.deepEqual([1, 2, 3, 5, 6, 40].map(Gems.next), [2, 1, 3, 1, 0, 0]);
});

test('mine: rocks keep their size and hold a stone and a question to match, for every topic', () => {
  for (const s of Q.STATIONS) {
    const asked = [], m = mine(s.n + 1, { topics: [s.n], make: (n, stage) => { asked.push([n, stage]); return Q.make(Q.STATIONS[n], stage); } });
    for (let i = 0; i < 30; i++) {
      m.slots.forEach((v, size) => { assert.equal(v.size, size); assert.equal(v.gem.size, size); assert.ok(v.q.text); });
      if (i % 4 === 3) m.missed(i % 3); else m.took(i % 3, true);
    }
    assert.ok(asked.every(([n, stage]) => n === s.n && stage >= 0 && stage < 3));
  }
});

test('mine: stones shine for three right in a row and for putting a mistake right, never for speed', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((streak) => Gems.shines(streak, false)), [false, false, true, false, false, true]);
  assert.equal(Gems.shines(1, true), true);
});

test('mine: a wrong answer leaves the same stone in the rock and the question comes back once', () => {
  const m = mine(5), was = { ...m.slots[2] };
  m.missed(2);
  assert.equal(m.slots[2].gem, was.gem); assert.equal(m.slots[2].id, was.id); assert.notEqual(m.slots[2].q.key, was.q.key);
  m.took(0, false); assert.notEqual(m.slots[2].q.key, was.q.key);
  m.took(0, false); assert.equal(m.slots[2].q.key, was.q.key); assert.ok(m.slots[2].q.repeat);
  m.missed(2); for (let i = 0; i < 6; i++) { m.took(1, false); assert.ok(!m.slots[2].q.repeat); }
});

test('mine: put right, the fact comes back once more in another form, and never in place of a missed question', () => {
  const related = (q) => ({ ...q, key: 'other ' + q.key, related: true, repeat: true });
  for (let seed = 1; seed < 40; seed++) {
    const m = mine(seed, { related }), was = m.slots[1].q.key, others = () => m.slots.filter((x) => x.q.related).length;
    m.missed(1); m.took(0, false); m.took(0, false); assert.equal(m.slots[1].q.key, was); assert.equal(others(), 0, 'not before it is put right');
    m.took(1, true); assert.equal(others(), 0); m.took(0, false); assert.equal(others(), 0); m.took(0, false);
    assert.equal(m.slots[1].q.key, 'other ' + was); m.took(1, false); // two picks later, in a rock of the same size
    for (let i = 0; i < 6; i++) { assert.equal(others(), 0, 'only once'); m.took(i % 3, false); }
  }
  for (let seed = 1; seed < 40; seed++) { // two missed in rocks of the same size: the second has its go before the first turns round
    const m = mine(seed, { related }), at = () => m.slots[1].q, first = at().key; m.missed(1); const second = at().key; m.missed(1); if (first === second) continue;
    m.took(0, false); assert.equal(at().key, first); m.took(1, true); assert.equal(at().key, second);
    m.took(0, false); m.took(0, false); assert.equal(at().key, second, 'it waits'); m.took(1, true); assert.equal(at().key, 'other ' + first);
  }
  const plain = mine(9); plain.missed(1); for (let i = 0; i < 12; i++) { plain.took(i % 3, false); assert.ok(!plain.slots.some((x) => x.q.related)); } // the timed mine asks for none
});

test('mine: half the cabinet at most on the first visit, then one new stone a visit until it is full', () => {
  for (let s = 1; s <= 60; s++) {
    const have = {}; let visits = 0;
    while (Object.keys(have).length < 12) {
      const m = mine(s * 100 + visits, { have }); let fresh = 0, last = {};
      for (let n = 0; n < 10; n++) {
        const i = n % 3, f = m.took(i, false);
        assert.equal(f.isNew, !have[f.id]); assert.notEqual(f.id, last[i]); last[i] = f.id;
        if (f.isNew) fresh++; have[f.id] = 1;
      }
      assert.ok(visits ? fresh <= 1 : fresh === 6, `${fresh} new on visit ${visits + 1}`);
      assert.ok(++visits <= 14, 'takes too long to fill');
    }
    assert.ok(visits >= 7);
  }
});

const play = (seed, steer, dt = 1 / 60, secs = 22) => {
  const run = Gems.createCart(secs, ['ruby', 'opal'], seeded(seed)), seen = { gem: 0, rock: 0 };
  let steps = 0;
  while (!run.over) { steer(run); for (const e of run.tick(dt)) seen[e]++; assert.ok(++steps < 1e5); }
  return { run, seen, all: run.items.filter((i) => i.what === 'gem').length };
};
const chase = (keys) => (run) => { // goes to the lowest stone still falling
  const next = run.items.filter((i) => i.what === 'gem' && !i.gone && !i.hit && i.y < Gems.TOP && i.y > 0.9).sort((a, b) => a.y - b.y)[0];
  if (keys) run.push = next && Math.abs(next.x - run.x) > 0.3 ? Math.sign(next.x - run.x) : 0; else run.want = next ? next.x : run.x;
};

test('cart: every stone can be caught and every rock avoided, with keys or by dragging, at any frame rate', () => {
  for (let s = 1; s <= 60; s++) for (const keys of [true, false]) for (const dt of [1 / 144, 1 / 60, 1 / 20]) {
    const { run, seen, all } = play(s, chase(keys), dt);
    assert.equal(seen.gem, all, `layout ${s}`); assert.equal(seen.rock, 0, `layout ${s}`); assert.equal(run.stones, all); assert.ok(all >= 14);
  }
});

test('cart: standing still finishes with fewer stones and never less than none', () => {
  for (let s = 1; s <= 60; s++) {
    const { run, all } = play(s, () => {});
    assert.ok(run.stones >= 0 && run.stones < all / 2);
    assert.equal(Object.values(run.caught).reduce((a, b) => a + b, 0), run.stones);
    assert.ok(Object.values(run.caught).every((n) => n >= 0));
  }
});
