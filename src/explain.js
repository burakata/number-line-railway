/* What the game says and draws after a mistake on a Year 3 or 4 topic, and the worked examples behind "Show me".
   An explanation uses only the numbers in the question, so it is always true. It never guesses what went wrong.
   see: one picture, or none where a picture would not help. DRAW turns it into [width, height, svg, label, zoom].
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';
  const { STATIONS, fmt } = typeof require === 'function' ? require('./questions.js') : root.Questions;

  const many = (n, one) => `${fmt(n)} ${one}${n === 1 ? '' : 's'}`;
  const upTo = (g, c) => Array.from({ length: c }, (_, i) => g * (i + 1)).join(', '); // 8, 16, 24
  const more = (n, g) => (n === 1 ? `One more ${g} makes` : `${n} more ${g}s make`);
  // Wagons with the same number of crates on each: some in the line's colour, some yellow, some left empty.
  const wagons = (each, first, next = 0, empty = 0, tally = false) => ({ type: 'yard', wagons: first + next + empty, each, first: first * each, next: next * each, tally });
  const crates = (n) => ({ type: 'yard', wagons: 10, each: 10, first: n - (n % 10), next: n % 10 }); // out of a hundred
  const hops = (...stops) => ({ type: 'hops', stops });
  const track = (from, to, step, ...stops) => ({ type: 'hops', stops, from, to, step }); // the same, to scale

  /* ---------- Times tables and division: from a fact close by ---------- */
  function times(a, b) {
    const has = (n) => a === n || b === n, g = (n) => (a === n ? b : a), t = a * b;
    const from = (c, words, first, next, empty) => ({ say: words(g(c)), see: wagons(g(c), first, next, empty) });
    if (has(10)) { const n = g(10); return { say: `${many(n, 'ten')}: ${upTo(10, n)}.`, see: wagons(10, n) }; }
    if (has(2)) return from(2, (g) => `That is two ${g}s: ${g} + ${g} = ${t}.`, 1, 1);
    if (has(5)) return from(5, (g) => `10 × ${g} = ${10 * g}. Half of ${10 * g} is ${t}.`, 5, 0, 5);
    if (has(11)) return from(11, (g) => `10 × ${g} = ${10 * g}. One more ${g} makes ${t}.`, 10, 1);
    if (has(9) && has(8)) return from(9, (g) => `8 × ${g} = ${8 * g}. One more ${g} makes ${t}.`, 8, 1); // a square is easy to remember
    if (has(9)) return from(9, (g) => `10 × ${g} = ${10 * g}. Take one ${g} away: ${10 * g} − ${g} = ${t}.`, 9, 0, 1);
    if (has(4)) return from(4, (g) => `Double ${g} is ${2 * g}. Double ${2 * g} is ${t}.`, 2, 2);
    if (has(3)) return from(3, (g) => `Double ${g} is ${2 * g}. One more ${g} makes ${t}.`, 2, 1);
    if (has(12)) return from(12, (g) => `10 × ${g} = ${10 * g} and 2 × ${g} = ${2 * g}. ${10 * g} + ${2 * g} = ${t}.`, 10, 2);
    if (has(8)) return from(8, (g) => `4 × ${g} = ${4 * g}. Double ${4 * g} is ${t}.`, 4, 4);
    if (has(6)) return from(6, (g) => `5 × ${g} = ${5 * g}. One more ${g} makes ${t}.`, 5, 1);
    return from(b, (g) => `5 × ${g} = ${5 * g} and 2 × ${g} = ${2 * g}. ${5 * g} + ${2 * g} = ${t}.`, 5, 2); // 7 × 7
  }
  function groups(n, g) { // how many gs make n
    const c = n / g;
    if (c <= 5) return { say: `Count in ${g}s: ${upTo(g, c)}. That is ${c} lots of ${g}.`, see: wagons(g, c, 0, 0, true) };
    if (c === 10) return { say: `5 × ${g} = ${5 * g}. Double both: 10 × ${g} = ${n}.`, see: wagons(g, 5, 5) };
    const near = c > 10 ? 10 : 5;
    return { say: `${near} × ${g} = ${near * g}. ${more(c - near, g)} ${n}. That is ${c} lots of ${g}.`, see: wagons(g, near, c - near) };
  }
  const quarter = (n) => ({ say: `Half of ${n} is ${n / 2}. Half of ${n / 2} is ${n / 4}.`, see: wagons(n / 4, 2, 2) });
  function fact({ text }) {
    const [x, y] = numbers(text);
    if (/^\d+ × \d/.test(text)) return times(x, y);
    if (/× □|□ ×/.test(text)) return groups(y, x);
    return y === 4 && !text.includes('÷ □') ? quarter(x) : groups(x, y); // 40 ÷ □ = 5 asks how many 5s make 40
  }

  /* ---------- The other topics ---------- */
  const numbers = (text) => (text.replace(/,/g, '').match(/\d+/g) || []).map(Number);

  function make100({ text }) {
    const [a] = numbers(text), whole = text.includes('1,000') ? 1000 : 100, step = whole / 10, ten = whole === 100 ? 'ten' : 'hundred';
    const have = Math.floor(a / step), next = (have + 1) * step;
    if (a % step === 0) return { say: `${many(have, ten)} and ${many(10 - have, ten)} make 10 ${ten}s. That is ${fmt(whole)}.`, see: track(0, whole, step, a, whole) };
    if (next === whole) return { say: `${a} is ${many(have, ten)} and ${a % step}. ${step - (a % step)} more makes 10 ${ten}s.`, see: track(whole - step, whole, step / 10, a, whole) };
    const [up, rest] = [next - a, whole - next];
    return { say: `${a} + ${up} = ${next}. ${next} + ${rest} = ${fmt(whole)}. ${up} + ${rest} = ${up + rest}.`, see: hops(a, next, whole) };
  }

  function three({ text, answer }) {
    const [a, b] = numbers(text), add = text.includes('+'), sign = add ? '+' : '−', part = b < 10 ? 1 : b < 100 ? 10 : 100;
    const have = (Math.floor(a / part) % 10) * part, sum = add ? have + b : have - b, rest = a - have;
    const digits = { type: 'places', first: 100, last: 1, rows: [a, answer] };
    if (part === 100) return { say: `Only the hundreds change: ${have} ${sign} ${b} = ${sum}.`, see: digits };
    if (sum >= 0 && sum < 10 * part) return { say: `${add ? `Add the ${part === 1 ? 'ones' : 'tens'}` : `Take the ${part === 1 ? 'ones' : 'tens'} away`}: ${have} ${sign} ${b} = ${sum}. The other digits stay the same.`, see: digits };
    if (part === 10) return add ? { say: `Split ${a} into ${rest} and ${have}. ${have} + ${b} = ${sum}. ${rest} + ${sum} = ${answer}.`, see: digits } : { say: `${a} − 100 = ${a - 100}. That took ${100 - b} too many, so put ${100 - b} back: ${a - 100} + ${100 - b} = ${answer}.`, see: digits };
    if (sum === 10) return { say: `${have} + ${b} = 10. Then ${rest} + 10 = ${answer}.`, see: track(rest, answer, 1, a, answer) };
    if (!have) return { say: `Take ${b} from one ten: 10 − ${b} = ${10 - b}. Then ${a - 10} + ${10 - b} = ${answer}.`, see: track(a - 10, a, 1, a, answer) };
    const ten = add ? rest + 10 : rest, near = Math.abs(ten - a);
    return { say: `${a} ${sign} ${near} = ${ten}. ${ten} ${sign} ${b - near} = ${answer}.`, see: hops(a, ten, answer) };
  }

  function time({ visual: { h, m } }) {
    const at = Math.floor(m / 5), small = m % 5, see = { type: 'clock', h, m, count: true };
    if (!m) return { say: `The long hand is at 12, so it is an exact hour. The short hand points to ${h}.`, see };
    const long = !at ? `${many(small, 'small mark')} past 12 is ${many(m, 'minute')}` : small ? `${at} × 5 = ${at * 5}, then ${small} more makes ${m} minutes` : `at the ${at}, and ${at} × 5 = ${m} minutes`;
    return { say: `Long hand: ${long}. Short hand: past ${h}, not yet ${(h % 12) + 1}.`, see };
  }

  function fractions({ text }) {
    const [x, d, y] = numbers(text);
    if (text.includes('+')) return { say: `The parts are the same size, so add the top numbers: ${x} + ${y} = ${x + y}. The bottom number stays ${d}.`, see: { type: 'parts', parts: d, first: x, next: y } };
    const one = y / d, see = { type: 'parts', parts: d, first: x, next: 0, each: one, whole: y };
    return x === 1 ? { say: `${d} × ${one} = ${y}, so each of the ${d} equal parts is ${one}.`, see } : { say: `{1/${d}} of ${y} is ${one}. Take ${x} of them: ${x} × ${one} = ${x * one}.`, see };
  }

  function rounding({ text, answer }) {
    const [n, to] = numbers(text), low = n - (n % to), high = low + to, half = n * 2 === low + high;
    return { say: half ? `${fmt(n)} is halfway between ${fmt(low)} and ${fmt(high)}. Halfway rounds up.` : `${fmt(n)} is between ${fmt(low)} and ${fmt(high)}. It is nearer to ${fmt(answer)}.`, see: { type: 'near', low, high, at: n, to: answer } };
  }

  function belowZero({ text, answer, visual }) {
    if (visual) return { say: `The arrow is ${many(-answer, 'mark')} to the left of 0. Numbers left of 0 have a minus sign.` }; // the question has its own picture
    const [a, b] = numbers(text), down = !text.startsWith('−'), from = down ? a : -a;
    const say = down ? `Take away ${a} to reach 0. Take away ${b - a} more to reach ${fmt(answer)}.` : `Add ${a} to reach 0. Add ${b - a} more to reach ${answer}.`;
    return { say, see: track(Math.min(from, answer) - 1, Math.max(from, answer) + 1, 1, from, 0, answer) };
  }

  const COLUMNS = { 100: 'hundred', 10: 'ten', 1: 'one', 0.1: 'tenth', 0.01: 'hundredth' };
  function tenths({ text, answer }) {
    const [n, d] = numbers(text);
    if (text.includes('÷')) {
      const move = (digit, place) => (digit ? `The ${many(digit, COLUMNS[place])} ${digit === 1 ? 'becomes' : 'become'} ${many(digit, COLUMNS[+(place / d).toFixed(2)])}.` : '');
      return { say: [move(Math.floor(n / 10), 10), move(n % 10, 1)].filter(Boolean).join(' '), see: { type: 'places', first: 10, last: d === 10 ? 0.1 : 0.01, rows: [n, answer], shift: d === 10 ? 1 : 2 } };
    }
    if (d === 10) return { say: `There are 0 ones and ${many(n, 'tenth')}, so the ${n} goes straight after the point.`, see: { type: 'parts', parts: 10, first: n, next: 0 } };
    const all = (100 / d) * n, [first, second] = [Math.floor(all / 10), all % 10];
    const made = !second ? `make ${many(first, 'tenth')}` : first ? `make ${many(first, 'tenth')} and ${many(second, 'hundredth')}` : '';
    if (d !== 100) return { say: `{${n}/${d}} of 100 is ${all}. ${all} hundredths ${made}.`, see: crates(all) };
    if (!first) return { say: `There are 0 tenths and ${many(second, 'hundredth')}, so the ${second} goes in the second place.`, see: crates(n) };
    return { say: `${n} hundredths ${made}. ${second ? `Write the ${first} first, then the ${second}` : `The ${first} goes straight after the point`}.`, see: crates(n) };
  }

  const WAYS = { t348: fact, d348: fact, bonds100: make100, three, time, frac3: fractions, t679: fact, t1112: fact, d12: fact, round: rounding, below0: belowZero, tenths };
  // { say, see } for a question of Year 3 or 4, or null: the other years keep their tip.
  function explain(question) {
    const s = STATIONS[question.station], way = s && WAYS[s.id];
    return way ? way(question) : null;
  }

  /* ---------- Show me: worked examples in three short steps ---------- */
  // Each of these makes an example out of its numbers: { text, answer, steps: [{ say, see }] }.
  const example = (text, answer, ...steps) => ({ text, answer, steps: steps.map(([say, see]) => ({ say, see })) });

  // Times tables and division
  const eight = (g) => example(`8 × ${g} = □`, 8 * g,
    [`8 × ${g} is 8 wagons with ${g} crates on each.`, wagons(g, 8)],
    [`Start with half of the wagons: 4 × ${g} = ${4 * g}.`, wagons(g, 4, 0, 4)],
    [`Now double it. Double ${4 * g} is ${8 * g}.`, wagons(g, 4, 4)]);
  const nine = (g) => example(`9 × ${g} = □`, 9 * g,
    [`Start with a fact that is easy to remember: 10 × ${g} = ${10 * g}.`, wagons(g, 10)],
    [`9 × ${g} is one wagon less. Take one ${g} away.`, wagons(g, 9, 0, 1)],
    [`${10 * g} − ${g} = ${9 * g}.`, wagons(g, 9, 0, 1)]);
  const twelve = (g) => example(`12 × ${g} = □`, 12 * g,
    [`12 is 10 and 2. Start with 10 × ${g} = ${10 * g}.`, wagons(g, 10, 0, 2)],
    [`Now the other two wagons: 2 × ${g} = ${2 * g}.`, wagons(g, 10, 2)],
    [`Put them together: ${10 * g} + ${2 * g} = ${12 * g}.`, wagons(g, 10, 2)]);
  // c wagons with g on each make n. sum: how the question says it, with "what" for the number that is looked for.
  function load(text, answer, sum, c, g, end) {
    const n = c * g, asks = `${sum} asks: how many ${g}s make ${n}?`;
    if (c <= 5) return example(text, answer,
      [`${asks} Load ${g} crates on a wagon.`, wagons(g, 1, 0, c - 1, true)],
      [`Keep going until you reach ${n}. Count in ${g}s: ${upTo(g, c)}.`, wagons(g, c, 0, 0, true)],
      [`That is ${c} wagons. ${c} × ${g} = ${n}, so ${end}.`, wagons(g, c, 0, 0, true)]);
    return example(text, answer,
      [`${asks} Start with 5 × ${g} = ${5 * g}.`, wagons(g, 5, 0, c - 5)],
      [`Keep adding ${g} until you reach ${n}: ${upTo(g, c).split(', ').slice(5).join(', ')}.`, wagons(g, 5, c - 5)],
      [`5 wagons and ${c - 5} more is ${c} wagons. So ${end}.`, wagons(g, 5, c - 5)]);
  }
  const divide = (n, g) => load(`${n} ÷ ${g} = □`, n / g, `${n} ÷ ${g}`, n / g, g, `${n} ÷ ${g} = ${n / g}`);
  const divisor = (n, g) => load(`${n} ÷ □ = ${g}`, n / g, `${n} ÷ what = ${g}`, n / g, g, `${n} ÷ ${n / g} = ${g}`);
  const missing = (g, n) => load(`${g} × □ = ${n}`, n / g, `${g} × what = ${n}`, n / g, g, `${g} × ${n / g} = ${n}`);

  // Make 100 and make 1,000
  function twoHops(a, whole) {
    const step = whole / 10, unit = COLUMNS[step], next = a - (a % step) + step;
    return example(`${a} + □ = ${fmt(whole)}`, whole - a,
      [`Hop from ${a} up to the next ${unit}. ${a} + ${next - a} = ${next}.`, hops(a, next)],
      [`Then hop up to ${fmt(whole)} in ${unit}s. ${next} + ${whole - next} = ${fmt(whole)}.`, hops(a, next, whole)],
      [`Put the two hops together. ${next - a} + ${whole - next} = ${whole - a}.`, hops(a, next, whole)]);
  }
  function oneHop(a, whole) {
    const step = whole / 10, unit = COLUMNS[step], k = a / step;
    return example(`${a} + □ = ${fmt(whole)}`, whole - a,
      [`${fmt(whole)} is 10 ${unit}s. ${a} is ${k} ${unit}s.`, track(0, whole, step, 0, a)],
      [`Count on from ${k} ${unit}s to 10 ${unit}s. That is ${10 - k} more ${unit}s.`, track(0, whole, step, a, whole)],
      [`So the missing number is ${10 - k} ${unit}s: ${a} + ${whole - a} = ${fmt(whole)}.`, track(0, whole, step, a, whole)]);
  }

  // Three-digit numbers. b is ones, tens or hundreds and nothing else.
  const digits = (...rows) => ({ type: 'places', first: 100, last: 1, rows });
  const partOf = (b) => (b < 10 ? 1 : b < 100 ? 10 : 100);
  function column(a, sign, b) { // only one column changes
    const part = partOf(b), unit = COLUMNS[part], have = Math.floor(a / part) % 10, t = sign === '+' ? a + b : a - b, rest = [100, 10, 1].filter((p) => p !== part).map((p) => COLUMNS[p] + 's');
    return example(`${a} ${sign} ${b} = □`, t,
      [`${b} is ${many(b / part, unit)}, so look at the ${unit}s. ${a} has ${many(have, unit)}.`, { ...digits(a), mark: part }],
      [`${sign === '+' ? `Add the ${unit}s` : `Take the ${unit}s away`}: ${have * part} ${sign} ${b} = ${sign === '+' ? have * part + b : have * part - b}.`, { ...digits(a, t), only: part }],
      [`The ${rest[0]} and the ${rest[1]} stay the same: ${t}.`, digits(a, t)]);
  }
  function overTen(a, sign, b) { // to the ten first, then the rest
    const near = sign === '+' ? 10 - (a % 10) : a % 10, ten = sign === '+' ? a + near : a - near, t = sign === '+' ? a + b : a - b;
    return example(`${a} ${sign} ${b} = □`, t,
      [`Go ${sign === '+' ? 'up' : 'back'} to the ten first. ${a} ${sign} ${near} = ${ten}.`, hops(a, ten)],
      [`${b} is ${near} + ${b - near}, so there ${b - near === 1 ? 'is' : 'are'} ${b - near} more to ${sign === '+' ? 'add' : 'take away'}.`, hops(a, ten)],
      [`${ten} ${sign} ${b - near} = ${t}.`, hops(a, ten, t)]);
  }
  function overHundred(a, b) {
    const have = (Math.floor(a / 10) % 10) * 10, sum = have + b, rest = a - have;
    return example(`${a} + ${b} = □`, a + b,
      [`${b} is ${many(b / 10, 'ten')}, so look at the tens. ${a} has ${many(have / 10, 'ten')}.`, { ...digits(a), mark: 10 }],
      [`Add the tens: ${have} + ${b} = ${sum}. That makes a new hundred.`, { ...digits(a, a + b), only: 10 }],
      [`Put it with the rest of ${a}: ${rest} + ${sum} = ${a + b}.`, digits(a, a + b)]);
  }
  const underHundred = (a, b) => example(`${a} − ${b} = □`, a - b,
    [`There are not enough tens, so take away 100 first: ${a} − 100 = ${a - 100}.`, digits(a, a - 100)],
    [`That took ${100 - b} too many, because 100 − ${b} = ${100 - b}.`, digits(a, a - 100)],
    [`Put ${100 - b} back: ${a - 100} + ${100 - b} = ${a - b}.`, digits(a, a - b)]);

  // The clock. count: false keeps it the same size without the minutes round it.
  function clockAt(h, m) {
    const see = (count) => ({ type: 'clock', h, m, count }), small = m % 5, answer = `${h}:${String(m).padStart(2, '0')}`;
    const hour = [`The short hand shows the hour. It is past ${h}, not yet ${(h % 12) + 1}. So the hour is ${h}.`, see(false)];
    if (!m) return example('The time is □', answer,
      ['The long hand points to 12, so it is an exact hour. There are 0 minutes.', see(false)],
      [`The short hand points to ${h}. So the hour is ${h}.`, see(false)],
      [`Write the hour, then two zeros for the minutes: ${answer}.`, see(false)]);
    if (small) return example('The time is □', answer, hour,
      [`The long hand is just past the ${(m - small) / 5}. Count in 5s to there: ${upTo(5, (m - small) / 5)}.`, see(true)],
      [`Then add the small marks: ${m - small} + ${small} = ${m}. The time is ${answer}.`, see(true)]);
    return example('The time is □', answer, hour,
      [`The long hand shows the minutes. Count in 5s: ${upTo(5, m / 5)}.`, see(true)],
      [`Write the hour, then the minutes: ${answer}.`, see(true)]);
  }

  // Fractions
  const onePart = (d, n) => example(`{1/${d}} of ${n} = □`, n / d,
    [`The bottom number is ${d}. Split ${n} into ${d} equal parts.`, { type: 'parts', parts: d, first: 0, next: 0, whole: n }],
    [`${n} ÷ ${d} = ${n / d}, so there are ${n / d} in each part.`, { type: 'parts', parts: d, first: 0, next: 0, each: n / d, whole: n }],
    [`The top number is 1. Take 1 part: {1/${d}} of ${n} is ${n / d}.`, { type: 'parts', parts: d, first: 1, next: 0, each: n / d, whole: n }]);
  function someParts(x, d, n) {
    const one = n / d, see = (first) => ({ type: 'parts', parts: d, first, next: 0, each: one, whole: n });
    return example(`{${x}/${d}} of ${n} = □`, x * one,
      [`The bottom number is ${d}. Split ${n} into ${d} equal parts: ${n} ÷ ${d} = ${one}.`, see(0)],
      [`One part is {1/${d}}. So {1/${d}} of ${n} is ${one}.`, see(1)],
      [`The top number is ${x}. Take ${x} parts: ${x} × ${one} = ${x * one}.`, see(x)]);
  }
  const addParts = (x, y, d) => example(`{${x}/${d}} + {${y}/${d}} = {□/${d}}`, x + y,
    [`{${x}/${d}} is ${x} of ${d} equal parts.`, { type: 'parts', parts: d, first: x, next: 0 }],
    [`Add ${y} more parts of the same size: ${x} + ${y} = ${x + y}.`, { type: 'parts', parts: d, first: x, next: y }],
    [`The parts are still the same size, so the bottom number stays ${d}: {${x + y}/${d}}.`, { type: 'parts', parts: d, first: x, next: y }]);

  // Rounding, and numbers below zero
  function round(n, to) {
    const low = n - (n % to), high = low + to, half = low + to / 2, up = n > half, t = up ? high : low, see = { type: 'near', low, high, at: n };
    return example(`${fmt(n)} to the nearest ${fmt(to)} is □`, t,
      [`${fmt(n)} is between ${fmt(low)} and ${fmt(high)}.`, see],
      [`Halfway is ${fmt(half)}. ${fmt(n)} is ${up ? 'past' : 'before'} halfway.`, { ...see, half: true }],
      [`So it is nearer to ${fmt(t)}. A number exactly halfway rounds up${up ? ' too' : ''}.`, { ...see, to: t, half: true }]);
  }
  const down = (a, b) => example(`${a} − ${b} = □`, a - b,
    [`Start at ${a} and go down to 0. That takes away ${a} of the ${b}.`, track(a - b - 1, a + 1, 1, a, 0)],
    [`There ${b - a === 1 ? 'is' : 'are'} ${b - a} more to take away, because ${a} + ${b - a} = ${b}.`, track(a - b - 1, a + 1, 1, a, 0, a - b)],
    [`${b - a} below 0 is ${fmt(a - b)}. Remember the minus sign.`, track(a - b - 1, a + 1, 1, a, 0, a - b)]);
  const upFrom = (a, b) => example(`${fmt(-a)} + ${b} = □`, b - a,
    [`Start at ${fmt(-a)} and go up to 0. That adds ${a} of the ${b}.`, track(-a - 1, b - a + 1, 1, -a, 0)],
    [`There ${b - a === 1 ? 'is' : 'are'} ${b - a} more to add, because ${a} + ${b - a} = ${b}.`, track(-a - 1, b - a + 1, 1, -a, 0, b - a)],
    [`${b - a} above 0 is ${b - a}. It has no minus sign.`, track(-a - 1, b - a + 1, 1, -a, 0, b - a)]);
  function arrow(k) {
    const see = { type: 'line', min: -10, max: 5, step: 1, label: 5, at: -k };
    return example('The arrow points to □', -k,
      ['Find 0 on the line. Numbers to the left of 0 are below zero.', see],
      [`Count the marks from 0 to the arrow: ${upTo(1, k)}.`, see],
      [`${k} marks to the left of 0 is ${fmt(-k)}. Remember the minus sign.`, track(-10, 5, 1, 0, -k)]);
  }

  // Tenths and hundredths
  const HUNDRED = 'Here are 100 crates. One crate is one hundredth. A wagon of 10 is one tenth.', PLACES = 'Tenths go straight after the point, then hundredths';
  const tenth = (n) => example(`{${n}/10} = □`, n / 10,
    ['The wagon has 10 equal parts. Each part is one tenth.', { type: 'parts', parts: 10, first: 0, next: 0 }],
    [`{${n}/10} is ${n} of the parts: ${many(n, 'tenth')}.`, { type: 'parts', parts: 10, first: n, next: 0 }],
    [`There are 0 ones. Tenths go straight after the point: ${n / 10}.`, { type: 'parts', parts: 10, first: n, next: 0 }]);
  function hundredth(n) {
    const wagon = Math.floor(n / 10), left = n % 10;
    return example(`{${n}/100} = □`, n / 100, [HUNDRED, wagons(10, 10)],
      [wagon ? `${n} crates fill ${many(wagon, 'wagon')}, with ${left} more: ${many(wagon, 'tenth')} and ${many(left, 'hundredth')}.` : `${n} crates do not fill a wagon: 0 tenths and ${many(left, 'hundredth')}.`, crates(n)],
      [`${PLACES}: ${n / 100}.`, crates(n)]);
  }
  function outOf100(x, d) {
    const one = 100 / d, all = x * one;
    return example(`{${x}/${d}} = □`, x / d, [`One whole is 100 hundredths. Split 100 into ${d} equal parts: 100 ÷ ${d} = ${one}.`, wagons(10, 10)],
      [`The top number is ${x}: ${x} × ${one} = ${all}. So {${x}/${d}} is ${all} hundredths.`, crates(all)],
      [`${all} hundredths are ${many(Math.floor(all / 10), 'tenth')} and ${many(all % 10, 'hundredth')}: ${x / d}.`, crates(all)]);
  }
  function shift(n, by) {
    const move = by === 10 ? 1 : 2, see = { type: 'places', first: 10, last: 1 / by, rows: [n, n / by], shift: move }, [tens, ones] = [Math.floor(n / 10), n % 10];
    return example(`${n} ÷ ${by} = □`, n / by,
      [`Dividing by ${by} moves every digit ${move === 1 ? 'one place' : 'two places'} to the right.`, { type: 'places', first: 10, last: 1 / by, rows: [n] }],
      [`The ${tens} tens become ${tens} ${COLUMNS[10 / by]}s.`, see],
      [`The ${ones} ones become ${ones} ${COLUMNS[1 / by]}s. The answer is ${n / by}.`, see]);
  }

  /* For each topic the kinds of question it asks, each with a second example, for when the first is the very question that was missed.
     The first of all is the general one, which the map shows. Any form of a fact can turn up in any times or division topic. */
  const THREES = { times: [eight(7), eight(6)], missing: [missing(4, 28), missing(8, 64)], divide: [divide(32, 8), divide(15, 3)], divisor: [divisor(24, 8), divisor(20, 5)] }; // 3, 4 and 8
  const SEVENS = { times: [nine(7), nine(8)], missing: [missing(7, 56), missing(6, 42)], divide: [divide(56, 7), divide(48, 6)], divisor: [divisor(24, 6), divisor(27, 9)] };
  const LESSONS = {
    t348: THREES, d348: { divide: THREES.divide, ...THREES }, t679: SEVENS, d12: { divide: SEVENS.divide, ...SEVENS },
    t1112: { ...SEVENS, times: [twelve(6), twelve(4)], missing: [missing(12, 84), missing(11, 88)] },
    bonds100: { two100: [twoHops(37, 100), twoHops(58, 100)], one100: [oneHop(40, 100), oneHop(70, 100)], two1000: [twoHops(650, 1000), twoHops(450, 1000)], one1000: [oneHop(400, 1000), oneHop(700, 1000)] },
    three: { '+10': [column(543, '+', 30), column(264, '+', 20)], '−10': [column(468, '−', 40)], '+10over': [overHundred(362, 70)], '−10over': [underHundred(334, 60)],
      '+1': [column(342, '+', 5)], '−1': [column(268, '−', 5)], '+1over': [overTen(437, '+', 8)], '−1over': [overTen(432, '−', 7)],
      '+100': [column(425, '+', 300)], '−100': [column(738, '−', 200)] },
    time: { fives: [clockAt(4, 35), clockAt(7, 20)], hour: [clockAt(9, 0), clockAt(5, 0)], single: [clockAt(2, 38), clockAt(8, 17)] },
    frac3: { some: [someParts(3, 4, 20), someParts(2, 5, 30)], one: [onePart(5, 30), onePart(8, 24)], add: [addParts(2, 3, 7), addParts(4, 2, 9)] },
    round: { to10: [round(347, 10), round(283, 10)], to100: [round(4680, 100), round(2830, 100)], to1000: [round(3700, 1000), round(6200, 1000)] },
    below0: { down: [down(3, 8), down(2, 6)], up: [upFrom(6, 9), upFrom(4, 6)], arrow: [arrow(4), arrow(7)] },
    tenths: { hundredths: [hundredth(37), hundredth(62)], few: [hundredth(4), hundredth(8)], tenths: [tenth(6), tenth(3)], other: [outOf100(3, 4), outOf100(1, 4)], by10: [shift(45, 10), shift(63, 10)], by100: [shift(45, 100), shift(63, 100)] },
  };
  // Which of them a question is
  const factKind = ({ text }) => (/^\d+ × \d/.test(text) ? 'times' : /× □|□ ×/.test(text) ? 'missing' : text.includes('÷ □') ? 'divisor' : 'divide');
  const KIND = {
    t348: factKind, d348: factKind, t679: factKind, t1112: factKind, d12: factKind,
    bonds100({ text }) { const [a, whole] = numbers(text); return (a % (whole / 10) ? 'two' : 'one') + whole; },
    three({ text }) {
      const [a, b] = numbers(text), part = partOf(b), sign = text.includes('+') ? '+' : '−', have = Math.floor(a / part) % 10, to = sign === '+' ? have + b / part : have - b / part;
      return sign + part + (part < 100 && (to < 0 || to > 9) ? 'over' : '');
    },
    time: ({ visual: { m } }) => (!m ? 'hour' : m % 5 ? 'single' : 'fives'),
    frac3: ({ text }) => (text.includes('+') ? 'add' : text.startsWith('{1/') ? 'one' : 'some'),
    round: ({ text }) => 'to' + numbers(text)[1],
    below0: ({ text, visual }) => (visual ? 'arrow' : text.startsWith('−') ? 'up' : 'down'),
    tenths({ text }) { const [n, d] = numbers(text); return text.includes('÷') ? 'by' + d : d === 10 ? 'tenths' : d !== 100 ? 'other' : n < 10 ? 'few' : 'hundredths'; },
  };
  const same = (a, b) => [a, b].map((x) => [...numbers(x.text), x.answer].sort().join()).reduce((x, y) => x === y);
  const examples = (n) => [...new Set(Object.values(LESSONS[STATIONS[n].id] || {}).flat())];
  // missed: the question that was just got wrong. The example is then of the same kind, with other numbers.
  function lesson(n, missed) {
    const { id } = STATIONS[n];
    if (!LESSONS[id]) return null;
    const list = missed && missed.station === n && LESSONS[id][KIND[id](missed)];
    return list ? list.find((L) => !same(L, missed)) || list[0] : examples(n)[0];
  }

  /* ---------- Pictures ---------- */
  const INK = '#17244F', PALE = '#A5AFC4', YELLOW = '#F4C430', LINE = 'var(--line)';
  const words = (x, y, size, what, fill = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${fill}">${what}</text>`;
  const wheel = (x, y, r, fill = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;

  const DRAW = {
    // One wagon to a row, so that rows and columns can be counted. Short wagons stand in two or three sidings.
    yard({ wagons: n, each, first, next, tally }) {
      const rows = each < 7 && n > 6 ? (n === 8 ? 4 : 5) : n, wide = each * 15 + (tally ? 42 : 18);
      let s = '';
      for (let i = 0; i < n; i++) {
        const x = 3 + Math.floor(i / rows) * wide, y = 2 + (i % rows) * 21, on = i * each < first + next, ink = on ? INK : PALE;
        for (let j = 0; j < each; j++) {
          const k = i * each + j;
          s += `<rect x="${x + 1 + j * 15}" y="${y}" width="13" height="13" rx="2" fill="${k < first ? LINE : k < first + next ? YELLOW : 'none'}" stroke="${k < first + next ? INK : PALE}" stroke-width="1.3"/>`;
        }
        s += `<path d="M${x - 1} ${y + 14.7}h${each * 15 + 1}" stroke="${ink}" stroke-width="2.4"/>${wheel(x + 5, y + 17, 2.4, ink)}${wheel(x + each * 15 - 6, y + 17, 2.4, ink)}`;
        if (tally && on) s += words(x + each * 15 + 17, y + 13, 15, (i + 1) * each);
      }
      const w = Math.ceil(n / rows) * wide - 12, h = rows * 21 + 1, full = Math.floor((first + next) / each), left = (first + next) % each, empty = n - full;
      const label = left ? `${first + next} crates out of ${n * each}${full ? `: ${many(full, 'full wagon')} and ${left} more` : ''}` : `${many(full, 'wagon')} with ${many(each, 'crate')} on each${empty ? `, and ${many(empty, 'empty wagon')}` : ''}`;
      return [w, h, s, label, Math.min(2.4, 240 / h)];
    },
    // A wagon with equal parts. each: how many are in one part. whole: how many there are altogether.
    parts({ parts, first, next, each, whole }) {
      const top = whole ? 34 : 4, w = 464 / parts;
      let s = whole ? `<path d="M10 28V17H196M284 17H470V28" fill="none" stroke="${INK}" stroke-width="3"/>${words(240, 27, 30, whole)}` : '';
      for (let i = 0; i < parts; i++) {
        s += `<rect x="${8 + i * w}" y="${top}" width="${w}" height="66" fill="${i < first ? LINE : i < first + next ? YELLOW : '#fff'}" stroke="${INK}" stroke-width="4"/>`;
        if (each) s += words(8 + (i + 0.5) * w, top + 45, 32, each, i < first ? '#fff' : INK);
      }
      s += `<path d="M2 ${top + 70}H478" stroke="${INK}" stroke-width="7"/>` + [58, 100, 380, 422].map((x) => wheel(x, top + 80, 11)).join('');
      const some = next ? `${first} and then ${next} of them filled` : `${first} of them filled`;
      return [480, top + 92, s, `A wagon with ${parts} equal parts${each ? ` of ${each}` : ''}, ${some}`];
    },
    // Hops along the track. With a step it is to scale, without one it is an empty number line.
    hops({ stops, from, to, step }) {
      const order = stops.slice().sort((a, b) => a - b), y = 84;
      const share = order.length > 2 ? Math.max(0.3, Math.min(0.7, (order[1] - order[0]) / (order[2] - order[0]))) : 0.4;
      const x = (v) => (step ? 34 + ((v - from) / (to - from)) * 532 : 60 + 480 * [0, share, 1][order.indexOf(v)]);
      let s = '';
      if (step) for (let v = from; v <= to; v += step) s += `<path d="M${x(v)} ${y - 9}V${y + 9}" stroke="${INK}" stroke-width="4"/>`;
      s += `<path d="M14 ${y}H586" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
      const named = step && from === 0 && !stops.includes(0) ? [0, ...stops] : stops; // the end of the line helps to count
      for (const v of named) s += `<path d="M${x(v)} ${y - 14}V${y + 14}" stroke="${INK}" stroke-width="5"/>${words(x(v), y + 42, 27, fmt(v))}`;
      for (let i = 1; i < stops.length; i++) {
        const [a, b] = [stops[i - 1], stops[i]], [p, q] = [x(a), x(b)], up = Math.min(44, 20 + Math.abs(q - p) * 0.15), way = q > p ? 1 : -1;
        s += `<path d="M${p} ${y - 10}Q${(p + q) / 2} ${y - 10 - 2 * up} ${q - 4 * way} ${y - 16}" fill="none" stroke="${LINE}" stroke-width="5"/><path d="M${q} ${y - 9}l${-15 * way} -4l${10 * way} -13z" fill="${LINE}"/>`;
        s += words((p + q) / 2, y - 18 - up, 27, (b > a ? '+' : '−') + fmt(Math.abs(b - a)), LINE);
      }
      return [600, y + 50, s, `A number line with ${stops.length > 2 ? 'hops' : 'a hop'} from ${stops.map(fmt).join(' to ')}`];
    },
    // Which end is it nearer to? The way to that end is yellow.
    near({ low, high, at, to, half }) {
      const x = (v) => 50 + ((v - low) / (high - low)) * 500, y = 84, middle = (low + high) / 2;
      let s = to === undefined ? '' : `<path d="M${x(at)} ${y - 9}H${x(to)}" stroke="${YELLOW}" stroke-width="16"/>`;
      s += `<path d="M14 ${y}H586" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
      for (let i = 0; i <= 10; i++) { const big = i % 5 === 0; s += `<path d="M${50 + i * 50} ${y - (big ? 16 : 9)}V${y + (big ? 16 : 9)}" stroke="${INK}" stroke-width="${big ? 5 : 4}"/>`; }
      s += [low, high].map((v) => (v === to ? `<rect x="${x(v) - 48}" y="${y + 19}" width="96" height="35" rx="9" fill="${LINE}"/>` : '') + words(x(v), y + 46, 27, fmt(v), v === to ? '#fff' : INK)).join('');
      if (half) s += words(x(middle), y + 46, 27, fmt(middle));
      s += words(Math.max(44, Math.min(556, x(at))), 25, 27, fmt(at), LINE) + `<path d="M${x(at)} ${y - 8}l-13-22h9V34h8v20h9z" fill="${LINE}"/>`;
      return [600, y + 56, s, `A number line from ${fmt(low)} to ${fmt(high)} with an arrow at ${fmt(at)}`];
    },
    // Digits in their columns, the number before and the one after. The digits that change are yellow.
    // shift: how many columns the digits move to the right. mark, only: the one column to look at.
    places({ first, last, rows, shift, mark, only }) {
      const cols = [100, 10, 1, 0.1, 0.01].filter((p) => p <= first && p >= last), W = 92, H = 48;
      const digit = (v, p) => { const c = Math.round(v * 100), at = Math.round(p * 100); return (p > 1 && c < at) || (p < 1 && c % (at * 10) === 0) ? '' : Math.floor(c / at) % 10; };
      let s = cols.map((p, i) => words(6 + (i + 0.5) * W, 17, 17, COLUMNS[p] + 's')).join('');
      rows.forEach((v, r) => {
        const y = 26 + r * (H + 26);
        cols.forEach((p, i) => {
          const d = r && only && p !== only ? '' : digit(v, p), x = 6 + i * W, hot = r ? d !== '' && (shift ? true : d !== digit(rows[0], p)) : p === mark;
          s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${hot ? YELLOW : '#fff'}" stroke="${INK}" stroke-width="3.5"/>${words(x + W / 2, y + 36, 34, d)}`;
          if (!r && rows.length > 1 && digit(v, p) !== '') { // where this digit goes
            const to = x + W / 2 + (shift || 0) * W, on = only ? p === only : shift || digit(v, p) !== digit(rows[1], p);
            if (on) s += `<path d="M${x + W / 2} ${y + H + 3}L${to} ${y + H + 15}" stroke="${LINE}" stroke-width="5"/><path d="M${to} ${y + H + 24}l-9-11h18z" fill="${LINE}"/>`;
          }
        });
        if (last < 1 && (r || rows.length === 1)) s += `<circle cx="${6 + (cols.indexOf(1) + 1) * W}" cy="${y + H - 9}" r="6" fill="${INK}"/>`;
      });
      const bottom = 26 + rows.length * (H + 26) - 26;
      s += `<path d="M1 ${bottom + 4}H${11 + cols.length * W}" stroke="${INK}" stroke-width="6"/>` + cols.map((_, i) => wheel(6 + (i + 0.5) * W, bottom + 12, 9)).join('');
      return [12 + cols.length * W, bottom + 22, s, `${rows.map(fmt).join(' turns into ')}, with its digits in columns: ${cols.map((p) => COLUMNS[p] + 's').join(', ')}`];
    },
  };

  const api = { explain, lesson, examples, DRAW };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Explain = api;
})(typeof window !== 'undefined' ? window : globalThis);
