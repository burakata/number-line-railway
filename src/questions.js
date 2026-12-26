/* Question engine: 6 year groups x 6 stations x 3 stages, following the
   National Curriculum in England for Years 1 to 6.
   In question text, □ is where the answer goes and {a/b} is a fraction.
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';

  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, list) => list[Math.floor(r() * list.length)];
  const round = (n) => +n.toFixed(4);

  function shuffle(r, list) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function fmt(n) {
    if (typeof n !== 'number') return String(n);
    const [whole, dec] = String(round(Math.abs(n))).split('.');
    const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (n < 0 ? '−' : '') + grouped + (dec ? '.' + dec : '');
  }

  // Tagged template: numbers are formatted, the text is left alone.
  const t = (s, ...v) => s.reduce((out, part, i) => out + part + (i < v.length ? fmt(v[i]) : ''), '');
  // tip: the way to work out this very question. It may be shown before the answer, so it never gives the answer away.
  const q = (text, answer, tip, extra) => ({ text, answer: typeof answer === 'number' ? round(answer) : answer, tip, ...extra });

  /* ---------- Ways to work it out ---------- */
  const count = (n, one) => t`${n} ${one}${n === 1 ? '' : 's'}`;
  const nextUp = (n, step) => Math.floor(n / step) * step + step;
  function timesTip(a, b) { // from the easiest fact close by
    const has = (n) => a === n || b === n, o = (n) => (a === n ? b : a), ten = (n) => t`10 × ${o(n)} is ${10 * o(n)}.`;
    if (has(10)) return t`That is ${count(o(10), 'ten')}.`;
    if (has(2)) return t`Double ${o(2)}.`;
    if (has(5)) return t`${ten(5)} Halve it.`;
    if (has(11)) return t`${ten(11)} Add one more ${o(11)}.`;
    if (has(9)) return t`${ten(9)} Take one ${o(9)} away.`;
    if (has(4)) return t`Double ${o(4)}, then double again.`;
    if (has(3)) return t`Double ${o(3)}, then add one more ${o(3)}.`;
    if (has(12)) return t`${ten(12)} Add 2 × ${o(12)}.`;
    if (has(8)) return t`4 × ${o(8)} is ${4 * o(8)}. Double it.`;
    if (has(6)) return t`5 × ${o(6)} is ${5 * o(6)}. Add one more ${o(6)}.`;
    return t`5 × ${b} is ${5 * b}. Add 2 × ${b}.`; // 7 × 7
  }
  function groupsTip(n, d) { // how many ds make n
    const many = n / d;
    if (many <= 5) return t`Count in ${d}s until you reach ${n}.`;
    if (many === 10) return t`5 × ${d} is ${5 * d}. Now double both.`;
    const near = many > 10 ? 10 : 5;
    return t`${near} × ${d} is ${near * d}. Keep adding ${d} until you reach ${n}.`;
  }
  const divideTip = (n, d) => (d === 2 ? t`Halve ${n}.` : d === 4 ? t`Halve ${n}, then halve again.` : d === 10 ? t`How many tens are in ${n}?` : groupsTip(n, d));
  function addOnesTip(a, b) {
    const ones = a % 10;
    if (ones + b < 10) return t`Add the ones: ${ones} + ${b}. The tens stay the same.`;
    return ones + b === 10 ? t`${ones} + ${b} makes 10, so you land on the next ten.` : t`Go up to ${nextUp(a, 10)} first. That uses ${10 - ones} of the ${b}.`;
  }
  function takeOnesTip(a, b) {
    const ones = a % 10;
    if (ones >= b) return t`Take the ones away: ${ones} − ${b}. The tens stay the same.`;
    return ones ? t`Go back to ${a - ones} first. That uses ${ones} of the ${b}.` : t`Open up one ten and take ${b} from it: 10 − ${b}.`;
  }
  const RATE_TIPS = {
    5: 'Find 10% first, then halve it.', 10: '10% is one tenth. Divide by 10.', 15: 'Find 10%, then 5%. Add them.', 20: 'Find 10% first, then double it.',
    25: '25% is a quarter. Halve it, then halve again.', 30: 'Find 10% first, then take 3 of them.', 35: 'Find 10% and take 3 of them. Then add 5%.', 45: 'Find 50%, then take 5% away.',
    50: '50% is a half.', 60: 'Find 50%, then 10%. Add them.', 75: 'Find a quarter first, then take 3 of them.', 90: 'Find 10% and take it away from the whole amount.',
  };
  const moves = (m, way) => t`Every digit moves ${count(String(m).length - 1, 'place')} to the ${way}.`;

  const times = (r, tables, lo = 2) => {
    const a = pick(r, tables), b = int(r, lo, 12);
    return r() < 0.5 ? q(t`${a} × ${b} = □`, a * b, timesTip(a, b)) : q(t`${b} × ${a} = □`, a * b, timesTip(a, b));
  };
  const HARD = [3, 4, 5, 6, 7, 8, 9, 11, 12]; // how many times, at the last stage of a table topic: 2 and 10 times are asked at the first two
  const missing = (r, tables) => {
    const a = pick(r, tables), b = pick(r, HARD);
    return r() < 0.5 ? q(t`□ × ${a} = ${a * b}`, b, groupsTip(a * b, a)) : q(t`${a} × □ = ${a * b}`, b, groupsTip(a * b, a));
  };
  const divide = (r, tables, hard) => {
    const a = pick(r, tables), b = hard ? pick(r, HARD) : int(r, 2, 12);
    return q(t`${a * b} ÷ ${a} = □`, b, divideTip(a * b, a));
  };
  // For the hardest questions of a topic: 30 ÷ 10 or 57 − 20 would be as easy as the ones before.
  const notTens = (n) => (n % 10 ? n : n - 3);
  const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  };
  const primeQ = (r, lo, hi) => {
    const wantPrime = r() < 0.5;
    let n;
    do n = int(r, lo, hi); while (isPrime(n) !== wantPrime);
    let why = t`${n} is a prime number`;
    if (!wantPrime) {
      let d = 2;
      while (n % d) d++;
      why = t`${n} is not prime: ${d} × ${n / d} = ${n}`;
    }
    return q(t`Is ${n} a prime number?`, wantPrime ? 'Yes' : 'No', t`Look for a number that divides ${n}, other than 1 and ${n}.`, { choices: ['Yes', 'No'], full: why });
  };
  const clockText = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  // The child writes the time. The wrong ones are only for games with four answers to pick from.
  const clockQ = (r, minutes) => {
    const h = int(r, 1, 12), m = pick(r, minutes);
    const wrap = (x) => ((x - 1 + 12) % 12) + 1;
    const answer = clockText(h, m);
    const wrong = [
      clockText(wrap(h + 1), m), clockText(wrap(h - 1), m),
      clockText(wrap(Math.round(m / 5) || 12), (h % 12) * 5), // hands mixed up
      clockText(h, (m + 10) % 60), clockText(h, (m + 30) % 60), clockText(h, (m + 55) % 60),
    ].filter((x, i, all) => x !== answer && all.indexOf(x) === i);
    const at = Math.floor(m / 5), marks = m % 5 ? 'the small marks' : '';
    const tip = !m ? 'The long hand is at the top, so it is an exact hour. Read the short hand.'
      : `Long hand: ${at ? `count in 5s to the ${at}${marks && ', then ' + marks}` : 'count ' + marks}. Short hand: the number it has gone past.`;
    return q('The time is □', answer, tip, { time: true, wrong: shuffle(r, wrong).slice(0, 3), visual: { type: 'clock', h, m }, full: `The clock shows ${answer}` });
  };
  const percentOf = (r, rates) => {
    const p = pick(r, rates);
    let step = 1;
    while ((p * step) % 100) step++;
    const n = step * int(r, 2, Math.max(4, Math.floor(200 / step)));
    return q(t`${p}% of ${n} = □`, (p * n) / 100, RATE_TIPS[p]);
  };

  // pace: seconds that count as a quick answer. gen(r, stage), stage 0 to 2. tip: about the whole topic, for the results
  // and the grown-ups' page. Each question brings its own. keys: what the keypad needs besides the digits.
  const YEARS = [
    { year: 1, stations: [
      { id: 'count', name: 'Count the dots', pace: 4, tip: 'A full row is 5. Start from there and count on.',
        gen(r, s) {
          const n = int(r, [1, 4, 9][s], [5, 10, 20][s]);
          return q('□ dots', n, n <= 5 ? 'Point to each dot and count it once.' : 'A full row is 5. Start from there and count on.', { visual: { type: 'dots', n }, full: n === 1 ? 'There is 1 dot' : `There are ${n} dots` });
        } },
      { id: 'bonds10', name: 'Number bonds to 10', pace: 4, tip: 'Hold up 10 fingers. Fold some down and count the rest.',
        gen(r, s) {
          const a = int(r, 1, 9);
          return q([t`${a} + □ = 10`, t`□ + ${a} = 10`, t`10 − □ = ${a}`][s], 10 - a, s === 2 ? `Hold up 10 fingers. Fold them down until ${a} ${a === 1 ? 'is' : 'are'} left.` : `Hold up ${count(a, 'finger')}. How many are still down?`);
        } },
      { id: 'add10', name: 'Add up to 10', pace: 4, tip: 'Start with the bigger number and count on.',
        gen(r, s) {
          const c = int(r, 2, s ? 10 : 5), a = int(r, 1, c - 1), b = c - a;
          return s === 2 ? q(t`${a} + □ = ${c}`, b, `Start at ${a}. Count the hops up to ${c}.`) : q(t`${a} + ${b} = □`, c, `Start at ${Math.max(a, b)} and count on ${Math.min(a, b)}.`);
        } },
      { id: 'sub10', name: 'Take away from 10', pace: 4, tip: 'Picture a number line and hop back.',
        gen(r, s) {
          const c = int(r, 2, s ? 10 : 5), a = int(r, 1, c - 1);
          return s === 2 ? q(t`□ − ${a} = ${c - a}`, c, `Put back the ${a} that went away. Start at ${c - a} and count on.`) : q(t`${c} − ${a} = □`, c - a, `Start at ${c} and hop back ${a}.`);
        } },
      { id: 'line20', name: 'Number line to 20', pace: 5, tip: 'Start from a number you know and count along.',
        gen(r, s) {
          const max = s ? 20 : 10, at = int(r, 1, max - 1);
          if (s === 2) {
            const more = r() < 0.5;
            return more ? q(t`One more than ${at} is □`, at + 1, 'Say the number that comes next when you count.') : q(t`One less than ${at} is □`, at - 1, 'Say the number that comes just before it when you count.');
          }
          return q('The arrow points to □', at, 'Find the number nearest to the arrow, then count the marks.', { visual: { type: 'line', min: 0, max, step: 1, label: s ? 10 : 5, at } });
        } },
      { id: 'to20', name: 'Add and take to 20', pace: 5, tip: 'Go to 10 first, then do the rest.',
        gen(r, s) {
          if (s === 0) { const a = int(r, 1, 9); return q(t`10 + ${a} = □`, 10 + a, `That is one ten and ${count(a, 'one')}.`); }
          const a = int(r, 3, 9), b = int(r, 11 - a, 9), big = Math.max(a, b), over = a + b - 10;
          return s === 1 ? q(t`${a} + ${b} = □`, a + b, `${big} + ${10 - big} makes 10. Then add ${over} more.`) : q(t`${a + b} − ${a} = □`, b, `Take away ${over} to get to 10. Then take away ${a - over} more.`);
        } },
    ] },
    { year: 2, stations: [
      { id: 'bonds20', name: 'Number bonds to 20', pace: 4, tip: 'Use what you know about making 10.',
        gen(r, s) {
          if (s === 2) { const a = int(r, 1, 9); return q(t`${10 * a} + □ = 100`, 100 - 10 * a, `Think in tens: ${count(a, 'ten')} and how many more make 10 tens?`); }
          const a = int(r, 1, 19);
          if (s) return q(t`20 − ${a} = □`, 20 - a, a < 10 ? `20 is two tens. Take ${a} from one of them.` : a === 10 ? '20 is two tens. Take one of them away.' : `Take away 10, then ${a - 10} more.`);
          return q(t`${a} + □ = 20`, 20 - a, a < 10 ? `${a} + ${10 - a} makes 10. Then add another 10.` : a === 10 ? 'How many tens make 20?' : `Look at the ones: ${a - 10} and how many more make 10?`);
        } },
      { id: 't2510', name: '2, 5 and 10 times tables', pace: 4, tip: '5 times a number is half of 10 times it.',
        gen(r, s) { return s === 2 ? divide(r, [2, 5, 10]) : times(r, s ? [2, 5, 10] : [2, 10]); } },
      { id: 'add100', name: 'Add up to 100', pace: 6, tip: 'Add the tens, add the ones, then put them together.',
        gen(r, s) {
          const a = int(r, 21, 58);
          if (s === 0) { const b = int(r, 2, 9); return q(t`${a} + ${b} = □`, a + b, addOnesTip(a, b)); }
          const b = s === 1 ? 10 * int(r, 1, 4) : notTens(int(r, 11, 41)), tens = Math.floor(b / 10) * 10;
          return q(t`${a} + ${b} = □`, a + b, b % 10 ? `Add the tens: ${a - (a % 10)} + ${tens}. Add the ones: ${a % 10} + ${b % 10}. Put them together.` : `Count on ${count(b / 10, 'ten')}. The ones stay the same.`);
        } },
      { id: 'sub100', name: 'Take away to 100', pace: 7, tip: 'Take away the tens first, then the ones.',
        gen(r, s) {
          const a = int(r, 45, 99), b = [int(r, 2, 9), 10 * int(r, 1, 4), notTens(int(r, 11, 39))][s];
          return q(t`${a} − ${b} = □`, a - b, s === 0 ? takeOnesTip(a, b) : b % 10 ? `Take away ${b - (b % 10)} first, then ${b % 10}.` : `Count back ${count(b / 10, 'ten')}. The ones stay the same.`);
        } },
      { id: 'coins', name: 'Count the coins', pace: 7, tip: 'Start with the biggest coin and count on.',
        gen(r, s) {
          const coins = Array.from({ length: s + 2 }, () => pick(r, s ? [1, 2, 5, 10, 20, 50] : [1, 2, 5, 10, 20]));
          coins.sort((a, b) => b - a);
          const sum = coins.reduce((a, b) => a + b, 0);
          return q('□p altogether', sum, `Start with the ${coins[0]}p and count on.`, { visual: { type: 'coins', coins }, full: `${coins.map((c) => c + 'p').join(' + ')} = ${sum}p` });
        } },
      { id: 'halves', name: 'Halves and quarters', pace: 6, tip: 'Split it into equal parts first. Then take the parts you need.',
        gen(r, s) {
          const a = int(r, 1, s === 2 ? 6 : 10);
          if (s === 0) return q(t`{1/2} of ${2 * a} = □`, a, `Split ${2 * a} into 2 equal parts.`);
          if (s === 1) return q(t`{1/4} of ${4 * a} = □`, a, `Halve ${4 * a}, then halve again.`);
          return r() < 0.5 ? q(t`{1/3} of ${3 * a} = □`, a, `Split ${3 * a} into 3 equal parts. Take one part.`) : q(t`{3/4} of ${4 * a} = □`, 3 * a, `Find {1/4} of ${4 * a} first. Then take 3 of them.`);
        } },
    ] },
    { year: 3, stations: [
      { id: 't348', name: '3, 4 and 8 times tables', pace: 5, tip: 'Double the 4 times table to get the 8 times table.',
        gen(r, s) { return s === 2 ? missing(r, [3, 4, 8]) : times(r, s ? [4, 8] : [3, 4]); } },
      { id: 'd348', name: 'Divide by 3, 4 and 8', pace: 5, tip: 'Turn it round: 24 ÷ 8 is the same as 8 × what = 24.',
        gen(r, s) {
          if (s < 2) return divide(r, s ? [4, 8] : [3, 4]);
          const a = pick(r, [3, 4, 8]), b = pick(r, HARD);
          return q(t`${a * b} ÷ □ = ${b}`, a, `How many ${b}s make ${a * b}? ${groupsTip(a * b, b)}`);
        } },
      { id: 'bonds100', name: 'Make 100', pace: 6, tip: 'Go up to the next ten or hundred first, then count on.',
        gen(r, s) {
          const up = (a, step, whole, word) => (a % step === 0 ? `Think in ${word}s: ${count(a / step, word)} and how many more make 10 ${word}s?`
            : a > whole - step ? t`Count on from ${a} to ${whole}.` : t`Go up to ${nextUp(a, step)} first, then count up in ${word}s.`);
          if (s === 1) { const a = 100 * int(r, 0, 9) + 50; return q(t`${a} + □ = 1,000`, 1000 - a, up(a, 100, 1000, 'hundred')); }
          const a = s ? 5 * int(r, 2, 17) + int(r, 1, 4) : 5 * int(r, 1, 19);
          return q(t`${a} + □ = 100`, 100 - a, up(a, 10, 100, 'ten'));
        } },
      { id: 'three', name: 'Three-digit numbers', pace: 7, tip: 'Work out which digit changes. The others may stay the same.',
        gen(r, s) {
          // One digit changes, then the ones go past a ten, then the tens go past a hundred.
          const unit = s ? [0, 1, 10][s] : pick(r, [1, 10, 100]), a = int(r, 510, 580), digit = Math.floor(a / unit) % 10;
          let add = r() < 0.5, room = add ? 9 - digit : digit; // how much this digit can take before the next one changes
          if (s ? room > 8 : room < 2) { add = !add; room = 9 - room; }
          const b = unit * (s ? int(r, Math.max(2, room + 1), 9) : int(r, 2, Math.min(room, unit === 100 ? 4 : 9))), tens = 10 * Math.floor((a % 100) / 10);
          const tip = unit === 1 ? (add ? addOnesTip(a, b) : takeOnesTip(a, b))
            : unit === 100 ? `Only the hundreds change: 500 ${add ? '+' : '−'} ${b}.`
            : add ? `Add the tens: ${tens} + ${b}.${s ? ' That is 100 or more, so the hundreds change too.' : ' The rest stays the same.'}`
            : s ? `Take away 100, then put ${100 - b} back.` : `Take the tens away: ${tens} − ${b}. The rest stays the same.`;
          return add ? q(t`${a} + ${b} = □`, a + b, tip) : q(t`${a} − ${b} = □`, a - b, tip);
        } },
      { id: 'time', name: 'Tell the time', pace: 9, keys: ':', tip: 'The short hand shows the hour. The long hand shows the minutes.',
        gen(r, s) {
          const fives = Array.from({ length: 12 }, (_, i) => i * 5);
          return clockQ(r, [[0, 15, 30, 45], fives, Array.from({ length: 60 }, (_, i) => i).filter((m) => m % 5)][s]);
        } },
      { id: 'frac3', name: 'Fractions', pace: 7, tip: 'The bottom number says how many equal parts there are. The top says how many you have.',
        gen(r, s) {
          if (s === 0) { const d = pick(r, [3, 5, 8, 10]), a = int(r, 2, 9); return q(t`{1/${d}} of ${d * a} = □`, a, `Split ${d * a} into ${d} equal parts. Take one part.`); }
          if (s === 1) {
            const d = int(r, 5, 12), a = int(r, 1, d - 2), b = int(r, 1, d - 1 - a);
            return q(t`{${a}/${d}} + {${b}/${d}} = {□/${d}}`, a + b, `The parts are the same size, so add the top numbers: ${a} + ${b}.`);
          }
          const d = pick(r, [3, 4, 5, 8]), n = int(r, 2, d - 1), a = int(r, 2, 8);
          return q(t`{${n}/${d}} of ${d * a} = □`, n * a, `Find {1/${d}} of ${d * a} first. Then take ${n} of them.`);
        } },
    ] },
    { year: 4, stations: [
      { id: 't679', name: '6, 7 and 9 times tables', pace: 5, tip: 'For 9 times, do 10 times and take one lot away.',
        gen(r, s) { return s === 2 ? missing(r, [6, 7, 9]) : times(r, s ? [6, 7, 9] : [6, 9]); } },
      { id: 't1112', name: '11 and 12 times tables', pace: 5, tip: '12 times is 10 times plus 2 times.',
        gen(r, s) { return s === 2 ? missing(r, [7, 8, 11, 12]) : times(r, [s ? 12 : 11]); } },
      { id: 'd12', name: 'Division facts', pace: 5, tip: 'Turn it round: 56 ÷ 7 is the same as 7 × what = 56.',
        gen(r, s) { return divide(r, [[6, 9], [6, 7, 8, 9], [7, 8, 9, 11, 12]][s], s === 2); } },
      { id: 'round', name: 'Rounding', pace: 7, tip: 'Look at the digit to the right. 5 or more rounds up.',
        gen(r, s) {
          const to = [10, 100, 1000][s];
          let n;
          do n = int(r, [12, 110, 1100][s], [989, 4900, 9900][s]); while (n % to === 0);
          return q(t`${n} to the nearest ${to} is □`, Math.floor(n / to + 0.5) * to, `Look at the ${['ones', 'tens', 'hundreds'][s]} digit: ${Math.floor(n / (to / 10)) % 10}. 5 or more rounds up.`);
        } },
      { id: 'below0', name: 'Below zero', pace: 6, keys: '−', tip: 'Count back to zero, then keep going.',
        gen(r, s) {
          if (s === 0) {
            const at = -int(r, 1, 9);
            return q('The arrow points to □', at, 'Start at 0 and count the marks to the left. Remember the minus sign.', { visual: { type: 'line', min: -10, max: 5, step: 1, label: 5, at } });
          }
          const a = int(r, 1, 8), b = a + int(r, 1, 8);
          return s === 1 ? q(t`${a} − ${b} = □`, a - b, `Go down to 0 first. That uses ${a} of the ${b}.`) : q(t`${-a} + ${b} = □`, b - a, `Go up to 0 first. That uses ${a} of the ${b}.`);
        } },
      { id: 'tenths', name: 'Tenths and hundredths', pace: 6, keys: '.', tip: 'One place after the point is tenths. Two places is hundredths.',
        gen(r, s) {
          if (s === 0) { const n = int(r, 1, 9); return q(`{${n}/10} = □ as a decimal`, n / 10, 'Tenths go in the first place after the point.', { full: `{${n}/10} = ${n / 10}` }); }
          if (s === 1) {
            const [n, d] = r() < 0.3 ? pick(r, [[1, 2], [1, 4], [3, 4]]) : [int(r, 3, 99), 100];
            return q(`{${n}/${d}} = □ as a decimal`, n / d, d !== 100 ? `Turn it into hundredths. What is {${n}/${d}} of 100?` : n < 10 ? 'Hundredths go in the second place after the point. The first place gets a 0.' : 'Hundredths fill two places after the point.', { full: `{${n}/${d}} = ${n / d}` });
          }
          const d = pick(r, [10, 100]), n = notTens(int(r, 2, 99));
          return q(t`${n} ÷ ${d} = □`, n / d, moves(d, 'right'));
        } },
    ] },
    { year: 5, stations: [
      { id: 'x10', name: 'Times 10, 100, 1,000', pace: 6, keys: '.', tip: 'The digits move left when you multiply, right when you divide.',
        gen(r, s) {
          const m = pick(r, [10, 100, 1000]);
          if (s === 0) { const n = int(r, 3, 99); return q(t`${n} × ${m} = □`, n * m, moves(m, 'left')); }
          const n = int(r, 11, 99) / 10;
          if (s === 1) return q(t`${n} × ${m} = □`, n * m, moves(m, 'left'));
          const d = pick(r, [10, 100]), k = notTens(int(r, 12, 450));
          return q(t`${k} ÷ ${d} = □`, k / d, moves(d, 'right'));
        } },
      { id: 'squares', name: 'Squares and cubes', pace: 5, tip: '6² means 6 × 6. 2³ means 2 × 2 × 2.',
        gen(r, s) {
          const n = int(r, 2, 12);
          if (s === 0) return q(t`${n}² = □`, n * n, `${n}² means ${n} × ${n}.`);
          if (s === 1) return q(t`□² = ${n * n}`, n, `Which number times itself makes ${n * n}?`);
          const c = pick(r, [2, 3, 4, 5, 10]);
          return q(t`${c}³ = □`, c ** 3, `${c}³ means ${c} × ${c} × ${c}.`);
        } },
      { id: 'primes', name: 'Primes and factors', pace: 6, tip: 'A factor divides a number with nothing left over. A prime has only two: 1 and itself.',
        gen(r, s) {
          if (s < 2) return primeQ(r, s ? 20 : 2, s ? 60 : 20);
          const n = pick(r, [18, 24, 28, 30, 36, 40, 42, 45, 48, 54, 56, 60, 63, 72]);
          const all = Array.from({ length: 11 }, (_, i) => i + 2);
          const good = pick(r, all.filter((x) => n % x === 0));
          const bad = shuffle(r, all.filter((x) => n % x)).slice(0, 3);
          return q(t`Which is a factor of ${n}?`, String(good), `A factor divides ${n} with nothing left over. Try them one by one.`, { choices: shuffle(r, [good, ...bad]).map(String), full: t`${good} × ${n / good} = ${n}` });
        } },
      { id: 'mult', name: 'Bigger multiplying', pace: 9, tip: 'Split it up: 34 × 6 is 30 × 6 plus 4 × 6.',
        gen(r, s) {
          if (s === 0) { const a = int(r, 2, 9), b = int(r, 2, 9); return q(t`${10 * a} × ${10 * b} = □`, 100 * a * b, `Work out ${a} × ${b}, then put two zeros on the end.`); }
          const a = s === 1 ? int(r, 12, 35) : notTens(int(r, 26, 89)), b = s === 1 ? int(r, 2, 5) : int(r, 3, 9), ones = a % 10;
          return q(t`${a} × ${b} = □`, a * b, ones ? `Split it up: ${a - ones} × ${b} plus ${ones} × ${b}.` : `Work out ${a / 10} × ${b}, then put a zero on the end.`);
        } },
      { id: 'pct5', name: 'Percentages', pace: 6, tip: 'Per cent means out of 100. 10% is one tenth.',
        gen(r, s) {
          if (s === 0) { const [n, d] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]]); return q(`{${n}/${d}} = □%`, (100 * n) / d, `Per cent means out of 100. What is {${n}/${d}} of 100?`); }
          if (s === 1) { const n = int(r, 2, 99); return q(t`${n / 100} = □%`, n, t`Per cent means out of 100. How many hundredths are in ${n / 100}?`); }
          return percentOf(r, [10, 25, 50]);
        } },
      { id: 'dec5', name: 'Adding decimals', pace: 7, keys: '.', tip: 'Think in tenths: 0.7 + 0.6 is 7 tenths and 6 tenths.',
        gen(r, s) {
          if (s === 0) { const a = int(r, 1, 9); return q(t`${a / 10} + □ = 1`, (10 - a) / 10, `Think in tenths: ${count(a, 'tenth')} and how many more make 10?`); }
          if (s === 1) { const a = int(r, 3, 29), b = int(r, 3, 29); return q(t`${a / 10} + ${b / 10} = □`, (a + b) / 10, `Think in tenths: ${a} tenths and ${b} tenths.`); }
          const a = notTens(int(r, 3, 97)); return q(t`${a / 100} + □ = 1`, (100 - a) / 100, `Think in hundredths: ${a} hundredths and how many more make 100?`);
        } },
    ] },
    { year: 6, stations: [
      { id: 'ops', name: 'Order of operations', pace: 8, tip: 'Brackets first. Then × and ÷. Then + and −.',
        gen(r, s) {
          const a = int(r, 2, 9), b = int(r, 2, 9), c = int(r, 2, 9);
          if (s === 0) return q(t`${a} + ${b} × ${c} = □`, a + b * c, `Multiply before you add. Start with ${b} × ${c}.`);
          if (s === 1) return q(t`(${a} + ${b}) × ${c} = □`, (a + b) * c, `Brackets first. Start with ${a} + ${b}.`);
          return q(t`${b + a + 4} − ${b * c} ÷ ${c} = □`, a + 4, `Divide before you take away. Start with ${b * c} ÷ ${c}.`);
        } },
      { id: 'neg6', name: 'Negative numbers', pace: 7, keys: '−', tip: 'Picture the number line. Adding goes right, taking away goes left.',
        gen(r, s) {
          const a = int(r, 2, 15), b = int(r, 2, 15);
          if (s === 0) return q(t`${a} − ${a + b} = □`, -b, `Go down to 0 first. That uses ${a} of the ${a + b}.`);
          if (s === 1) {
            if (r() < 0.5) return q(t`${-a} − ${b} = □`, -a - b, t`Start at ${-a} on the number line and go ${b} further left.`);
            return q(t`${-a} + ${b} = □`, b - a, b > a ? `Go up to 0 first. That uses ${a} of the ${b}.` : t`Start at ${-a} on the number line and go ${b} to the right.`);
          }
          return q(t`From ${-a} up to ${b} is □`, a + b, `Go up to 0 first, then on to ${b}. Add the two jumps.`);
        } },
      { id: 'pct6', name: 'Percentages of amounts', pace: 9, tip: 'Find 10% first. Then double it, halve it or add it.',
        gen(r, s) { return percentOf(r, [[10, 25, 50], [5, 20, 30, 75], [15, 35, 45, 60, 90]][s]); } },
      { id: 'equiv', name: 'Fractions and decimals', pace: 8, keys: '.', tip: 'Turn the fraction into hundredths first. {3/4} is 75 hundredths.',
        gen(r, s) {
          if (s === 1) {
            const [n, d] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]]);
            const v = Math.round((100 * n) / d), x = pick(r, [v, v - 5, v + 5, v - 10, v + 10]);
            const sign = x < v ? '<' : x > v ? '>' : '=';
            return q(t`${x / 100} □ {${n}/${d}}`, sign, `Write {${n}/${d}} as a decimal first, then compare.`, { choices: ['<', '=', '>'] });
          }
          const [n, d] = s ? pick(r, [[1, 8], [3, 8], [5, 8], [7, 8], [3, 20], [7, 20], [9, 20], [3, 25], [7, 25], [11, 50]])
            : pick(r, [[1, 5], [2, 5], [3, 5], [4, 5], [1, 4], [3, 4], [1, 20], [1, 50]]);
          const tip = d !== 8 ? `Make the bottom number 100: multiply the top and the bottom by ${100 / d}.` : n === 1 ? '{1/8} is half of {1/4}. Halve 0.25.' : `{1/8} is 0.125. Take ${n} of them.`;
          return q(`{${n}/${d}} = □ as a decimal`, n / d, tip, { full: `{${n}/${d}} = ${n / d}` });
        } },
      { id: 'algebra', name: 'Find n', pace: 8, tip: 'Undo each step, starting with the last one.',
        gen(r, s) {
          const n = int(r, 2, 12), a = int(r, 2, 9), b = int(r, 2, 15);
          if (s === 0) return r() < 0.5 ? q(t`n + ${b} = ${n + b},  n = □`, n, `Undo the + ${b}: take ${b} away from ${n + b}.`) : q(t`n − ${b} = ${n},  n = □`, n + b, `Undo the − ${b}: add ${b} to ${n}.`);
          if (s === 1) return q(t`${a}n = ${a * n},  n = □`, n, `${a}n means ${a} × n. Divide ${a * n} by ${a}.`);
          return q(t`${a}n + ${b} = ${a * n + b},  n = □`, n, `Take ${b} away from ${a * n + b} first. Then divide by ${a}.`);
        } },
      { id: 'ratio', name: 'Ratio and mean', pace: 10, tip: 'In a ratio, do the same to both sides. For a mean, add them all and share equally.',
        gen(r, s) {
          if (s === 0) {
            const a = int(r, 1, 5), b = a + int(r, 1, 5), k = int(r, 2, 9);
            return q(t`${a} : ${b} = ${a * k} : □`, b * k, `What do you multiply ${a} by to get ${a * k}? Do the same to ${b}.`);
          }
          const len = s + 2, mean = int(r, 4, 15);
          const list = Array.from({ length: len }, () => mean);
          for (let i = 0; i < len * 2; i++) { // move amounts around, the total never changes
            const x = int(r, 0, len - 1), y = int(r, 0, len - 1), d = int(r, 1, 3);
            if (list[x] > d) { list[x] -= d; list[y] += d; }
          }
          return q(`Mean of ${list.slice(0, -1).join(', ')} and ${list[len - 1]} is □`, mean, `Add all ${len} numbers. Then divide by ${len}.`);
        } },
    ] },
  ];

  const STATIONS = YEARS.flatMap((y, yi) => y.stations.map((s, si) => ({ ...s, year: yi, index: si, n: yi * 6 + si })));
  const STAGES = 3;
  const TOP = STATIONS.length * STAGES - 1;

  function make(station, stage, r = Math.random) {
    const out = station.gen(r, stage);
    out.station = station.n;
    out.stage = stage;
    out.full = out.full || out.text.replace('□', fmt(out.answer));
    out.key = station.id + out.text + JSON.stringify(out.visual || '');
    return out;
  }

  const clean = (s) => String(s).replace('−', '-').replace(/,/g, '');
  // A time as hours and minutes: 3:45, 03:45 or 345. The last two digits are always the minutes.
  const readTime = (given) => { const m = String(given).match(/^(\d{1,2}):?(\d\d)$/); return m && `${+m[1]}:${m[2]}`; };
  // What the box shows. The colon of a time comes by itself: 115 is 1:15, and with one more digit 11:50.
  const shown = (question, typed) => (question.time && /^\d{3,4}$/.test(typed) ? typed.replace(/(?=\d\d$)/, ':') : typed.replace('-', '−'));
  // One more key. A time takes one colon and nothing after its minutes.
  const typing = (question, typed, k) => (question.time && (k === ':' ? /:|\d{3}/ : /:\d\d|\d{4}/).test(typed) ? typed : typed + k);
  const unfinished = (question, given) => !!question.time && !readTime(given);
  function isRight(question, given) {
    if (question.choices) return given === question.answer;
    if (question.time) return readTime(given) === question.answer;
    const text = clean(given);
    return /\d/.test(text) && Math.abs(Number(text) - question.answer) < 1e-9;
  }

  /* The adaptive part. Two quick right answers move you up a rung. Slower right
     answers count half. Two wrong answers on the same rung move you down. */
  function createLadder(rung) {
    const L = { rung: Math.max(0, Math.min(TOP, rung)), up: 0, miss: 0, finished: false };
    L.answer = (right, secs, pace) => {
      if (right) {
        L.up += secs <= pace ? 1 : 0.5;
        if (L.up < 2) return 0;
      } else {
        L.up = 0;
        if (++L.miss < 2) return 0;
      }
      const next = Math.max(0, Math.min(TOP, L.rung + (right ? 1 : -1)));
      if (right && L.rung === TOP) L.finished = true; // nowhere left to climb
      const moved = next - L.rung;
      L.rung = next; L.up = 0; L.miss = 0;
      return moved;
    };
    return L;
  }

  /* Hands out questions: mostly the current rung, some revision from earlier on
     the same line, and anything missed comes back three questions later. */
  function createDealer(r = Math.random) {
    const recent = [], again = [];
    let dealt = 0;
    return {
      missed(question) { if (!question.repeat) again.push({ at: dealt + 3, question }); },
      next(rung) {
        dealt++;
        if (again.length && again[0].at <= dealt) return { ...again.shift().question, repeat: true };
        let station = STATIONS[Math.floor(rung / STAGES)], stage = rung % STAGES;
        if (station.index > 0 && r() < 0.2) {
          station = STATIONS[station.n - int(r, 1, station.index)];
          stage = int(r, 1, 2);
        }
        let out;
        for (let i = 0; i < 12; i++) {
          out = make(station, stage, r);
          if (!recent.includes(out.key)) break;
        }
        recent.push(out.key);
        if (recent.length > 8) recent.shift();
        return out;
      },
    };
  }

  /* Questions from chosen topics only. Every topic keeps its own stage: two quick right
     answers move it up, two wrong ones move it down. Climbing past the last stage finishes it. */
  function createCourse(topics, r = Math.random) {
    const at = new Map(topics.map((n) => [n, { stage: 0, up: 0, miss: 0 }]));
    const recent = [], again = [];
    let dealt = 0, last = -1;
    return {
      stage: (n) => at.get(n).stage,
      missed(question) { if (!question.repeat) again.push({ at: dealt + 3, question }); },
      next() {
        dealt++;
        if (again.length && again[0].at <= dealt) return { ...again.shift().question, repeat: true };
        const others = topics.filter((n) => n !== last), n = last = pick(r, others.length ? others : topics);
        let out;
        for (let i = 0; i < 12; i++) { out = make(STATIONS[n], at.get(n).stage, r); if (!recent.includes(out.key)) break; }
        recent.push(out.key);
        if (recent.length > 8) recent.shift();
        return out;
      },
      // True when this answer finishes the topic.
      answer(n, right, secs, pace) {
        const T = at.get(n);
        if (right) { T.up += secs <= pace ? 1 : 0.5; if (T.up < 2) return false; } else { T.up = 0; if (++T.miss < 2) return false; }
        const top = right && T.stage === STAGES - 1;
        T.stage = Math.max(0, Math.min(STAGES - 1, T.stage + (right ? 1 : -1))); T.up = T.miss = 0;
        return top;
      },
    };
  }

  /* Four answers to choose from. The wrong ones are the slips children really make:
     one lot too many, ten out, digits swapped, minus sign lost. */
  function options(question, r = Math.random) {
    if (question.choices) return question.choices.slice();
    if (question.time) return shuffle(r, [question.answer, ...question.wrong]);
    const a = question.answer, places = (String(a).split('.')[1] || '').length;
    const unit = places ? 10 ** -places : a && a % 1000 === 0 ? 1000 : a && a % 100 === 0 ? 100 : a >= 30 && a % 10 === 0 ? 10 : 1;
    const smart = unit < 10 ? [a + 10 * unit, a - 10 * unit] : [];
    if (/[×÷]/.test(question.text)) for (const n of (question.text.match(/\d+/g) || []).map(Number)) if (n > 1 && n <= 12 && unit < 100) smart.push(a + n * (places ? unit : 1), a - n * (places ? unit : 1));
    if (a >= 12 && a < 100 && a % 11 && a % 10 && !places) smart.push((a % 10) * 10 + Math.floor(a / 10));
    if (a < 0) smart.push(-a);
    const near = [a + unit, a - unit, a + 2 * unit, a - 2 * unit];
    const list = [a], add = (from, count) => { for (const n of shuffle(r, from).map(round)) { if (list.length >= count) return; if (!list.includes(n) && (a < 0 || n >= 0)) list.push(n); } };
    add(smart, 3); add(near, 4); add([a + 3 * unit, a + 4 * unit, a + 5 * unit], 4);
    return shuffle(r, list).map(fmt);
  }

  /* 25 questions on the tables met by the end of that year, with no fact asked twice.
     From Year 4 it is like the national check: 2 to 12, leaning towards 6, 7, 8, 9 and 12. */
  const TWOS = { 2: 8, 5: 9, 10: 8 }, FULL = { 2: 1, 3: 2, 4: 2, 5: 2, 6: 3, 7: 3, 8: 3, 9: 3, 10: 1, 11: 2, 12: 3 };
  const CHECK_MIX = [TWOS, TWOS, { 2: 3, 3: 5, 4: 5, 5: 3, 8: 6, 10: 3 }, FULL, FULL, FULL];
  function tablesCheck(year, r = Math.random) {
    const used = new Set(), out = [];
    for (const [table, count] of Object.entries(CHECK_MIX[year])) {
      for (let i = 0; i < count;) {
        const a = +table, b = int(r, 2, 12), key = Math.min(a, b) + 'x' + Math.max(a, b);
        if (used.has(key)) continue;
        used.add(key); i++;
        out.push({ text: `${a} × ${b} = □`, answer: a * b, full: `${a} × ${b} = ${a * b}`, key, station: null });
      }
    }
    return shuffle(r, out);
  }

  const api = { YEARS, STATIONS, STAGES, TOP, make, isRight, unfinished, shown, typing, timesTip, divideTip, fmt, createLadder, createDealer, createCourse, options, tablesCheck };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Questions = api;
})(typeof window !== 'undefined' ? window : globalThis);
