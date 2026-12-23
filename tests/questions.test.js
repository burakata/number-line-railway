const test = require('node:test');
const assert = require('node:assert/strict');
const Q = require('../src/questions.js');
const Story = require('../src/story.js');
const Voice = require('../src/voice.js');

function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Works out a filled-in equation on its own, without using the engine's answer logic.
function value(side) {
  const js = side
    .replace(/,/g, '')
    .replace(/\{(\d+)\/(\d+)\}/g, '($1/$2)')
    .replace(/([\d.]+)%/g, '($1/100)')
    .replace(/ of /g, '*')
    .replace(/²/g, '**2').replace(/³/g, '**3')
    .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  assert.match(js, /^[\d\s.+\-*/()]+$/, 'unexpected text: ' + side);
  return Function(`return (${js})`)();
}

const each = (fn) => {
  const r = seeded(7);
  for (const s of Q.STATIONS) for (let stage = 0; stage < 3; stage++) for (let i = 0; i < 300; i++) fn(Q.make(s, stage, r), s, stage);
};

test('six years, six stations each, unique ids', () => {
  assert.equal(Q.YEARS.length, 6);
  assert.equal(Q.STATIONS.length, 36);
  assert.equal(new Set(Q.STATIONS.map((s) => s.id)).size, 36);
});

test('every question can be answered on the keypad', () => {
  each((q, s) => {
    assert.ok(q.full && !q.full.includes('□') && !/undefined|NaN/.test(q.full + q.text), s.id);
    if (q.choices) {
      assert.equal(q.choices.filter((c) => c === q.answer).length, 1, s.id);
      assert.equal(new Set(q.choices).size, q.choices.length, s.id);
      return;
    }
    assert.equal(q.text.split('□').length, 2, q.text);
    assert.ok(Number.isFinite(q.answer), q.text);
    assert.ok(Q.fmt(q.answer).length <= 7, `${q.text} ${q.answer}`);
    if (q.answer < 0) assert.ok(s.year >= 3, q.text);
    if (!Number.isInteger(q.answer)) assert.ok(s.year >= 3, q.text);
    assert.ok(Q.isRight(q, String(q.answer)));
    assert.ok(!Q.isRight(q, String(q.answer + 1)));
  });
});

test('every plain equation is true once filled in', () => {
  let checked = 0;
  each((q) => {
    const parts = q.full.split(' = ');
    if (parts.length !== 2 || /[a-z]{3,}|[n:<>]|\dp/.test(q.full)) return;
    assert.ok(Math.abs(value(parts[0]) - value(parts[1])) < 1e-9, q.full);
    checked++;
  });
  assert.ok(checked > 20000, 'only checked ' + checked);
});

test('worded questions have the right answer', () => {
  each((q, s) => {
    const n = (q.full.match(/−?[\d,.]*\d/g) || []).map((x) => Number(x.replace(/,/g, '').replace('−', '-')));
    if (s.id === 'round') assert.ok(Math.abs(n[0] - n[2]) <= n[1] / 2 && n[2] % n[1] === 0, q.full);
    if (s.id === 'ratio' && q.full.startsWith('Mean')) assert.equal(n.slice(0, -1).reduce((a, b) => a + b) / (n.length - 1), n.at(-1), q.full);
    if (s.id === 'ratio' && q.full.includes(':')) assert.equal(n[0] * n[3], n[1] * n[2], q.full);
    if (s.id === 'neg6' && q.full.startsWith('From')) assert.equal(n[1] - n[0], n[2], q.full);
    if (s.id === 'algebra') {
      const [eq, sol] = q.full.split(',  n = ');
      const [l, r] = eq.replace(/(\d)n/, '$1 × n').replace('n', sol).split(' = ');
      assert.equal(value(l), value(r), q.full);
    }
    if (s.id === 'equiv' && q.choices) {
      const [l, r] = q.text.split(' □ ').map(value);
      assert.equal(q.answer, Math.abs(l - r) < 1e-9 ? '=' : l < r ? '<' : '>', q.text);
    }
    if (q.visual?.type === 'line') assert.ok(q.visual.at > q.visual.min && q.visual.at < q.visual.max);
  });
});

test('blank or half-typed answers are never right', () => {
  const zero = { answer: 0 };
  for (const given of ['', '-', '.', '−']) assert.equal(Q.isRight(zero, given), false);
  assert.ok(Q.isRight({ answer: -4 }, '−4'));
  assert.ok(Q.isRight({ answer: 0.5 }, '.5'));
});

test('ladder: quick answers climb, slow ones climb slower, two misses drop', () => {
  const L = Q.createLadder(9);
  assert.equal(L.answer(true, 1, 5), 0);
  assert.equal(L.answer(true, 1, 5), 1);
  for (let i = 0; i < 3; i++) assert.equal(L.answer(true, 20, 5), 0);
  assert.equal(L.answer(true, 20, 5), 1);
  assert.equal(L.answer(false, 1, 5), 0);
  assert.equal(L.answer(false, 1, 5), -1);
  assert.equal(L.rung, 10);
});

test('ladder stays inside the network', () => {
  const low = Q.createLadder(0), high = Q.createLadder(Q.TOP);
  for (let i = 0; i < 9; i++) { low.answer(false, 1, 5); high.answer(true, 1, 5); }
  assert.equal(low.rung, 0);
  assert.equal(high.rung, Q.TOP);
});

test('a missed question comes back once', () => {
  const d = Q.createDealer(seeded(3));
  const first = d.next(40);
  d.missed(first);
  const later = [d.next(40), d.next(40), d.next(40)];
  assert.equal(later[2].key, first.key);
  assert.ok(later[2].repeat);
  d.missed(later[2]);
  assert.ok(![1, 2, 3, 4].some(() => d.next(40).repeat));
});

test('tables check: 25 different facts, only from tables met by that year', () => {
  const met = [[2, 5, 10], [2, 5, 10], [2, 3, 4, 5, 8, 10]];
  for (let seed = 0; seed < 600; seed++) {
    const year = seed % 6, list = Q.tablesCheck(year, seeded(seed));
    assert.deepEqual([...new Set(list.map((q) => +q.text.split(' ')[0]))].sort((a, b) => a - b), met[year] || [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    assert.equal(list.length, 25);
    assert.equal(new Set(list.map((q) => q.key)).size, 25);
    for (const q of list) assert.equal(value(q.full.split(' = ')[0]), q.answer);
  }
});

test('ladder says when the last station has been climbed', () => {
  const L = Q.createLadder(Q.TOP);
  L.answer(true, 1, 5);
  assert.equal(L.finished, false);
  L.answer(true, 1, 5);
  assert.equal(L.finished, true);
});

test('story: every station has its own place, person and one short thing to say', () => {
  assert.equal(Story.STOPS.length, Q.STATIONS.length);
  assert.equal(Story.LINES.length, Q.YEARS.length);
  for (const key of ['place', 'who', 'line']) assert.equal(new Set(Story.STOPS.map((s) => s[key])).size, 36, key);
  for (const s of Story.STOPS) assert.ok(s.line.length <= 70, `${s.place}: ${s.line.length}`);
});

const voice = (name, lang, localService = true) => ({ name, lang, localService });

test('voices: only ones on the device, British first', () => {
  const list = [voice('Google UK English Female', 'en-GB', false), voice('Microsoft Zira', 'en-US'), voice('Microsoft Hazel', 'en-GB'), voice('Tolga', 'tr-TR')];
  assert.deepEqual(Voice.usable(list).map((v) => v.name), ['Microsoft Hazel']);
  assert.deepEqual(Voice.usable(list.slice(0, 2)).map((v) => v.name), ['Microsoft Zira']);
  assert.equal(Voice.cast('Wren', false, [list[0], list[3]]), null);
});

test('voices: each person keeps one voice of the right depth', () => {
  const list = [voice('Microsoft George', 'en-GB'), voice('Microsoft Hazel', 'en-GB'), voice('Microsoft Susan', 'en-GB')];
  for (const name of Story.DEEP) assert.ok(Story.STOPS.some((s) => s.who === name), name);
  for (const { who } of Story.STOPS) {
    const deep = Story.DEEP.has(who), part = Voice.cast(who, deep, list);
    assert.equal(/George/.test(part.voice.name), deep, who);
    assert.ok(part.pitch >= 0.85 && part.pitch <= 1.25 && part.rate <= 1, who);
    assert.deepEqual(part, Voice.cast(who, deep, list));
  }
});

test('voices: every line has its recording, and there are no leftovers', () => {
  const fs = require('node:fs'), dir = require('node:path').join(__dirname, '../src/voices');
  const want = Story.spoken().map(([who, , words]) => Voice.fileFor(who, words)).sort();
  assert.equal(new Set(want).size, 46);
  assert.deepEqual(fs.readdirSync(dir).sort(), want); // changed the words? Run scripts/record-voices.mjs
  for (const f of want) assert.ok(fs.statSync(`${dir}/${f}`).size > 10000, f);
});

test('options: four different answers, exactly one right', () => {
  for (const s of Q.STATIONS) for (let stage = 0; stage < 3; stage++) for (let i = 0; i < 150; i++) {
    const q = Q.make(s, stage), list = Q.options(q);
    assert.equal(list.length, q.choices ? q.choices.length : 4, q.text);
    assert.equal(new Set(list).size, list.length, q.text);
    assert.equal(list.filter((x) => Q.isRight(q, x)).length, 1, `${q.text} ${list}`);
  }
});

test('course: only chosen topics, each with its own stage, and says when one is finished', () => {
  const c = Q.createCourse([12, 17]), seen = new Set();
  for (let i = 0; i < 40; i++) seen.add(c.next().station);
  assert.deepEqual([...seen].sort(), [12, 17]);
  const done = Array.from({ length: 6 }, () => c.answer(12, true, 1, 5));
  assert.deepEqual(done, [false, false, false, false, false, true]);
  assert.equal(c.stage(17), 0);
  c.answer(12, false, 1, 5); c.answer(12, false, 1, 5);
  assert.equal(c.stage(12), 1);
});
