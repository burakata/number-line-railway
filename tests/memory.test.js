const test = require('node:test');
const assert = require('node:assert/strict');
const Q = require('../src/questions.js');
const M = require('../src/memory.js');

function rng(seed) { let s = seed; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
const n = (id) => Q.STATIONS.find((s) => s.id === id).n;
const times = (a, b) => ({ text: `${a} × ${b} = □`, answer: a * b, station: n('t348'), stage: 1 });
const answer = (know, question, ok, day, extra = {}) => M.record(know, { question, ok, secs: 2, pace: 5, day, ...extra });
const daily = (know, day, more = {}) => M.createDaily(know, { day, year: 2, ladder: Q.createLadder(36), ...more }, rng(day + 1));

test('keys: turned-round facts are one, division stays apart, the rest are skills', () => {
  assert.equal(M.keyOf(times(8, 7)), M.keyOf(times(7, 8)));
  const div = (text, a) => M.keyOf({ text, answer: a, station: n('d348'), stage: 0 });
  assert.equal(div('24 ÷ 8 = □', 3), 'd24/8');
  assert.equal(div('□ × 8 = 24', 3), 'd24/8');
  assert.equal(div('8 × □ = 24', 3), 'd24/8');
  assert.equal(div('24 ÷ □ = 8', 3), 'd24/8');
  assert.equal(M.keyOf({ text: '34 × 6 = □', answer: 204, station: n('mult'), stage: 2 }), 's:mult:2');
});

test('every question in the game can be remembered and asked again correctly', () => {
  const r = rng(5);
  for (const s of Q.STATIONS) for (let stage = 0; stage < 3; stage++) for (let i = 0; i < 40; i++) {
    const q = Q.make(s, stage, r), key = M.keyOf(q), back = M.ask(key, r);
    assert.ok(Q.isRight(back, back.choices ? back.answer : String(back.answer)), key);
    assert.equal(M.keyOf(back), key);
    assert.ok(M.yearOf(key) <= 5);
    const m = back.text.replace(/,/g, '').match(/^(\d+) ([×÷]) (\d+) = □$/);
    if (m) assert.equal(back.answer, m[2] === '×' ? m[1] * m[3] : m[1] / m[3]);
  }
});

test('a mistake comes back after 1, 2, 4, 8 and 16 days, then is learned', () => {
  const know = M.fresh(), q = times(7, 8);
  answer(know, q, false, 100);
  assert.deepEqual(M.due(know, 100), []);
  let day = 101;
  for (const gap of [2, 4, 8, 16]) {
    assert.deepEqual(M.due(know, day), ['x7x8']);
    answer(know, q, true, day);
    assert.deepEqual(M.due(know, day + gap - 1), []);
    day += gap;
  }
  assert.deepEqual(M.due(know, day), ['x7x8']);
  answer(know, q, true, day);
  assert.deepEqual(M.due(know, day + 1000), []);
  assert.equal(M.state(know.facts.x7x8), 'quick');
});

test('right again on the same day does not count as learned; a later mistake starts over', () => {
  const know = M.fresh(), q = times(6, 8);
  answer(know, q, false, 10);
  answer(know, q, true, 10); answer(know, { ...q, repeat: true }, true, 10);
  assert.equal(M.state(know.facts.x6x8), 'tricky');
  assert.deepEqual(M.due(know, 11), ['x6x8']);
  answer(know, q, true, 11); answer(know, q, false, 12);
  assert.deepEqual(M.due(know, 13), ['x6x8']);
});

test('slow answers and picks from four are never called quick', () => {
  const know = M.fresh();
  for (let i = 0; i < 4; i++) { answer(know, times(3, 4), true, 1, { secs: 9 }); answer(know, times(3, 8), true, 1, { sure: false }); }
  assert.equal(M.state(know.facts.x3x4), 'slow');
  assert.equal(M.state(know.facts.x3x8), 'slow');
});

test("today's train: 24 questions, old mistakes first, then new with a tip, then a mix", () => {
  const know = M.fresh();
  answer(know, times(4, 7), false, 1); answer(know, times(8, 9), false, 1);
  const d = daily(know, 2), got = [];
  for (let i = 0; i < d.length; i++) got.push(d.next());
  assert.equal(got.length, 24);
  assert.deepEqual(got.slice(0, 2).map(M.keyOf).sort(), ['x4x7', 'x8x9']);
  assert.ok(got.slice(0, 2).every((q) => q.kind === 'back'));
  assert.ok(got.slice(8, 16).every((q) => q.kind === 'new' && q.station === n('t348')));
  assert.deepEqual(got.map((q) => !!q.showTip).indexOf(true), 8);
  assert.equal(got.filter((q) => q.showTip).length, 1);
  assert.ok(got.slice(16).every((q) => q.kind === 'mix'));
  assert.ok(got.every((q) => Q.STATIONS[q.station].year <= 2));
});

test("today's train: a miss returns three later, many old ones spill into the last leg, and it can resume", () => {
  const know = M.fresh();
  for (let b = 2; b <= 12; b++) answer(know, times(8, b), false, 1);
  const d = daily(know, 2), got = [d.next()];
  d.missed(got[0]);
  for (let i = 1; i < 24; i++) got.push(d.next());
  assert.equal(got[3].kind, 'again'); assert.equal(got[3].text, got[0].text);
  assert.equal(got.filter((q) => q.kind === 'back').length, 11);
  assert.ok(got.slice(8, 16).every((q) => q.kind === 'new'));
  assert.equal(daily(know, 2, { from: 10 }).next().kind, 'new');
});

test("today's train works on the very first day of every year, and at the top of the last one", () => {
  for (let year = 0; year < 6; year++) for (const rung of [year * 18, year * 18 + 17]) {
    const d = M.createDaily(M.fresh(), { day: 1, year, ladder: Q.createLadder(rung) }, rng(rung + 3));
    for (let i = 0; i < 24; i++) { const q = d.next(); assert.ok(q.text && q.station >= 0); assert.ok(Q.STATIONS[q.station].year <= year); }
  }
});

test('report: names the table that causes trouble and what to ask at home', () => {
  const know = M.fresh();
  for (const b of [6, 7, 9]) answer(know, times(8, b), false, 20);
  answer(know, times(2, 3), true, 19); answer(know, times(2, 3), true, 20);
  const p = M.report(know, 20, 2);
  assert.equal(p.table, 8);
  assert.equal(p.home.length, 3);
  for (const h of p.home) { const [a, b] = h.text.split(' × '); assert.equal(h.answer, a * b); }
  assert.equal(p.tomorrow, 3);
  assert.equal(p.cell(9, 8), 'tricky'); assert.equal(p.cell(3, 2), 'quick'); assert.equal(p.cell(12, 12), 'new');
  assert.deepEqual(p.days.at(-1), { day: 20, asked: 4, right: 1 });
  assert.equal(M.report(M.fresh(), 20, 2).played, false);
});

test('days follow the local calendar and old history is dropped', () => {
  assert.equal(M.dayOf(new Date(2026, 11, 23, 0, 1)) - M.dayOf(new Date(2026, 11, 22, 23, 59)), 1);
  assert.equal(M.dayOf(new Date(2026, 2, 30, 0, 30)) - M.dayOf(new Date(2026, 2, 28, 23, 30)), 2); // the clocks go forward
  const know = M.fresh();
  answer(know, times(3, 4), true, 1); answer(know, times(3, 4), true, 100);
  assert.deepEqual(Object.keys(know.days), ['100']);
});

test('report: one quick right answer is not listed as something to work on', () => {
  const know = M.fresh();
  answer(know, times(3, 8), true, 5); answer(know, times(4, 8), true, 5, { secs: 12 });
  assert.deepEqual(M.report(know, 5, 2).home.map((h) => h.text), ['4 × 8']);
});

test('going well needs quick answers on two different days', () => {
  const know = M.fresh(), q = times(6, 7);
  for (let i = 0; i < 5; i++) answer(know, q, true, 1);
  assert.equal(M.state(know.facts.x6x7), 'slow');
  answer(know, q, true, 2);
  assert.equal(M.state(know.facts.x6x7), 'quick');
  answer(know, q, true, 3, { secs: 20 }); // slow once: show it twice again
  assert.equal(M.state(know.facts.x6x7), 'slow');
  answer(know, q, true, 4); assert.equal(M.state(know.facts.x6x7), 'slow');
  answer(know, q, true, 5); assert.equal(M.state(know.facts.x6x7), 'quick');
});

test('an answer that says nothing about speed neither helps nor harms', () => {
  const know = M.fresh(), q = times(6, 7);
  answer(know, q, true, 1); answer(know, q, true, 2);
  answer(know, q, true, 3, { sure: false });
  assert.equal(M.state(know.facts.x6x7), 'quick');
  answer(know, times(4, 9), true, 1, { sure: false }); answer(know, times(4, 9), true, 2, { sure: false }); answer(know, times(4, 9), true, 3, { sure: false });
  assert.equal(M.state(know.facts.x4x9), 'slow');
  assert.deepEqual(M.report(know, 3, 2).home, [], 'not listed as something to work on');
});

test('questions that always have buttons: right on three days in a row, never by two lucky taps', () => {
  const know = M.fresh(), prime = { text: 'Is 7 a prime number?', answer: 'Yes', choices: ['Yes', 'No'], station: n('primes'), stage: 0 }, state = () => M.state(know.facts['s:primes:0']);
  for (let i = 0; i < 6; i++) answer(know, prime, true, 1);
  assert.equal(state(), 'slow');
  answer(know, prime, true, 2); assert.equal(state(), 'slow');
  answer(know, prime, true, 3); assert.equal(state(), 'quick');
  answer(know, prime, false, 4); assert.equal(state(), 'tricky');
  let day = 5; for (const gap of [2, 4, 8, 16, 0]) { answer(know, prime, true, day); day += gap; }
  assert.deepEqual(M.due(know, day + 99), [], 'learned in the end');
});

test('topics: going well takes two days, and can be reached with typed clocks and with buttons only', () => {
  const Clock = Q.STATIONS[n('time')], topic = (know, id) => M.report(know, 9, 5).topics.find((t) => t.station.id === id).state;
  const know = M.fresh(), clock = () => ({ ...Q.make(Clock, 0) }), prime = () => ({ ...Q.make(Q.STATIONS[n('primes')], 0) });
  for (let i = 0; i < 8; i++) { answer(know, clock(), true, 1); answer(know, prime(), true, 1); }
  assert.equal(topic(know, 'time'), 'slow'); assert.equal(topic(know, 'primes'), 'slow');
  for (const day of [2, 3]) { answer(know, clock(), true, day); answer(know, prime(), true, day); }
  assert.equal(topic(know, 'time'), 'quick'); assert.equal(topic(know, 'primes'), 'quick');
});

/* A topic counts the days that went well, not the days it was played. */
const topicOf = (know, day, id = 't348') => M.report(know, day, 5).topics.find((t) => t.station.id === id).state;
const advice = (know, day) => M.week(know, day, 2).words.practise;

test('topics: a day with only a mistake is not one of the two quick days', () => {
  const know = M.fresh(), q = times(7, 8);
  answer(know, q, false, 1); for (let i = 0; i < 9; i++) answer(know, q, true, 2);
  assert.equal(topicOf(know, 2), 'slow'); assert.equal(M.report(know, 2, 2).cell(7, 8), 'slow', 'the topic and the fact agree');
  assert.match(advice(know, 2), /7 × 8\. Right last time, but not yet quick on two different days/);
  answer(know, q, true, 3);
  assert.equal(topicOf(know, 3), 'quick'); assert.equal(M.report(know, 3, 2).cell(7, 8), 'quick'); assert.equal(advice(know, 3), null);
});

test('topics: a slow day, and a second go, are not quick days either', () => {
  const know = M.fresh(); answer(know, times(4, 7), true, 1, { secs: 30 }); for (let i = 3; i < 10; i++) answer(know, times(8, i), true, 2);
  assert.equal(topicOf(know, 2), 'slow');
  answer(know, { ...times(4, 7), repeat: true }, true, 3); assert.equal(topicOf(know, 3), 'slow');
  answer(know, times(4, 7), true, 4); assert.equal(topicOf(know, 4), 'quick');
});

test('topics: days only in the mine need three with a right answer, and three wrong or empty ones do not count', () => {
  const know = M.fresh(), mine = (ok, day, i = day) => answer(know, times(4, 3 + (i % 9)), ok, day, { sure: false });
  mine(false, 1); for (let i = 0; i < 9; i++) mine(true, 2, i); mine(true, 3);
  assert.equal(topicOf(know, 3), 'slow', 'played on three days, right on two'); mine(true, 4); assert.equal(topicOf(know, 4), 'quick');
  assert.equal(M.state(know.facts.x3x4), 'slow', 'one fact is never called quick from there');
});

test('topics: buttons only need three days with a right first answer', () => {
  const know = M.fresh(), prime = (ok, day) => answer(know, { text: `Is ${day} a prime number?`, answer: 'Yes', choices: ['Yes', 'No'], station: n('primes'), stage: 0 }, ok, day);
  prime(false, 1); for (let i = 0; i < 9; i++) prime(true, 2); prime(true, 3); assert.equal(topicOf(know, 3, 'primes'), 'slow');
  prime(true, 4); assert.equal(topicOf(know, 4, 'primes'), 'quick');
});

test('topics: a quick day and days in the mine are told apart', () => {
  const know = M.fresh(); for (let i = 3; i < 10; i++) answer(know, times(8, i), true, 1);
  for (const day of [2, 3, 4]) answer(know, times(8, 4), true, day, { sure: false });
  assert.equal(topicOf(know, 4), 'slow', 'quick on one day only'); answer(know, times(8, 4), true, 5); assert.equal(topicOf(know, 5), 'quick');
});

// r: the last answers. n: the days it was played, kept since 23 December 2026. Which of the days went well was not kept.
test('topics: an old save keeps the days that no mistake could have taken up', () => {
  const state = (T) => M.topicState(T);
  assert.equal(state({ r: '22222222', n: 2, day: 5 }), 'quick'); assert.equal(state({ r: '0222222222', n: 2, day: 5 }), 'slow', 'the first day may have been the mistake');
  assert.equal(state({ r: '0222222222', n: 3, day: 5 }), 'quick'); assert.equal(state({ r: '222222222222', n: 1, day: 5 }), 'slow');
  assert.equal(state({ r: '3333333', n: 3, day: 5 }), 'quick'); assert.equal(state({ r: '03333333', n: 3, day: 5 }), 'slow');
  assert.equal(state({ r: '22222222', day: 5 }), 'quick', 'from before days were kept');
  const know = M.fresh(); know.topics.t348 = { r: '0222222222', n: 2, day: 5 };
  answer(know, times(8, 4), true, 5); assert.equal(topicOf(know, 5), 'slow', 'the same day does not count twice');
  answer(know, times(8, 4), true, 6); assert.equal(topicOf(know, 6), 'quick', 'one more quick day settles it');
});

test('a second go at a question whose answer was just shown is counted apart', () => {
  const know = M.fresh(), q = times(7, 8);
  answer(know, q, false, 1); answer(know, { ...q, repeat: true }, true, 1); answer(know, times(3, 4), true, 1);
  assert.deepEqual(know.days[1], { asked: 2, right: 1, again: 1 });
});

test('records saved by the earlier version keep their state', () => {
  assert.equal(M.state({ r: '122' }), 'quick'); assert.equal(M.state({ r: '12' }), 'slow');
  const know = M.fresh(); know.facts.x6x7 = { r: '22' }; know.topics.t348 = { r: '22222222', day: 1 };
  assert.equal(M.report(know, 2, 2).topics.find((t) => t.station.id === 't348').state, 'quick');
  answer(know, times(6, 7), true, 2);
  assert.equal(M.state(know.facts.x6x7), 'quick');
});

test("today's train: put away at any point and taken out again, it goes on exactly as it would have", () => {
  for (let stop = 1; stop < 24; stop++) for (const answered of [true, false]) {
    const know = M.fresh(); for (const b of [3, 6, 7]) answer(know, times(8, b), false, 1);
    const plain = M.createDaily(know, { day: 2, year: 2, ladder: Q.createLadder(36) }, rng(9)), r = rng(9);
    let d = M.createDaily(know, { day: 2, year: 2, ladder: Q.createLadder(36) }, r);
    for (let i = 1; i <= 24; i++) {
      const want = plain.next(), got = d.next();
      if (i === stop && !answered) { // left with the question still on screen: the same one is waiting
        d = M.createDaily(know, { day: 2, year: 2, ladder: Q.createLadder(36), saved: JSON.parse(JSON.stringify(d.state(false))) }, r);
        assert.deepEqual(d.next(), got);
      }
      assert.deepEqual(got, want, `question ${i}, stopped at ${stop}`);
      if (i % 5 === 1) { plain.missed(want); d.missed(got); }
      if (i === stop && answered) d = M.createDaily(know, { day: 2, year: 2, ladder: Q.createLadder(36), saved: JSON.parse(JSON.stringify(d.state(true))) }, r);
      assert.equal(d.at, i);
    }
  }
});

/* The same numbers asked another way, once a missed question has been put right */
const form = (q) => (q.text.includes('÷') ? 'divide' : /^□|× □/.test(q.text) ? 'missing' : 'times');

test('old mistakes for a visit to the mine: due today, from its own stations, asked under the station that is visited', () => {
  const know = M.fresh(), miss = (q, day) => answer(know, q, false, day), clock = Q.make(Q.STATIONS[n('time')], 2);
  miss(times(7, 8), 8); miss(clock, 6); miss(times(12, 4), 7); miss(times(3, 4), 9);
  const at = (...ids) => M.missed(know, 9, ids.map(n)).map((q) => [M.keyOf(q), Q.STATIONS[q.station].id]);
  assert.deepEqual(at('t348', 'time'), [['s:time:2', 'time'], ['x4x12', 't348'], ['x7x8', 't348']], 'longest waiting first, and not the one from today');
  assert.deepEqual(at('t679', 't1112', 'd12'), [['x4x12', 't1112'], ['x7x8', 't679']], 'times before division, and the right table');
  assert.deepEqual(at('t679'), [['x7x8', 't679']]); assert.deepEqual(at('round', 'frac3'), []); assert.deepEqual(at('d12'), [['x4x12', 'd12'], ['x7x8', 'd12']]);
  answer(know, times(8, 7), true, 9); assert.deepEqual(at('t679'), [], 'put right, it waits for its next day');
});

test('an easy table fact that was missed still comes back, in the mine and in today\'s train', () => {
  const easy = [['7 × 2 = □', 14, 't679', 'x2x7'], ['14 ÷ 7 = □', 2, 'd12', 'd14/7'], ['120 ÷ 12 = □', 10, 'd12', 'd120/12'], ['□ × 8 = 80', 10, 't348', 'd80/8']];
  for (const [text, right, id, key] of easy) {
    const know = M.fresh(); answer(know, { text, answer: right, station: n(id), stage: 2 }, false, 5);
    assert.deepEqual(M.missed(know, 6, [n(id)]).map(M.keyOf), [key], text);
    assert.equal(M.keyOf(daily(know, 6, { year: 3 }).next()), key, text);
  }
});

test('related: the same three numbers in another form, true, and filed under a Year 3 or 4 topic', () => {
  const r = rng(3), seen = new Set();
  for (const s of Q.STATIONS) for (let i = 0; i < 300; i++) {
    const q = Q.make(s, i % 3, r), other = M.related(q, r);
    if (!['t348', 'd348', 't679', 't1112', 'd12'].includes(s.id)) { assert.equal(other, null, s.id); continue; }
    const three = (x) => [...x.text.match(/\d+/g).map(Number), x.answer].sort((a, b) => a - b), [a, b, c] = other.text.match(/\d+|□/g).map((v) => (v === '□' ? other.answer : +v));
    assert.deepEqual(three(other), three(q)); assert.notEqual(form(other), form(q)); seen.add(form(q) + ' to ' + form(other));
    assert.ok(other.text.includes('÷') ? a / b === c : a * b === c, other.text); assert.equal(other.full, other.text.replace('□', other.answer));
    const t = Q.STATIONS[other.station]; assert.ok(t.year === 2 || t.year === 3); assert.equal(other.key, t.id + other.text);
    assert.ok(other.repeat && other.related && other.tip.length > 5 && Q.isRight(other, String(other.answer)));
  }
  assert.equal(seen.size, 6, [...seen].join());
});

test('related: counted as a second go, no proof when right, a mistake when wrong', () => {
  const know = M.fresh(), q = times(7, 8), other = M.related(q, rng(1)), key = M.keyOf(other);
  answer(know, q, false, 1); answer(know, { ...q, repeat: true }, true, 1); const before = JSON.stringify(know.facts.x7x8);
  answer(know, other, true, 1);
  assert.deepEqual(know.days[1], { asked: 1, right: 0, again: 2 }); assert.equal(JSON.stringify(know.facts.x7x8), before); assert.ok(!know.facts[key] || !know.facts[key].good);
  answer(know, other, false, 1); assert.ok(M.due(know, 2).includes(key));
});

// Plays today's train to the end. wrong: which questions to miss.
function ride(d, wrong, asked = []) {
  while (d.at < 24) { const q = d.next(); asked.push(q); if (wrong.includes(d.at)) d.missed(q); else d.putRight(q); }
  return asked;
}

test("today's train: put right, a missed fact comes back three later in another form, and only once", () => {
  for (let day = 2; day < 40; day++) {
    const asked = ride(daily(M.fresh(), day), [9]), [missed, again, other] = [8, 11, 14].map((i) => asked[i]);
    assert.equal(again.text, missed.text); assert.equal(again.kind, 'again');
    assert.equal(other.kind, 'related'); assert.notEqual(form(other), form(missed));
    assert.equal(asked.filter((q) => q.related).length, 1); assert.equal(asked.length, 24);
  }
  // not when the second go is wrong too, and not for topics that are no times table
  assert.ok(!ride(daily(M.fresh(), 2), [9, 12]).some((q) => q.related));
  assert.ok(!ride(daily(M.fresh(), 2, { ladder: Q.createLadder(n('time') * 3) }), [9]).some((q) => q.related));
});

test("today's train: another form never takes the place of an older mistake or of a missed question", () => {
  const know = M.fresh(); for (const b of [3, 4, 6, 7, 8, 9]) answer(know, times(8, b), false, 1);
  for (let day = 2; day < 40; day++) for (const wrong of [[1, 2, 3], [1, 3, 5, 7], [6, 7, 8], [9, 10, 11, 12], [1, 2, 3, 17, 18, 19]]) {
    const asked = ride(daily(know, day), wrong), kinds = asked.map((q) => q.kind), say = `${wrong}: ${kinds}`;
    assert.equal(kinds.filter((k) => k === 'back').length, 6, 'every old mistake still has its turn: ' + say);
    for (const i of wrong) if (!asked[i - 1].repeat) assert.ok(asked.slice(i + 2).some((q) => q.kind === 'again' && q.text === asked[i - 1].text), 'and so does every missed question: ' + say);
    assert.equal(asked.findIndex((q, i) => q.related && [...asked.keys()].some((j) => j > i && kinds[j] === 'back' && Math.floor(i / 8) !== 1)), -1, 'old ones go first: ' + say);
    assert.ok(kinds.includes('related'), say);
  }
});

test("today's train: put away with another form waiting, it is still there, and what the earlier version saved goes on", () => {
  const start = () => daily(M.fresh(), 4), whole = ride(start(), [9]).map((q) => q.text), at = ride(start(), [9]).findIndex((q) => q.related) + 1;
  assert.equal(at, 15);
  for (const stop of [12, 13, 14]) {
    const d = start(), before = []; while (d.at < stop) { const q = d.next(); before.push(q); if (d.at === 9) d.missed(q); else d.putRight(q); }
    const saved = JSON.parse(JSON.stringify(d.state(true))); assert.deepEqual(saved.again.map((x) => [x.at, x.question.related]), [[15, true]]);
    const after = ride(M.createDaily(M.fresh(), { day: 4, year: 2, ladder: Q.createLadder(36), saved }, rng(5)), []);
    assert.equal(after[at - stop - 1].text, whole[at - 1]); assert.equal(after[at - stop - 1].kind, 'related'); assert.equal(before.length + after.length, 24);
  }
  // a train left half way before there were other forms: a missed question is waiting, and one had already come back
  const q = { ...times(7, 8), full: '7 × 8 = 56', tip: 'x', key: 't3487 × 8 = □' }, old = { at: 6, met: -1, waiting: [], again: [{ at: 8, question: q }], recent: [q.key], held: { ...times(3, 4), repeat: true, kind: 'again' } };
  const went = ride(M.createDaily(M.fresh(), { day: 4, year: 2, ladder: Q.createLadder(36), saved: JSON.parse(JSON.stringify(old)) }, rng(5)), []);
  assert.equal(went.length, 19); assert.equal(went[0].text, '3 × 4 = □'); assert.equal(went[2].text, q.text); assert.equal(went[2].kind, 'again');
  assert.equal(went.filter((x) => x.related).length, 2, 'both are put right, so both turn round');
});

/* The week in words */
test('week: days, questions and right at the first go, for the last seven days only', () => {
  const know = M.fresh();
  answer(know, times(2, 3), true, 13); // eight days ago
  answer(know, times(2, 4), true, 14); answer(know, times(2, 5), false, 14); answer(know, { ...times(2, 5), repeat: true }, true, 14);
  answer(know, times(2, 4), true, 20);
  const w = M.week(know, 20, 2);
  assert.deepEqual([w.days, w.asked, w.right], [2, 3, 2]);
  assert.equal(w.words.played, 'Played on 2 of the last 7 days.'); assert.equal(w.words.asked, '3 questions, 2 right at the first go.');
  assert.ok(!JSON.stringify(M.week(know, 20, 2)).includes('%'), 'never a share');
  assert.equal(M.week(know, 14, 2).words.asked, '3 questions, 2 right at the first go.', 'what comes after the day is not counted');
});

test('week: newly learned is the first time a fact is going well, and only while it still is', () => {
  const know = M.fresh(), learned = (day) => M.week(know, day, 2).learned;
  answer(know, times(3, 4), true, 10); assert.deepEqual(learned(10), [], 'one good day is not enough');
  answer(know, times(3, 4), true, 11); assert.deepEqual(learned(11), ['3 × 4']);
  assert.deepEqual(learned(17), ['3 × 4']); assert.deepEqual(learned(18), [], 'a week later it is not new');
  answer(know, times(3, 4), false, 12); assert.deepEqual(learned(12), []);
  answer(know, times(3, 4), true, 20); answer(know, times(3, 4), true, 21);
  assert.equal(M.state(know.facts.x3x4), 'quick'); assert.deepEqual(learned(21), [], 'learned again is not newly learned');
  const clock = { ...Q.make(Q.STATIONS[n('time')], 2) }; for (const d of [21, 22]) answer(know, clock, true, d);
  assert.equal(M.week(know, 22, 2).words.learned, 'Newly going well: Tell the time (harder questions).');
});

test('week: a save from before the day was kept never passes old knowledge off as new', () => {
  const know = M.fresh(); know.facts.x6x7 = { r: '222', good: 3, on: 9 }; know.facts.x6x8 = { r: '22' }; know.facts.x6x9 = { r: '2', good: 1, on: 9 };
  assert.deepEqual(M.week(know, 10, 3).learned, []); assert.equal(M.week(know, 10, 3).words.learned, null, 'it says nothing rather than "none"');
  for (const b of [7, 8, 9]) answer(know, times(6, b), true, 10);
  assert.deepEqual(M.week(know, 10, 3).learned, ['6 × 9'], 'only the one that got there today');
  answer(know, times(6, 7), false, 11); for (const d of [12, 13]) answer(know, times(6, 7), true, d);
  assert.deepEqual(M.week(know, 13, 3).learned, ['6 × 9']);
});

test('week: one thing to practise, the same as the title of the page, and true', () => {
  const know = M.fresh(), words = (day) => M.week(know, day, 2).words.practise;
  assert.deepEqual(M.week(know, 5, 2).words, { played: 'No questions in the last 7 days.', asked: null, learned: null, practise: null });
  answer(know, times(4, 8), true, 5, { secs: 12 });
  assert.equal(words(5), 'Worth practising: 4 × 8. Right last time, but not yet quick on two different days.');
  answer(know, times(8, 9), false, 5); assert.equal(words(5), 'Worth practising: 8 × 9. Missed, and not yet right on a later day.');
  for (const b of [6, 7, 11, 12]) answer(know, times(8, b), false, 5);
  assert.equal(M.report(know, 5, 2).table, 8);
  assert.equal(words(5), 'Worth practising: the 8 times table. Missed, and not yet right on a later day: 8 × 9, 6 × 8, 7 × 8, 8 × 11 and 1 more.');
  const other = M.fresh(); answer(other, Q.make(Q.STATIONS[n('time')], 0), false, 5);
  assert.equal(M.week(other, 5, 2).words.practise, 'Worth practising: Tell the time. Missed, and not yet right on a later day.');
});

test('week: many new ones are counted, and a topic the game no longer has does not stop the page', () => {
  const know = M.fresh(); for (let b = 2; b <= 10; b++) for (const d of [1, 2]) answer(know, times(3, b), true, d);
  know.facts['s:gone:1'] = { r: '22', good: 2, got: 2 };
  assert.match(M.week(know, 2, 2).words.learned, /^Newly going well: (3 × \d+|2 × 3)(, (3 × \d+|2 × 3)){5} and 3 more\.$/);
});
