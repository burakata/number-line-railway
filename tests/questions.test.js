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
    if (q.time) return assert.ok(Q.isRight(q, q.answer), q.text); // written as 3:45, see the clock test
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

// The first question with these words that a topic's own generator makes.
function made(id, stage, text) {
  const s = Q.STATIONS.find((x) => x.id === id), r = seeded(3);
  for (let i = 0; i < 20000; i++) { const q = Q.make(s, stage, r); if (q.text === text) return q; }
  assert.fail('never asked: ' + text);
}

test('tips: each question gets one that fits it', () => {
  const want = [
    ['t2510', 2, '10 ÷ 5 = □', /^Count in 5s/], ['t2510', 1, '5 × 7 = □', /^10 × 7 is 70\. Halve it/], ['t2510', 0, '2 × 9 = □', /^Double 9/],
    ['frac3', 0, '{1/3} of 24 = □', /^Split 24 into 3 equal parts/], ['frac3', 1, '{3/11} + {4/11} = {□/11}', /add the top numbers: 3 \+ 4/], ['frac3', 2, '{2/3} of 12 = □', /^Find \{1\/3\} of 12 first/],
    ['t348', 0, '3 × 7 = □', /^Double 7, then add one more 7/], ['t348', 1, '8 × 7 = □', /^4 × 7 is 28\. Double it/], ['d348', 0, '24 ÷ 3 = □', /3/], ['d348', 2, '40 ÷ □ = 5', /5 × 5 is 25\. Keep adding 5/],
    ['bonds100', 1, '150 + □ = 1,000', /200 first/], ['three', 2, '515 − 90 = □', /Take away 100, then put 10 back/], ['halves', 2, '{1/3} of 6 = □', /3 equal parts/],
    ['t679', 1, '6 × 7 = □', /^5 × 7 is 35\. Add one more 7/], ['t679', 1, '9 × 7 = □', /^10 × 7 is 70\. Take one 7 away/], ['pct5', 1, '0.55 = □%', /hundredths/], ['primes', 2, 'Which is a factor of 45?', /45/],
  ];
  for (const [id, stage, text, tip] of want) assert.match(made(id, stage, text).tip, tip, text);
});

test('stages: what a topic asks last is never as easy as what it asks before', () => {
  const nums = (q) => [...q.text.matchAll(/[\d,.]+/g)].map(([x]) => +x.replace(/,/g, '')), tens = (x) => Math.round(x * 100) % 10 === 0;
  // three-digit numbers: one digit changes, then the ones go past a ten, then the tens go past a hundred
  const three = (q) => { const [a, b] = nums(q), unit = 10 ** (String(b).length - 1), digit = Math.floor(a / unit) % 10, to = digit + (q.text.includes('+') ? 1 : -1) * (b / unit); return to >= 0 && to <= 9 ? 0 : unit === 1 ? 1 : 2; };
  const rules = {
    three: (q, s) => three(q) === s,
    bonds100: (q, s) => { const [a, whole] = nums(q); return s === 1 ? whole === 1000 && a % 100 === 50 : whole === 100 && (a % 5 === 0) === (s === 0); }, // 5s to 100, 50s to 1,000, any number to 100
    time: (q, s) => s < 2 || +q.answer.split(':')[1] % 5 > 0,
    tenths: (q, s) => s < 2 || nums(q)[0] % 10 > 0, x10: (q, s) => s < 2 || nums(q)[0] % 10 > 0, // not 30 ÷ 10
    dec5: (q, s) => s < 2 || !tens(nums(q)[0]), // not 0.30 + □ = 1
    mult: (q, s) => s < 2 || nums(q)[0] % 10 > 0, add100: (q, s) => s < 2 || nums(q)[1] % 10 > 0, sub100: (q, s) => s < 2 || nums(q)[1] % 10 > 0,
  };
  const units = new Set();
  each((q, s, stage) => { if (rules[s.id]) assert.ok(rules[s.id](q, stage), `${s.id}, stage ${stage}: ${q.text} ${q.answer}`); if (s.id === 'three' && !stage) units.add(String(nums(q)[1]).length + q.text.match(/[+−]/)[0]); });
  assert.equal(units.size, 6, 'the first stage has ones, tens and hundreds, to add and to take away');
});

test('stages: the last one of a table topic leaves out 2 and 10 times, the first two keep them', () => {
  const seen = {}; // the other number, for each topic and stage: 2 in □ × 7 = 14
  const TABLES = { t348: [3, 4, 8], d348: [3, 4, 8], t679: [6, 7, 9], t1112: [7, 8, 11, 12], d12: [6, 7, 8, 9, 11, 12] };
  each((q, s, stage) => {
    if (!TABLES[s.id]) return; const three = q.full.match(/\d+/g).map(Number), [a, b] = three.sort((x, y) => x - y); // the biggest is the product
    if (stage === 2) for (const n of [a, b]) assert.ok(![1, 2, 10].includes(n), q.full);
    for (const [n, other] of [[a, b], [b, a]]) if (TABLES[s.id].includes(n)) (seen[s.id + stage] = seen[s.id + stage] || new Set()).add(other);
  });
  for (const id of Object.keys(TABLES)) for (const stage of [0, 1, 2]) assert.deepEqual([...seen[id + stage]].sort((x, y) => x - y), stage < 2 ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [3, 4, 5, 6, 7, 8, 9, 11, 12], `${id}, stage ${stage}`);
});

test('tips: always there, short, true, and never the answer itself', () => {
  let sums = 0;
  each((q, s) => {
    assert.ok(q.tip && q.tip.length <= 100 && !/undefined|NaN/.test(q.tip), `${q.text}: ${q.tip}`);
    for (const [, a, sign, b, c] of q.tip.matchAll(/(−?[\d,.]*\d) ([×+]) ([\d,.]*\d) (?:is|makes) ([\d,.]*\d)/g)) {
      sums++;
      assert.ok(Math.abs(value(`${a} ${sign} ${b}`) - value(c)) < 1e-9, q.tip);
      assert.notEqual(value(c), q.answer, `${q.text}: ${q.tip}`);
    }
  });
  assert.ok(sums > 3000, 'only checked ' + sums);
});

test('keys: every answer can be typed with the keys its topic shows', () => {
  each((q, s) => {
    if (q.choices) return;
    const extra = Q.fmt(q.answer).replace(/[\d,]/g, '');
    for (const c of extra) assert.equal(s.keys, c, `${s.id}: ${q.text} ${q.answer}`);
  });
  assert.deepEqual(Q.STATIONS.filter((s) => s.keys).map((s) => s.id), ['time', 'below0', 'tenths', 'x10', 'dec5', 'neg6', 'equiv']);
});

test('clock: the colon comes by itself before the last two digits, and what is seen is what counts', () => {
  const clock = { answer: '11:50', time: true }, type = (keys, q = clock) => [...keys].reduce((typed, k) => Q.typing(q, typed, k), '');
  for (const [keys, seen] of [['1', '1'], ['11', '11'], ['115', '1:15'], ['1150', '11:50'], ['450', '4:50'], ['0450', '04:50'], ['11:', '11:'], ['11:5', '11:5'], ['11:50', '11:50'], ['4:50', '4:50']]) assert.equal(Q.shown(clock, type(keys)), seen, keys);
  for (const keys of ['11505', '11:505', '1150:', '11::50']) assert.equal(Q.shown(clock, type(keys)), '11:50', keys + ': nothing after the minutes, and one colon');
  assert.equal(Q.shown(clock, type('115:')), '1:15', 'it is there already');
  for (const keys of ['115', '1150', '450', '4:50']) assert.equal(Q.isRight({ answer: Q.shown(clock, type(keys)), time: true }, type(keys)), true, keys);
  assert.equal(Q.shown({ answer: 1150 }, '1150'), '1150', 'only for a time'); assert.equal(Q.shown({ answer: -4 }, '-4'), '−4');
});

test('clock: the time is written, with or without the colon', () => {
  const q = { answer: '3:05', time: true };
  for (const given of ['3:05', '03:05', '305']) assert.ok(Q.isRight(q, given), given);
  for (const given of ['3:50', '5:03', '3:5', '3', '', '1:15']) assert.equal(Q.isRight(q, given), false, given);
  assert.ok(Q.isRight({ answer: '12:30', time: true }, '1230'));
  for (const half of ['3', '3:', '3:5', '12']) assert.equal(Q.unfinished(q, half), true, half);
  for (const whole of ['3:05', '305', '1230', '12:30']) assert.equal(Q.unfinished(q, whole), false, whole);
  assert.equal(Q.unfinished({ answer: 3 }, '3'), false);
  each((c, s) => { if (s.id === 'time') { assert.ok(!c.choices && c.time); assert.match(c.answer, /^\d{1,2}:\d\d$/); assert.equal(Q.options(c).length, 4); } });
});
