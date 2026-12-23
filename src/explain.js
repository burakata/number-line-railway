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

  /* ---------- Show me: one worked example for each topic, in three short steps ---------- */
  // count: false keeps the clock the same size
  const clock = (count) => ({ type: 'clock', h: 4, m: 35, count });
  const quarters = (first) => ({ type: 'parts', parts: 4, first, next: 0, each: 5, whole: 20 });
  const LESSONS = {
    t348: { text: '8 × 7 = □', answer: 56, steps: [
      { say: '8 × 7 is 8 wagons with 7 crates on each.', see: wagons(7, 8) },
      { say: 'Start with half of the wagons: 4 × 7 = 28.', see: wagons(7, 4, 0, 4) },
      { say: 'Now double it. Double 28 is 56.', see: wagons(7, 4, 4) }] },
    d348: { text: '32 ÷ 8 = □', answer: 4, steps: [
      { say: '32 ÷ 8 asks: how many 8s make 32? Load 8 crates on a wagon.', see: wagons(8, 1, 0, 3, true) },
      { say: 'Keep going until you reach 32. Count in 8s: 8, 16, 24, 32.', see: wagons(8, 4, 0, 0, true) },
      { say: 'That is 4 wagons. 4 × 8 = 32, so 32 ÷ 8 = 4.', see: wagons(8, 4, 0, 0, true) }] },
    bonds100: { text: '37 + □ = 100', answer: 63, steps: [
      { say: 'Hop from 37 up to the next ten. 37 + 3 = 40.', see: hops(37, 40) },
      { say: 'Then hop up to 100 in tens. 40 + 60 = 100.', see: hops(37, 40, 100) },
      { say: 'Put the two hops together. 3 + 60 = 63.', see: hops(37, 40, 100) }] },
    three: { text: '543 + 30 = □', answer: 573, steps: [
      { say: '30 is 3 tens, so look at the tens. 543 has 4 tens.', see: { type: 'places', first: 100, last: 1, rows: [543], mark: 10 } },
      { say: 'Add the tens: 40 + 30 = 70.', see: { type: 'places', first: 100, last: 1, rows: [543, 573], only: 10 } },
      { say: 'The hundreds and the ones stay the same: 573.', see: { type: 'places', first: 100, last: 1, rows: [543, 573] } }] },
    time: { text: 'The time is □', answer: '4:35', steps: [
      { say: 'The short hand shows the hour. It is past 4, not yet 5. So the hour is 4.', see: clock(false) },
      { say: 'The long hand shows the minutes. Count in 5s: 5, 10, 15, 20, 25, 30, 35.', see: clock(true) },
      { say: 'Write the hour, then the minutes: 4:35.', see: clock(true) }] },
    frac3: { text: '{3/4} of 20 = □', answer: 15, steps: [
      { say: 'The bottom number is 4. Split 20 into 4 equal parts: 20 ÷ 4 = 5.', see: quarters(0) },
      { say: 'One part is {1/4}. So {1/4} of 20 is 5.', see: quarters(1) },
      { say: 'The top number is 3. Take 3 parts: 3 × 5 = 15.', see: quarters(3) }] },
    t679: { text: '9 × 7 = □', answer: 63, steps: [
      { say: 'Start with a fact that is easy to remember: 10 × 7 = 70.', see: wagons(7, 10) },
      { say: '9 × 7 is one wagon less. Take one 7 away.', see: wagons(7, 9, 0, 1) },
      { say: '70 − 7 = 63.', see: wagons(7, 9, 0, 1) }] },
    t1112: { text: '12 × 6 = □', answer: 72, steps: [
      { say: '12 is 10 and 2. Start with 10 × 6 = 60.', see: wagons(6, 10, 0, 2) },
      { say: 'Now the other two wagons: 2 × 6 = 12.', see: wagons(6, 10, 2) },
      { say: 'Put them together: 60 + 12 = 72.', see: wagons(6, 10, 2) }] },
    d12: { text: '56 ÷ 7 = □', answer: 8, steps: [
      { say: '56 ÷ 7 asks: how many 7s make 56? Start with 5 × 7 = 35.', see: wagons(7, 5, 0, 3) },
      { say: 'Keep adding 7 until you reach 56: 42, 49, 56.', see: wagons(7, 5, 3) },
      { say: '5 wagons and 3 more is 8 wagons. So 56 ÷ 7 = 8.', see: wagons(7, 5, 3) }] },
    round: { text: '347 to the nearest 10 is □', answer: 350, steps: [
      { say: '347 is between 340 and 350.', see: { type: 'near', low: 340, high: 350, at: 347 } },
      { say: 'Halfway is 345. 347 is past halfway.', see: { type: 'near', low: 340, high: 350, at: 347, half: true } },
      { say: 'So it is nearer to 350. A number exactly halfway rounds up too.', see: { type: 'near', low: 340, high: 350, at: 347, to: 350, half: true } }] },
    below0: { text: '3 − 8 = □', answer: -5, steps: [
      { say: 'Start at 3 and go down to 0. That takes away 3 of the 8.', see: track(-6, 4, 1, 3, 0) },
      { say: 'There are 5 more to take away, because 3 + 5 = 8.', see: track(-6, 4, 1, 3, 0, -5) },
      { say: '5 below 0 is −5. Remember the minus sign.', see: track(-6, 4, 1, 3, 0, -5) }] },
    tenths: { text: '{37/100} = □', answer: 0.37, steps: [
      { say: 'Here are 100 crates. One crate is one hundredth. A wagon of 10 is one tenth.', see: wagons(10, 10) },
      { say: '37 crates fill 3 wagons, with 7 more: 3 tenths and 7 hundredths.', see: crates(37) },
      { say: 'Tenths go straight after the point, then hundredths: 0.37.', see: crates(37) }] },
  };
  const lesson = (n) => LESSONS[STATIONS[n].id] || null;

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

  const api = { explain, lesson, LESSONS, DRAW };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Explain = api;
})(typeof window !== 'undefined' ? window : globalThis);
