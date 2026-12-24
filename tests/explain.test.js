const test = require('node:test');
const assert = require('node:assert/strict');
const Q = require('../src/questions.js');
const { explain, lesson, examples, DRAW } = require('../src/explain.js');

function rng(seed) { let s = seed; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
const TOPICS = Q.STATIONS.filter((s) => s.year === 2 || s.year === 3);
const numbers = (text) => (text.replace(/,/g, '').match(/\d+/g) || []).map(Number);
const num = (x) => +x.replace(/,/g, '').replace('−', '-');
const near = (a, b) => Math.abs(a - b) < 1e-9;
// every different question of a topic that turns up in many goes
function questions(s, many = 400) {
  const r = rng(s.n + 1), all = new Map();
  for (let i = 0; i < many * 3; i++) { const q = Q.make(s, i % 3, r); all.set(q.text + JSON.stringify(q.visual || ''), q); }
  return [...all.values()];
}

/* Worked out here again, without the game's own code. A sentence is true if each of its parts is one of these and holds.
   c: the answer to the last sum so far, the number that is being shared or counted, and the question. */
const N = '(−?[\\d,]+)', UNIT = { 'small mark': 1, one: 1, ten: 10, hundred: 100, tenth: 0.1, hundredth: 0.01 };
const sum = (a, op, b, t) => near({ '×': a * b, '÷': a / b, '+': a + b, '−': a - b }[op], t);
const PARTS = [
  [`${N} ([×÷+−]) ${N} = ${N}`, ([a, op, b, t], c) => sum(num(a), op, num(b), c.last = num(t))],
  [`${N} \\+ ${N} \\+ ${N} = ${N}`, ([a, b, d, t], c) => num(a) + num(b) + num(d) === (c.last = num(t))],
  [`(?:[Dd]ouble|Double) ${N} is ${N}`, ([a, t], c) => 2 * num(a) === (c.last = num(t))],
  [`[Hh]alf of ${N} is ${N}`, ([a, t], c) => num(a) / 2 === (c.last = num(t))],
  [`One more ${N} makes ${N}`, ([g, t], c) => c.last + num(g) === (c.last = num(t))],
  [`Take one ${N} away`, ([g], c) => c.nums.includes(num(g)) && c.nums.includes(9)],
  [`${N} more ${N}s make ${N}`, ([k, g, t], c) => c.last + num(k) * num(g) === (c.last = num(t))],
  [`then ${N} more makes ${N} minutes`, ([k, t], c) => c.last + num(k) === (c.last = num(t)) && c.last === c.q.visual.m],
  [`${N} more makes 10 (ten|hundred)s`, ([k, unit], c) => c.last + num(k) === 10 * UNIT[unit]],
  [`That is two ${N}s`, ([g], c) => c.nums.includes(num(g)) && c.nums.includes(2)],
  ['(?:Count in ([\\d,]+)s|([\\d,]+) tens?|Count in ([\\d,]+)s): ([\\d, ]+)', ([by, tens, , list], c) => { const l = list.split(', ').map(num), g = by ? num(by) : 10; c.last = l[l.length - 1]; return l.every((v, i) => v === g * (i + 1)) && (!tens || l.length === num(tens)); }],
  [`That is ${N} lots of ${N}`, ([k, g], c) => num(k) * num(g) === c.last && c.last === Math.max(...c.nums)],
  ['Double both', () => true], ['Then|Only the hundreds change', () => true],
  // make 100
  [`${N} (ten|hundred)s? and ${N} \\2s? make 10 \\2s`, ([a, unit, b], c) => num(a) + num(b) === 10 && num(a) * UNIT[unit] === c.nums[0] && (c.last = 10 * UNIT[unit])],
  [`That is ${N}`, ([t], c) => num(t) === c.last && c.nums.includes(num(t))],
  [`${N} is ${N} (ten|hundred)s? and ${N}`, ([a, k, unit, rest], c) => num(k) * UNIT[unit] + num(rest) === (c.last = num(a))],
  // three-digit numbers: only the columns that change are named
  ['(?:Add|Take) the (ones|tens)(?: away)?', ([col], c) => String(c.nums[1]).length === (col === 'ones' ? 1 : 2)],
  ['The other digits stay the same', (_, c) => { const [a, t] = [c.nums[0], c.q.answer].map(String), at = String(c.nums[1]).length; return a.length === t.length && [...a].every((d, i) => i === a.length - at || d === t[i]); }],
  [`Split ${N} into ${N} and ${N}`, ([a, rest, tens], c) => num(a) === c.nums[0] && num(rest) + num(tens) === num(a) && num(tens) === (Math.floor(num(a) / 10) % 10) * 10],
  [`That took ${N} too many, so put ${N} back`, ([a, b], c) => a === b && 100 - c.nums[1] === num(a)],
  [`Take ${N} from one ten`, ([b], c) => num(b) === c.nums[1]],
  // the clock
  ['Long hand|Short hand', () => true],
  [`at the ${N}, and ${N} × 5 = ${N} minutes`, ([a, b, t], c) => a === b && num(a) * 5 === num(t) && num(t) === c.q.visual.m],
  [`${N} small marks? past 12 is ${N} minutes?`, ([a, t], c) => a === t && num(t) === c.q.visual.m && num(t) < 5],
  ['The long hand is at 12, so it is an exact hour', (_, c) => c.q.visual.m === 0],
  [`The short hand points to ${N}`, ([h], c) => num(h) === c.q.visual.h && c.q.visual.m === 0],
  [`past ${N}, not yet ${N}`, ([h, to], c) => num(h) === c.q.visual.h && num(to) === (num(h) === 12 ? 1 : num(h) + 1) && c.q.visual.m > 0],
  // fractions
  ['The parts are the same size, so add the top numbers', (_, c) => c.nums[1] === c.nums[3]],
  [`The bottom number stays ${N}`, ([d], c) => num(d) === c.nums[1]],
  [`${N} × ${N} = ${N}, so each of the ${N} equal parts is ${N}`, ([a, b, t, d, one]) => num(a) * num(b) === num(t) && a === d && b === one],
  [`\\{${N}/${N}\\} of ${N} is ${N}`, ([a, b, of, t], c) => near((num(a) / num(b)) * num(of), c.last = num(t))],
  [`Take ${N} of them`, ([k], c) => num(k) === c.nums[0]],
  // rounding
  [`${N} is (?:halfway )?between ${N} and ${N}`, ([a, lo, hi], c) => num(a) === c.nums[0] && num(lo) < num(a) && num(a) < num(hi) && num(hi) - num(lo) === c.nums[1] && num(lo) % c.nums[1] === 0 && (c.span = [num(lo), num(hi)])],
  ['Halfway rounds up', (_, c) => c.span[0] + c.span[1] === 2 * c.nums[0] && c.q.answer === c.span[1]],
  [`It is nearer to ${N}`, ([t], c) => { const far = c.span.find((v) => v !== num(t)); return c.span.includes(num(t)) && Math.abs(num(t) - c.nums[0]) < Math.abs(far - c.nums[0]) && num(t) === c.q.answer; }],
  // below zero
  [`The arrow is ${N} marks? to the left of 0`, ([k], c) => -num(k) === c.q.visual.at],
  ['Numbers left of 0 have a minus sign', () => true],
  [`(Take away|Add) ${N} to reach 0`, ([way, k], c) => { const from = num(c.q.text.match(/^−?\d+/)[0]); c.up = way === 'Add' ? 1 : -1; c.moved = num(k); return from + c.up * num(k) === 0; }],
  [`(Take away|Add) ${N} more to reach ${N}`, ([way, k, t], c) => c.up === (way === 'Add' ? 1 : -1) && c.up * num(k) === num(t) && c.moved + num(k) === c.nums[1] && num(t) === c.q.answer],
  // tenths and hundredths
  [`The ${N} (ten|one)s? becomes? ${N} (one|tenth|hundredth)s?`, ([a, from, b, to], c) => a === b && near((num(a) * UNIT[from]) / c.nums[1], num(b) * UNIT[to]) && Math.floor(c.nums[0] / UNIT[from]) % 10 === num(a)],
  [`There are 0 (one|tenth)s and ${N} (tenth|hundredth)s?, so the ${N} goes (straight after the point|in the second place)`, ([, k, unit, d, where], c) => k === d && near(num(k) * UNIT[unit], c.q.answer) && (where === 'in the second place') === (unit === 'hundredth')],
  [`${N} hundredths make ${N} tenths?(?: and ${N} hundredths?)?`, ([all, a, b = '0'], c) => num(all) === num(a) * 10 + num(b) && near(num(all) / 100, c.q.answer)],
  [`Write the ${N} first, then the ${N}`, ([a, b], c) => `0.${a}${b}` === String(c.q.answer)],
  [`The ${N} goes straight after the point`, ([a], c) => `0.${a}` === String(c.q.answer)],
].map(([re, ok]) => [new RegExp(`^(?:${re})$`), ok]);

// Splits "10 × 6 = 60 and 2 × 6 = 12. 60 + 12 = 72." into its parts and checks each. Gives back the last answer.
function check(say, q, where = q.text) {
  const c = { q, nums: numbers(q.text), last: null };
  const holds = (part) => { const hit = PARTS.find(([re]) => re.test(part)); if (!hit) return null; assert.ok(hit[1](part.match(hit[0]).slice(1), c), `not true: "${part}" in "${say}" for ${where}`); return true; };
  assert.match(say, /[.?]$/, say);
  for (const sentence of say.slice(0, -1).split(/[.?] /)) {
    if (holds(sentence)) continue;
    for (const part of sentence.split(/: |(?<!,) and (?=\d+ ×)|, (?=then )|^(?:Then|then) /).filter(Boolean)) assert.ok(holds(part), `nobody has checked "${part}" in "${say}" for ${where}`);
  }
  return c.last;
}

test('after a mistake: true for every question, whatever the topic or stage', () => {
  for (const s of TOPICS) for (const q of questions(s)) {
    const why = explain(q), last = check(why.say, q), a = numbers(why.say);
    // and it gets to the answer: the last sum of a times table, somewhere in the words of the others
    if (/^\d+ × \d+ = □$/.test(q.text)) assert.equal(last, q.answer, why.say);
    else if (/[×÷] (□|\d+) = |□ ×| of /.test(q.text) && s.id !== 'tenths') assert.ok(a.includes(q.answer), `${q.text}: ${why.say}`);
    else if (s.id === 'three' && !/^Only|stay the same/.test(why.say)) assert.equal(last, q.answer, why.say);
  }
});

test('after a mistake: short, plain, and more than the tip says', () => {
  for (const s of TOPICS) for (const q of questions(s)) {
    const { say } = explain(q);
    assert.ok(say.length <= 100, `${say.length} letters: ${say}`);
    assert.doesNotMatch(say, /[!—–]|undefined|NaN|□|\d{4}/, say); // 4 digits need their comma
    assert.doesNotMatch(say, /\byou (forgot|mixed|should|did)|\bwrong\b/i, 'it never guesses what went wrong');
    assert.notEqual(say, q.tip);
  }
});

test('after a mistake: the other years, and the tables check for any year, are left as they were', () => {
  for (const s of Q.STATIONS) if (!TOPICS.includes(s)) { assert.equal(explain(Q.make(s, 1)), null, s.id); assert.equal(lesson(s.n), null, s.id); }
  assert.equal(explain({ text: '7 × 8 = □', answer: 56, station: null }), null);
});

/* ---------- Pictures: counted in the drawing itself ---------- */
const fills = (svg) => { const c = { first: 0, next: 0, empty: 0, white: 0 }; for (const [, f] of svg.matchAll(/<rect [^>]*?fill="([^"]+)" stroke/g)) c[{ 'var(--line)': 'first', '#F4C430': 'next', none: 'empty', '#fff': 'white' }[f]]++; return c; };
const written = (svg) => [...svg.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
function drawn(see, where) {
  const [w, h, svg, label, zoom = 1] = DRAW[see.type](see);
  for (const v of [w, h, zoom]) assert.ok(v > 0 && Number.isFinite(v), where);
  assert.doesNotMatch(svg + label, /NaN|undefined|null|Infinity/, where); assert.ok(label.length > 10 && label.length < 140 && !/["<>]/.test(label), label);
  for (const [, x] of svg.matchAll(/<(?:text|circle)[^>]* c?x="([\d.-]+)"/g)) assert.ok(+x >= 0 && +x <= w, `${where}: drawn at ${x}, outside ${w}`);
  return { svg, label, words: written(svg), ...fills(svg) };
}
const PICTURE = {
  yard(see, p, q, s) {
    assert.equal(p.first + p.next + p.empty, see.wagons * see.each);
    const nums = numbers(q.text), full = p.first + p.next;
    if (s.id === 'tenths') { assert.ok(near(full / 100, q.answer)); assert.equal(see.wagons * see.each, 100); assert.ok(p.label.startsWith(full % 10 ? `${full} crates out of 100` : `${full / 10} wagon`), p.label); return; }
    assert.equal(full, /^\d+ × \d+ = □$/.test(q.text) ? nums[0] * nums[1] : Math.max(...nums), q.text);
    assert.equal(p.label, `${full / see.each} wagon${full === see.each ? '' : 's'} with ${see.each} crate${see.each === 1 ? '' : 's'} on each${p.empty ? `, and ${p.empty / see.each} empty wagon${p.empty === see.each ? '' : 's'}` : ''}`);
    if (see.tally) assert.deepEqual(p.words.map(Number), Array.from({ length: see.wagons }, (_, i) => see.each * (i + 1)));
  },
  parts(see, p, q, s) {
    const nums = numbers(q.text), filled = p.first + p.next; assert.equal(filled + p.white, see.parts);
    if (s.id === 'tenths') return assert.ok(see.parts === 10 && near(filled / 10, q.answer));
    if (q.text.includes('+')) return assert.deepEqual([p.first, p.next, see.parts], [nums[0], nums[2], nums[1]]);
    assert.deepEqual(p.words.map(Number), [nums[2], ...Array(nums[1]).fill(nums[2] / nums[1])]); assert.equal(filled * (nums[2] / nums[1]), q.answer); assert.equal(see.parts, nums[1]);
  },
  hops(see, p, q, s) {
    const jumps = p.words.filter((t) => /^[+−]/.test(t) && !see.stops.map(Q.fmt).includes(t)).map(num), [a, b] = [see.stops[0], see.stops[see.stops.length - 1]];
    for (const v of see.stops) assert.ok(p.words.includes(Q.fmt(v)), `${q.text}: ${v} is written`);
    see.stops.slice(1).forEach((v, i) => assert.ok(p.words.includes((v > see.stops[i] ? '+' : '−') + Q.fmt(Math.abs(v - see.stops[i])))));
    if (see.step) for (const v of see.stops) assert.ok(v >= see.from && v <= see.to && near(((v - see.from) / see.step) % 1, 0), q.text);
    if (s.id === 'bonds100') { assert.equal(b - a, q.answer); assert.equal(a, numbers(q.text)[0]); assert.equal(b, Math.max(...numbers(q.text))); if (jumps.length) assert.equal(jumps.reduce((x, y) => x + y), q.answer); } else assert.equal(b, q.answer);
    if (s.id === 'below0') { assert.equal(a, num(q.text.match(/^−?\d+/)[0])); assert.equal(see.stops[1], 0); }
  },
  near(see, p, q) { const [v, to] = numbers(q.text); assert.deepEqual([see.at, see.high - see.low, see.low % to, see.to], [v, to, 0, q.answer]); assert.ok(see.low <= v && v < see.high); assert.deepEqual(p.words, [see.low, see.high, v].map(Q.fmt)); },
  places(see, p, q, s) { // read the digits off the two rows
    const digits = p.words.filter((t) => /^\d?$/.test(t)), wide = digits.length / 2, read = (row) => +digits.slice(row * wide, row * wide + wide).map((d) => d || '0').join('');
    const scale = s.id === 'tenths' ? 1 / see.last : 1;
    assert.equal(read(0), Math.round(numbers(q.text)[0] * scale), q.text); assert.equal(read(1), Math.round(q.answer * scale), q.text);
    assert.equal(/<circle [^>]* r="6"/.test(p.svg), s.id === 'tenths', 'a point only where there is one');
    if (see.shift) for (const [, from, to] of p.svg.matchAll(/<path d="M([\d.]+) \S+?L([\d.]+) /g)) assert.equal(10 ** ((to - from) / 92), numbers(q.text)[1], 'the arrows go one column for ÷ 10 and two for ÷ 100');
  },
};

test('pictures: every drawing shows the numbers of its question', () => {
  for (const s of TOPICS) for (const q of questions(s)) {
    const { see } = explain(q);
    if (!see) { assert.ok(s.id === 'below0' && q.visual, q.text); continue; } // that question brings its own
    if (see.type === 'clock') { assert.deepEqual([see.h, see.m], [q.visual.h, q.visual.m]); continue; } // drawn by the game: looked at in the browser tests
    PICTURE[see.type](see, drawn(see, q.text), q, s);
  }
});

test('pictures: the biggest table is still 12 rows that can be counted', () => {
  const p = drawn(explain({ text: '12 × 12 = □', answer: 144, station: TOPICS.find((s) => s.id === 't1112').n }).see, '12 × 12');
  assert.equal(p.first + p.next, 144); assert.equal(p.label, '12 wagons with 12 crates on each'); assert.equal(p.next, 24, 'the two extra wagons stand out');
});

/* ---------- Show me ---------- */
test('show me: one true example for each of the twelve topics, in three short steps', () => {
  for (const s of Q.STATIONS) assert.equal(!!lesson(s.n), TOPICS.includes(s), s.id);
  assert.deepEqual(TOPICS.map((s) => lesson(s.n).text), ['8 × 7 = □', '32 ÷ 8 = □', '37 + □ = 100', '543 + 30 = □', 'The time is □', '{3/4} of 20 = □', '9 × 7 = □', '12 × 6 = □', '56 ÷ 7 = □', '347 to the nearest 10 is □', '3 − 8 = □', '{37/100} = □'], 'the ones on the map');
  for (const s of TOPICS) for (const L of examples(s.n)) {
    const all = L.steps.map((x) => x.say).join(' '); assert.equal(L.steps.length, 3);
    for (const { say, see } of L.steps) {
      assert.ok(say.length <= 90, `${say.length} letters: ${say}`); assert.doesNotMatch(say, /[!—–□]|undefined|NaN|\d{4}/, say);
      for (const [, a, op, b, t] of say.matchAll(/([\d,]+) ([×÷+−]) ([\d,]+) = ([\d,]*\d)/g)) assert.ok(sum(num(a), op, num(b), num(t)), say);
      for (const [, a, b, t] of say.matchAll(/(\d+) is (\d+) \+ (\d+)/g)) assert.equal(+a, +b + +t, say);
      for (const [, a, b, of, t] of say.matchAll(/\{(\d+)\/(\d+)\} of (\d+) is (\d+)/g)) assert.equal((a / b) * of, +t, say);
      for (const [, a, k, unit] of say.matchAll(/([\d,]+) (?:is|has|are) (\d+) (hundred|ten|one)s?\b/g)) assert.equal(Math.floor(num(a) / UNIT[unit]) % (num(a) === 10 * UNIT[unit] ? 100 : 10), +k, say);
      for (const [, a, b, d] of say.matchAll(/(\d+) hundredths are (\d+) tenths and (\d+) hundredths/g)) assert.equal(+a, 10 * b + +d, say);
      for (const [, a, t] of say.matchAll(/Double (\d+) is (\d+)/g)) assert.equal(a * 2, +t);
      for (const [, by, list] of say.matchAll(/in (\d+)s: ([\d, ]+)/g)) list.split(', ').forEach((v, i) => assert.equal(+v, by * (i + 1)));
      if (DRAW[see.type]) drawn(see, L.text); // the clock and the line of the question are drawn by the game
    }
    const near5 = (m) => m - (m % 5), [h, m] = s.id === 'time' ? L.answer.split(':').map(Number) : [];
    if (s.id === 'time') {
      assert.equal(L.text, 'The time is □'); assert.ok(all.includes(L.answer)); assert.ok(L.steps.every((x) => x.see.h === h && x.see.m === m)); assert.ok(new RegExp(`So the hour is ${h}\\.`).test(all), all);
      if (m) assert.ok(all.includes(`5, 10, `) && all.includes(` ${near5(m)}.`), all); if (m % 5) assert.ok(all.includes(`${near5(m)} + ${m % 5} = ${m}`), all);
      continue;
    }
    if (L.text === 'The arrow points to □') { assert.equal(L.steps[0].see.at, L.answer); assert.match(all, new RegExp(`: 1, 2, 3.* ${-L.answer}\\. ${-L.answer} marks to the left of 0 is ${Q.fmt(L.answer)}\\.`)); assert.deepEqual(L.steps[2].see.stops, [0, L.answer]); continue; }
    // the example is a question the topic could ask, and its answer is worked out in the last picture
    assert.ok(Q.isRight({ answer: L.answer }, String(L.answer))); assert.equal(L.answer, worth(L.text), L.text); assert.ok(all.includes(Q.fmt(L.answer)), all);
    const last = { ...L.steps[2].see }; delete last.half; // the halfway mark is only in the example
    PICTURE[last.type](last, drawn(last, L.text), L, s);
  }
});

// Works a question out from its words alone.
function worth(text) {
  const [a, b, c] = numbers(text), frac = /^\{\d+\/\d+\}/.test(text);
  if (/nearest/.test(text)) return Math.floor(a / b + 0.5) * b;
  if (frac) return text.includes('+') ? a + c : text.includes(' of ') ? (a * c) / b : a / b;
  if (/× □|□ ×/.test(text)) return b / a;
  if (/÷ □/.test(text)) return a / b;
  if (/\+ □/.test(text)) return b - a;
  if (text.startsWith('−')) return b - a;
  return { '×': a * b, '÷': a / b, '+': a + b, '−': a - b }[text.match(/ ([×÷+−]) /)[1]];
}

/* What a child has to do in a question, said here again without the game's own code. */
function kind(id, { text, answer }) {
  const [a, b] = numbers(text), shape = text.replace(/[\d,]+/g, 'n').replace(' as a decimal', '').replace('□ × n', 'n × □');
  if (id === 'time') { const m = +answer.split(':')[1]; return !m ? 'an exact hour' : m % 5 ? 'single minutes' : 'minutes in 5s'; }
  if (id === 'bonds100') return `to ${b}, ${a % (b / 10) ? 'two hops' : 'one hop'}`;
  if (id === 'round') return `to ${b}`;
  if (id === 'frac3') return shape + (a === 1 && !text.includes('+') ? ' one part' : '');
  if (id === 'tenths') return `${shape} ${b === 10 || b === 100 ? b : 'other'}${shape.includes('÷') || b !== 100 || a > 9 ? '' : ' no tenths'}`;
  if (id === 'three') { const part = 10 ** (String(b).length - 1), had = (Math.floor(a / part) % 10) * part, now = text.includes('+') ? had + b : had - b; return `${shape} ${part}${part < 100 && (now < 0 || now >= 10 * part) ? ' the next column changes too' : ''}`; }
  return shape;
}

test('show me after a mistake: the same kind of question with other numbers, for every question of a topic', () => {
  for (const s of TOPICS) {
    const general = lesson(s.n), list = questions(s);
    for (const q of list) {
      const L = lesson(s.n, q); assert.equal(kind(s.id, L), kind(s.id, q), `${q.text} ${q.answer} is followed by ${L.text}`);
      assert.ok(L.text !== q.text || L.answer !== q.answer, `${q.text} is only asked again`);
      assert.notDeepEqual([...numbers(L.text), L.answer].sort(), [...numbers(q.text), q.answer].sort(), `${q.text} is only turned round`);
      assert.ok(examples(s.n).includes(L));
    }
    assert.equal(lesson(s.n), general); assert.equal(examples(s.n)[0], general, 'from the map: always the same one');
    assert.equal(lesson(s.n, { ...list[0], station: (s.n + 1) % 36 }), general, 'a question of another topic changes nothing');
  }
});

test("show me after a mistake: also for the forms that today's train and the mine give a fact", () => {
  const M = require('../src/memory.js'), r = rng(5), seen = new Set();
  for (const s of TOPICS.filter((s) => /^[td](348|679|1112|12)$/.test(s.id))) for (const q of questions(s, 60)) for (let i = 0; i < 4; i++) {
    const other = M.related(q, r); if (!other || !lesson(other.station)) continue;
    const id = Q.STATIONS[other.station].id, L = lesson(other.station, other); seen.add(`${id} ${kind(id, other)}`);
    assert.equal(kind(id, L), kind(id, other), `${other.text} at ${id}`); assert.notEqual(L.answer * 1e4 + numbers(L.text)[0], other.answer * 1e4 + numbers(other.text)[0]);
  }
  assert.ok(seen.size > 7, [...seen].join('; '));
});
