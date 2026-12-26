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

const olds = (n) => Array.from({ length: n }, (_, i) => ({ text: `${i + 2} × 99 = □`, answer: 99 * (i + 2), key: `old ${i}`, station: 12, stage: i % 3 }));
const glowing = (m) => m.slots.filter((s) => s.glowing);

test('mine: with no old mistake waiting all three rocks are ordinary, and a missed question comes back in a glowing one', () => {
  const m = mine(5), was = m.slots[2].q.key; assert.equal(glowing(m).length, 0);
  m.missed(2); assert.equal(glowing(m).length, 0); m.took(0, false); assert.equal(glowing(m).length, 0, 'two picks later'); m.took(0, false);
  assert.deepEqual(glowing(m), [m.slots[2]]); assert.equal(m.slots[2].q.key, was);
  for (let i = 0; i < 5; i++) { m.took(i % 2, false); assert.equal(m.slots[2].q.key, was, 'it waits until it is chosen'); assert.ok(m.slots[2].glowing); }
  const { gem } = m.slots[2]; m.missed(2); assert.equal(m.slots[2].gem, gem, 'wrong again takes nothing away'); assert.equal(glowing(m).length, 0);
});

test('mine: a rock cracks as soon as its question is missed, each by itself, until its stone is out', () => {
  const m = mine(5), marks = () => m.slots.map((s) => (s.glowing ? 'glows' : s.cracked ? 'cracked' : '')); assert.deepEqual(marks(), ['', '', '']);
  m.missed(0); assert.deepEqual(marks(), ['cracked', '', '']); m.missed(2); assert.deepEqual(marks(), ['cracked', '', 'cracked']);
  m.missed(1); assert.deepEqual(marks(), ['glows', 'cracked', 'cracked'], 'the first question is back');
  m.missed(0); assert.deepEqual(marks(), ['cracked', 'cracked', 'glows'], 'wrong again: it stays cracked and the next one glows');
  m.took(2, true); assert.deepEqual(marks(), ['cracked', 'glows', ''], 'a new rock is whole'); m.took(0, false); assert.deepEqual(marks(), ['', 'glows', '']);
});

test('mine: a question missed on an earlier day waits in a glowing rock, one rock at a time', () => {
  const old = olds(5), m = mine(8, { old }), seen = [];
  assert.deepEqual(glowing(m).map((s) => [s.size, s.q.key]), [[0, 'old 0']]); assert.ok(!m.slots[0].q.repeat, 'a first go today, so that the answer counts');
  for (let i = 0; i < 40; i++) {
    const at = m.slots.findIndex((s) => s.glowing); assert.ok(glowing(m).length <= 1);
    if (at < 0) { m.took(i % 3, false); continue; }
    seen.push([i, m.slots[at].q.key]); m.took(at, true); assert.equal(glowing(m).length, 0, 'an ordinary choice in between');
  }
  assert.deepEqual(seen, [0, 1, 2, 3, 4].map((n) => [n * 3, `old ${n}`])); assert.equal(old.length, 5, 'the list it was given is left alone');
});

test('mine: a mistake of this visit goes before an older one, and an old one missed again comes back once', () => {
  const m = mine(8, { old: olds(3) }); m.missed(0); m.took(1, false); m.took(1, false);
  assert.deepEqual(glowing(m).map((s) => s.q.key), ['old 0']); assert.ok(glowing(m)[0].q.repeat);
  m.missed(0); m.took(1, false); m.took(1, false); assert.deepEqual(glowing(m).map((s) => s.q.key), ['old 1']);
});

test('mine: however it is played, one rock is glowing at most, it stays, and the other form of a fact is in an ordinary rock', () => {
  const related = (q) => ({ ...q, key: 'other ' + q.key, related: true, repeat: true });
  let turned = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const r = seeded(seed * 31), m = mine(seed, { related, old: olds(seed % 4) }), due = [], had = [];
    for (let i = 0; i < 60; i++) {
      const was = glowing(m)[0], key = was && was.q.key, at = Math.floor(r() * 3), s = m.slots[at], { q } = s, right = r() < 0.6;
      if (q.related) had.push(q.key); if (right && q.repeat && !q.related) due.push('other ' + q.key);
      if (right) m.took(at, false); else m.missed(at);
      assert.ok(glowing(m).length <= 1); if (was && was !== s) { assert.equal(glowing(m)[0], was); assert.equal(was.q.key, key); }
      assert.ok(m.slots.every((x) => !(x.glowing && x.q.related)));
    }
    for (let i = 0; i < 60; i++) { const at = m.slots.findIndex((x) => x.glowing || x.q.related); if (at >= 0 && m.slots[at].q.related) had.push(m.slots[at].q.key); m.took(at < 0 ? i % 3 : at, false); }
    for (const k of due) assert.ok(had.includes(k), `${k} was lost`); turned += due.length;
  }
  assert.ok(turned > 200);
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
