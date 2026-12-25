const test = require('node:test');
const assert = require('node:assert/strict');
const Yard = require('../src/yard.js');

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const PER = 2000, WORTH = [1, 10, 100];
const LEVELS = Yard.LEVELS.map((_, i) => i);
const each = (fn, per = PER) => {
  for (const level of LEVELS) { const r = seeded(level + 11); let last = null; for (let i = 0; i < per; i++) fn(last = Yard.make(level, r, last), level, r); }
};
const places = (y) => y.kinds.flatMap((c) => [`yard${c}`, `train${c}`]);
const allowed = (y) => places(y).flatMap((f) => places(y).filter((t) => !y.why(f, t)).map((t) => [f, t]));
// What should be in the yard, worked out only from what has gone in or out on the train.
const expected = (y) => y.kinds.reduce((n, c) => n + (y.train(c).moved ? (y.task.op === '+' ? 1 : -1) * y.train(c).n * WORTH[c] : 0), y.task.a);
const waiting = (y) => y.kinds.map((c) => (y.train(c).moved ? 0 : y.train(c).n));
function finish(y) { // follows the second step of every hint
  let steps = 0;
  while (!y.tidy()) {
    y.help(); const h = y.help(); assert.equal(h.step, 2);
    assert.ok(y.move(h.from, h.to).ok, `${y.task.text}: ${h.say}`); assert.ok(++steps < 12, y.task.text);
  }
  return steps;
}

/* Reads a sentence again and checks its numbers against the yard. A sentence it does not know fails the test. */
const KIND = { crate: 0, pallet: 1, wagon: 2 }, COL = { ones: 0, tens: 1, hundreds: 2 };
const kind = (w) => KIND[w.replace(/s$/, '')];
const counts = (text) => {
  const n = [0, 0, 0];
  for (const [, v, w, s] of text.matchAll(/([\d,]+) (crate|pallet|wagon)(s?)/g)) {
    n[kind(w)] = +v.replace(/,/g, ''); assert.equal(s, v === '1' ? '' : 's', text);
  }
  return n;
};
const isYard = (y, text) => y.kinds.forEach((c) => assert.equal(counts(text)[c], y.bay(c), text));
const isWaiting = (y, text) => { assert.ok(waiting(y).some(Boolean), text); y.kinds.forEach((c) => assert.equal(counts(text)[c], waiting(y)[c], text)); };
const I = '(crate|pallet|wagon)s?', C = '(ones|tens|hundreds)';
const plus = (y) => y.task.op === '+';
const SENTENCES = [
  [`Unload the train: .*`, (y, m) => { assert.ok(plus(y)); isWaiting(y, m[0]); }],
  [`Load the train: .*`, (y, m) => { assert.ok(!plus(y)); isWaiting(y, m[0]); }],
  [`Not yet`, (y) => assert.ok(!y.done())],
  [`The train still (has|needs) .*`, (y, m) => { assert.equal(m[1], plus(y) ? 'has' : 'needs'); isWaiting(y, m[0]); }],
  [`(\\d+) ${I} will not fit in one digit`, (y, m) => { assert.equal(y.bay(kind(m[2])), +m[1]); assert.ok(+m[1] > 9); }],
  [`The yard is tidy`, (y) => { assert.ok(y.tidy()); y.kinds.forEach((c) => assert.ok(y.bay(c) < 10 && !waiting(y)[c])); }],
  [`Now write the answer under the line`, (y) => { assert.equal(y.value(), y.task.answer); assert.ok(!y.example); }],
  [`Now write the answer over the grey numbers`, (y) => { assert.equal(y.value(), y.task.answer); assert.ok(y.example); }],
  [`There are no ${I} here`, (y, m, at) => { assert.equal(y.bay(kind(m[1])), 0); assert.equal(at.from, `yard${kind(m[1])}`); }],
  [`A ${I} opens into ten ${I}`, (y, m) => { assert.equal(kind(m[1]), kind(m[2]) + 1); }],
  [`There are no ${I} on the train`, (y, m) => assert.equal(waiting(y)[kind(m[1])], 0)],
  [`This load stays on the train`, (y, m, at) => assert.ok(y.train(+at.from.slice(-1)).moved)],
  [`Undo takes back a step`, (y) => assert.ok(y.canUndo())],
  [`The train needs (\\d+) ${I}( here)?`, (y, m) => { assert.ok(!plus(y)); assert.equal(waiting(y)[kind(m[2])], +m[1]); }],
  [`The train needs no ${I}`, (y, m) => { assert.ok(!plus(y)); assert.equal(y.train(kind(m[1])).n, 0); }],
  [`The train needs no more ${I}`, (y, m) => { assert.ok(!plus(y)); for (let c = kind(m[1]); c >= 0; c--) assert.equal(waiting(y)[c], 0); }],
  [`The ${I} can stay closed`, (y, m) => assert.ok(kind(m[1]) > 0)],
  [`We are adding, so the ${I} can stay closed`, (y) => assert.ok(plus(y))],
  [`The train has its (\\d+) ${I}`, (y, m) => { const t = y.train(kind(m[2])); assert.ok(t.moved); assert.equal(t.n, +m[1]); }],
  [`It needs no more`, (y) => assert.ok(!plus(y))],
  [`There (?:is|are) only (\\d+) here`, (y, m, at) => { assert.equal(y.bay(+at.from.slice(-1)), +m[1]); assert.equal(m[0].includes(' is '), m[1] === '1'); }],
  [`This train brings a load`, (y) => assert.ok(plus(y))],
  [`It takes nothing away`, (y) => assert.ok(plus(y))],
  [`Put the ${I} in the yard`, (y, m, at) => assert.equal(at.from, `train${kind(m[1])}`)],
  [`These are ${I}`, (y, m, at) => assert.equal(+at.from.slice(-1), kind(m[1]))],
  [`They go in the ${C}`, (y, m, at) => assert.equal(+at.from.slice(-1), COL[m[1]])],
  [`The ${I} are here already`, (y, m, at) => assert.equal(at.from, at.to)],
  [`Ten ${I} make a ${I}`, (y, m) => assert.equal(kind(m[2]), kind(m[1]) + 1)],
  [`Pallets go in the tens`, () => {}],
  [`There (is|are) (\\d+) ${I} here to open already`, (y, m, at) => {
    assert.equal(y.bay(kind(m[3])), +m[2]); assert.equal(m[1], m[2] === '1' ? 'is' : 'are'); assert.ok(waiting(y)[0] && at.to === 'yard1');
  }],
  [`There are (\\d+) ${I} in the ${C}`, (y, m) => { assert.equal(kind(m[2]), COL[m[3]]); assert.equal(y.bay(COL[m[3]]), +m[1]); }],
  [`That is enough for the train`, (y, m, at) => {
    const c = waiting(y)[+at.to.slice(-1)] ? +at.to.slice(-1) : 0; assert.ok(waiting(y)[c] && y.bay(c) >= waiting(y)[c]);
  }],
  // after a move
  [`The ${C} now have (\\d+) ${I}`, (y, m) => { assert.equal(COL[m[1]], kind(m[3])); assert.equal(y.bay(COL[m[1]]), +m[2]); }],
  [`(\\d+) ${I} on the train`, (y, m) => { const t = y.train(kind(m[2])); assert.ok(t.moved); assert.equal(t.n, +m[1]); }],
  [`The yard has (\\d+|none) left`, (y, m, at) => assert.equal(y.bay(+at.from.slice(-1)), m[1] === 'none' ? 0 : +m[1])],
  [`Ten ${I} make 1 ${I}`, (y, m) => assert.equal(kind(m[2]), kind(m[1]) + 1)],
  [`1 ${I} opens into ten ${I}`, (y, m) => assert.equal(kind(m[1]), kind(m[2]) + 1)],
  [`The load is the same size`, (y) => assert.equal(y.value(), y.before)],
  // hints
  [`Look at the train`, (y) => assert.ok(plus(y))],
  [`It has (\\d+) ${I}`, (y, m) => assert.equal(waiting(y)[kind(m[2])], +m[1])],
  [`The yard has (\\d+|none)`, (y, m, at) => assert.equal(y.bay(at.short), m[1] === 'none' ? 0 : +m[1])],
  [`It has no ${I} to open`, (y, m) => assert.equal(y.bay(kind(m[1])), 0)],
  [`Look at the ${C}`, (y, m) => assert.ok(y.bay(COL[m[1]]) > 9)],
  [`There are (\\d+) ${I}`, (y, m) => assert.equal(y.bay(kind(m[2])), +m[1])],
  [`Move (?:the ${I}|it|them) to the (train|ones|tens|hundreds)`, (y, m, at) => assert.equal(at.to.replace(/\d/, ''), m[2] === 'train' ? 'train' : 'yard')],
  [`Open a ${I}`, (y, m) => assert.ok(y.bay(kind(m[1])) > 0)],
  [`Write (.*) as one number`, (y, m) => {
    assert.equal([...m[1].matchAll(/(\d+) (hundred|ten|one)s?/g)].map(([, n]) => n).join(''), String(y.task.answer));
  }],
  // answers
  [`Yes`, () => {}],
  [`Yes, (\\d+) is right`, (y, m) => assert.equal(+m[1], y.task.answer)],
  [`Now make the yard show it`, (y) => assert.ok(!y.tidy())],
  [`(\\d+) ([+−]) (\\d+) = (\\d+)`, (y, m) => {
    assert.equal(m[2] === '+' ? +m[1] + +m[3] : m[1] - m[3], +m[4]); assert.equal(`${m[1]} ${m[2]} ${m[3]}`, y.task.text);
  }],
  [`([\\d,]+) would be (.*)`, (y, m) => {
    const n = counts(m[2]); assert.equal(n[0] + 10 * n[1] + 100 * n[2], +m[1].replace(/,/g, '')); assert.ok(n[0] < 10 && n[1] < 10);
  }],
  [`The yard has (.*)`, (y, m) => isYard(y, m[0])],
].map(([re, fn]) => [new RegExp(`^${re}$`), fn]);
const seen = new Set(), known = new Map();
function isTrue(y, say, at = {}) {
  assert.ok(say.endsWith('.') && !/[—!]|undefined|NaN|null/.test(say) && say.length <= 125, say);
  for (const part of say.split(/\.(?: |$)/).filter(Boolean)) {
    if (!known.has(part)) known.set(part, SENTENCES.findIndex(([re]) => re.test(part)));
    const i = known.get(part);
    assert.ok(i >= 0, `nobody checks this sentence: ${part}`);
    seen.add(i); SENTENCES[i][1](y, part.match(SENTENCES[i][0]), at);
  }
}

test('tasks: the size, the signs and the exchanges each level promises, and never the same one twice in a row', () => {
  const zeros = [];
  each((t, level) => {
    const L = Yard.LEVELS[level], carry = t.op === '+' ? t.a + t.b : t.a - t.b;
    assert.equal(t.answer, carry); assert.ok(t.answer > 1 && t.answer <= 999); assert.ok(L.ops.includes(t.op));
    assert.ok(t.a > 9 && t.b > 9 && String(t.a).length <= L.digits); assert.equal(Yard.exchanges(t.a, t.op, t.b), L.swaps);
    assert.equal(t.columns, Math.max(t.a, t.answer) > 99 ? 3 : 2); assert.equal(t.columns, L.digits);
    if (level === 5 && t.op === '−' && String(t.a)[1] === '0') zeros.push(t);
  });
  for (const level of LEVELS) {
    let last = null; const r = seeded(77), ops = new Set();
    const both = Yard.LEVELS[level].ops.length === 2;
    for (let i = 0; i < 3000; i++) {
      const t = Yard.make(level, r, last); assert.ok(!last || t.key !== last.key); if (last && both) assert.notEqual(t.op, last.op);
      ops.add(t.op); last = t;
    }
    assert.equal(ops.size, both ? 2 : 1);
  }
  assert.ok(zeros.length > 100, 'sums like 203 − 48 turn up');
});

test('tasks: random numbers that never fit still give a proper task, and not the last one again', () => {
  for (const level of LEVELS) for (const stuck of [0, 0.5, 0.999]) {
    let last = null;
    for (let i = 0; i < 6; i++) {
      const t = Yard.make(level, () => stuck, last); assert.equal(Yard.exchanges(t.a, t.op, t.b), Yard.LEVELS[level].swaps);
      assert.ok(!last || t.key !== last.key); last = t;
    }
  }
});

test('exchanges are counted as in the written sum', () => {
  const sums = [[47, '+', 38, 1], [52, '−', 27, 1], [23, '+', 45, 0], [203, '−', 48, 2], [276, '+', 158, 2], [205, '−', 132, 1],
    [99, '+', 1, 2], [500, '−', 1, 2]];
  for (const [a, op, b, n] of sums) assert.equal(Yard.exchanges(a, op, b), n, `${a} ${op} ${b}`);
});

test('47 + 38: the load, the exchange and the written sum go together, and 715 is answered with what is there', () => {
  const y = Yard.create(Yard.task(47, '+', 38)), sums = () => y.column().map((c) => c.sum);
  assert.deepEqual(sums(), ['', '']);
  assert.match(y.why('yard0', 'yard1'), /only 7 here/);
  assert.ok(y.move('train0', 'yard0').ok); assert.deepEqual(sums(), ['', 15]); assert.ok(y.column()[1].over);
  assert.ok(y.move('train1', 'yard1').ok); assert.deepEqual(sums(), [7, 15]);
  assert.deepEqual(y.check(715), { right: false, done: false, say: '715 would be 7 wagons, 1 pallet and 5 crates. The yard has 7 pallets and 15 crates.' });
  assert.ok(y.move('yard0', 'yard1').ok); assert.deepEqual(sums(), [8, 5]); assert.deepEqual(y.column().map((c) => c.carry), [1, 0]);
  assert.ok(y.tidy() && !y.done()); assert.ok(y.check(85).done); assert.ok(y.done());
});

test('52 − 27: a pallet has to be opened first, and the 5 is crossed out for a 4', () => {
  const y = Yard.create(Yard.task(52, '−', 27));
  assert.equal(y.why('yard0', 'train0'), 'The train needs 7 crates. There are only 2 here.');
  assert.ok(y.move('yard1', 'yard0').ok);
  assert.deepEqual(y.column().map((c) => [c.was, c.top, c.sum]), [[5, 4, ''], [2, 12, '']]);
  assert.ok(y.move('yard0', 'train0').ok); assert.ok(y.move('yard1', 'train1').ok);
  assert.deepEqual(y.column().map((c) => [c.was, c.top, c.sum]), [[5, 4, 2], [2, 12, 5]]);
  assert.ok(y.check(25).done);
});

test('203 − 48: with no pallets a wagon is opened first, and the zero turns into a 9', () => {
  const y = Yard.create(Yard.task(203, '−', 48));
  assert.match(y.empty('yard1'), /no pallets here. A wagon opens into ten pallets/);
  assert.equal(y.why('yard2', 'yard0'), 'A wagon opens into ten pallets. Pallets go in the tens.');
  for (const [f, t] of [['yard2', 'yard1'], ['yard1', 'yard0'], ['yard0', 'train0'], ['yard1', 'train1']]) assert.ok(y.move(f, t).ok);
  assert.deepEqual(y.column().map((c) => [c.was, c.top, c.sum]), [[2, 1, 1], [0, 9, 5], [3, 13, 5]]); assert.ok(y.check(155).done);
});

test('any way of playing: the yard, the written sum and every sentence stay true, Undo goes back, and the task can be finished', () => {
  let moves = 0;
  each((t, level, r) => {
    const y = Yard.create(t), was = [];
    const look = () => JSON.stringify([y.kinds.map(y.bay), y.kinds.map(y.train), y.kinds.map(y.swaps), y.column()]);
    for (let n = 0; n < 9; n++) {
      assert.equal(y.value(), expected(y)); isTrue(y, y.now());
      const col = y.column().reverse(), sum = (key) => col.reduce((v, c, i) => v + (c[key] || 0) * WORTH[i], 0);
      assert.equal(sum('top'), t.a); assert.equal(sum('bottom'), t.b); // an exchange never changes the number on top
      col.forEach((c, i) => {
        assert.ok(y.bay(i) >= 0 && y.bay(i) <= 19 && y.bay(i) <= y.most(i), t.text); assert.ok(c.top <= 19); if (c.sum !== '') assert.equal(c.sum, y.bay(i));
      });
      if (!waiting(y).some(Boolean)) { assert.equal(sum('sum'), t.answer); assert.equal(y.tidy(), col.every((c) => !c.over)); }
      if (y.tidy()) assert.equal(col.map((c) => c.sum).reverse().join(''), String(t.answer));
      const before = look();
      for (const from of places(y)) {
        const none = y.empty(from); if (none) isTrue(y, none, { from });
        for (const to of places(y)) { const no = y.why(from, to); if (!no) continue; isTrue(y, no, { from, to }); assert.ok(!y.move(from, to).ok); }
      }
      assert.equal(look(), before, 'a refused move changes nothing');
      const can = allowed(y); if (!can.length) { assert.ok(y.tidy(), t.text); break; }
      const [from, to] = can[Math.floor(r() * can.length)];
      was.push(look()); y.before = y.value();
      const done = y.move(from, to); assert.ok(done.ok); moves++;
      if (done.did === 'join' || done.did === 'open') assert.equal(y.value(), y.before);
      isTrue(y, done.say, { from, to });
      if (r() < 0.2) { assert.ok(y.undo()); assert.equal(look(), was.pop()); }
    }
    const wrong = Yard.create(t); isTrue(wrong, wrong.check(t.answer + 1).say);
    const side = +y.kinds.map(y.bay).reverse().join(''); // the piles written side by side, like 715
    if (side !== t.answer && side > 0) { const c = y.check(side); assert.ok(!c.right); isTrue(y, c.say); }
    const early = y.tidy(), right = y.check(t.answer); assert.ok(right.right); assert.equal(right.done, early); isTrue(y, right.say);
    finish(y); assert.ok(y.done()); isTrue(y, y.now()); assert.equal(y.value(), t.answer);
    while (y.undo()); assert.equal(y.value(), t.a); assert.ok(!y.canUndo());
  }, 1000);
  assert.ok(moves > 25000, `${moves}`);
});

test('hints: first what to look at, then what to do. Followed from the start they finish every task in as few moves as it needs', () => {
  each((t) => {
    const y = Yard.create(t); let steps = 0;
    for (;;) {
      const a = y.help(), c = [0, 1, 2].find((k) => waiting(y)[k]); assert.equal(a.step, 1); isTrue(y, a.say, { short: c });
      const b = y.help(); assert.equal(b.step, 2); isTrue(y, b.say, b); if (!b.to) break;
      assert.equal(a.from, b.from); assert.ok(!a.to); assert.ok(y.move(b.from, b.to).ok, `${t.text}: ${b.say}`); steps++;
    }
    assert.ok(y.tidy()); assert.equal(steps, Yard.exchanges(t.a, t.op, t.b) + [0, 1, 2].filter((k) => y.train(k).n).length, t.text);
  });
});

test('the worked example: its last sentence says where to write, and everything else is as in any other sum', () => {
  each((t) => {
    const y = Yard.create(t, true), other = Yard.create(t); assert.ok(y.example && !other.example);
    assert.equal(y.now(), other.now()); finish(y); isTrue(y, y.now()); assert.match(y.now(), /over the grey numbers/); assert.ok(y.check(t.answer).done); isTrue(y, y.now());
  }, 200);
});

test('the worked example comes with the first sum of a level and never again while the child stays there', () => {
  const top = LEVELS.length - 1, r = seeded(9);
  for (const from of LEVELS) for (const odds of [['clean'], ['fine'], ['hard', 'fine'], ['clean', 'fine', 'hard'], ['clean', 'clean', 'clean', 'fine', 'hard']]) {
    let track = { level: from, good: 0, hard: 0 }, last; // last: the level of the sum before
    for (let i = 0; i < 400; i++) {
      assert.equal(Yard.first(track, last), last !== track.level, JSON.stringify([track, last, odds])); last = track.level;
      track = Yard.step(track, odds[Math.floor(r() * odds.length)]);
    }
  }
  // Opened again, the game knows only what is saved. Three clean sums at the top, or two hard ones at the bottom, are not an arrival.
  assert.equal(Yard.first(['clean', 'clean', 'clean'].reduce(Yard.step, { level: top })), false); assert.equal(Yard.first(['hard', 'hard'].reduce(Yard.step, { level: 0 })), false);
  assert.equal(Yard.first({ level: 3, good: 1, hard: 0 }), false); assert.equal(Yard.first({ level: 3, good: 0, hard: 1 }), false); assert.equal(Yard.first(undefined), true);
});

test('levels: at the top and at the bottom the count stays, and the levels go exactly as they did when it began again', () => {
  const was = ({ level, good, hard }, how) => { // the rule before 25 December 2026
    if (how === 'hard') { good = 0; hard++; } else { hard = 0; if (how === 'clean') good++; }
    if (good >= 3) { good = 0; level = Math.min(level + 1, LEVELS.length - 1); } if (hard >= 2) { hard = 0; level = Math.max(level - 1, 0); }
    return { level, good, hard };
  };
  const r = seeded(21);
  for (const odds of [['clean', 'fine', 'hard'], ['clean', 'clean', 'clean', 'hard'], ['hard', 'hard', 'fine', 'clean']]) for (const level of LEVELS) {
    let a = { level, good: 0, hard: 0 }, b = a;
    for (let i = 0; i < 3000; i++) {
      const how = odds[Math.floor(r() * odds.length)]; a = was(a, how); b = Yard.step(b, how); assert.equal(b.level, a.level);
      assert.ok(b.good <= 2 && b.hard <= 1, 'still what a save may hold');
    }
  }
});

test('every sentence was met and checked at least once', () => {
  const missed = SENTENCES.filter((_, i) => !seen.has(i)).map(([re]) => re.source);
  assert.deepEqual(missed, []);
});

test('the largest and the smallest loads work, with nines, zeros and an answer with fewer digits', () => {
  const adds = [[899, 99], [499, 499], [500, 499], [101, 99], [95, 17]], takes = [[999, 997], [900, 89], [100, 99], [10, 9], [909, 808], [989, 899]];
  for (const [a, op, b] of [...adds.map(([x, y]) => [x, '+', y]), ...takes.map(([x, y]) => [x, '−', y])]) {
    const t = Yard.task(a, op, b), y = Yard.create(t); finish(y); isTrue(y, y.now());
    assert.equal(y.column().map((c) => c.sum).join(''), String(t.answer), t.text); assert.ok(y.check(t.answer).done, t.text);
  }
});

test('levels: three without help go up one, two hard ones in a row go down one, and nothing jumps or falls off the end', () => {
  const walk = (from, list) => list.reduce(Yard.step, { level: from });
  assert.equal(walk(0, ['clean', 'clean']).level, 0); assert.equal(walk(0, ['clean', 'clean', 'clean']).level, 1);
  assert.equal(walk(1, ['clean', 'fine', 'clean', 'fine', 'clean']).level, 2, 'a little help does not take anything away');
  assert.equal(walk(2, ['hard']).level, 2); assert.equal(walk(2, ['hard', 'hard']).level, 1); assert.equal(walk(2, ['hard', 'fine', 'hard']).level, 2);
  assert.equal(walk(0, Array(9).fill('hard')).level, 0); assert.equal(walk(5, Array(9).fill('clean')).level, 5);
  assert.deepEqual(Yard.step(undefined, 'clean'), { level: 0, good: 1, hard: 0 });
  const r = seeded(3); let t = { level: 0 };
  for (let i = 0; i < 5000; i++) {
    const n = Yard.step(t, ['clean', 'fine', 'hard'][Math.floor(r() * 3)]); assert.ok(Math.abs(n.level - t.level) <= 1 && Yard.LEVELS[n.level]); t = n;
  }
});

test('help: refused moves and Undo cost nothing, wrong answers and full hints are counted', () => {
  const y = Yard.create(Yard.task(47, '+', 38));
  for (let i = 0; i < 9; i++) {
    y.move('yard0', 'yard1'); y.move('train0', 'yard0'); y.undo(); y.help(); y.move('train0', 'yard1'); y.move('train1', 'yard1'); y.undo();
  }
  assert.equal(y.how(), 'clean'); y.check(715); assert.equal(y.how(), 'fine'); y.help(); y.help(); y.check(715); assert.equal(y.how(), 'hard');
});

test('help: the same full instruction counts once, however often it is read and whatever is moved and taken back in between', () => {
  const ask = (y, n) => { let h; for (let i = 0; i < n; i++) h = y.help(); return h; };
  each((t) => {
    const two = Yard.create(t), four = Yard.create(t); ask(two, 2); ask(four, 4); assert.deepEqual([two.how(), four.how()], ['fine', 'fine'], t.text);
    for (let i = 0; i < 4; i++) { const h = ask(four, 2); assert.ok(four.move(h.from, h.to).ok); assert.ok(four.undo()); }
    assert.equal(four.how(), 'fine', `${t.text}: done, taken back and asked again`);
  }, 200);
  const y = Yard.create(Yard.task(47, '+', 38)), say = ask(y, 2).say; y.move('train1', 'yard1');
  assert.equal(ask(y, 2).say, say); assert.equal(y.how(), 'fine', 'another load was moved, the instruction is still the same one');
});

test('help: full help on three different steps makes a sum hard, and two such sums in a row still lower the level', () => {
  each((t, level) => {
    const y = Yard.create(t); finish(y); y.help(); assert.equal(y.help().step, 2); assert.equal(y.how(), 'hard', t.text); // the last one is how to write it
    if (level) assert.equal([y.how(), y.how()].reduce(Yard.step, { level }).level, level - 1);
  }, 200);
});

test('an early right answer counts until a wrong one is given after it, also when a step is taken back', () => {
  const early = () => { const y = Yard.create(Yard.task(85, '−', 62)); assert.ok(!y.given()); assert.deepEqual([y.check(23).right, y.done(), y.given()], [true, false, true]); y.move('yard0', 'train0'); y.undo(); return y; };
  const load = (y) => { y.move('yard0', 'train0'); y.move('yard1', 'train1'); assert.ok(y.tidy()); };
  const left = early(); assert.ok(left.given()); load(left); assert.ok(left.done());
  const changed = early(); assert.ok(!changed.check(24).right); assert.ok(!changed.given()); load(changed);
  assert.ok(!changed.done()); assert.equal(changed.now(), 'The yard is tidy. Now write the answer under the line.'); assert.ok(changed.check(23).done); assert.ok(changed.done());
});
