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
  const q = (text, answer, extra) => ({ text, answer: typeof answer === 'number' ? round(answer) : answer, ...extra });

  const times = (r, tables, lo = 2) => {
    const a = pick(r, tables), b = int(r, lo, 12);
    return r() < 0.5 ? q(t`${a} × ${b} = □`, a * b) : q(t`${b} × ${a} = □`, a * b);
  };
  const missing = (r, tables) => {
    const a = pick(r, tables), b = int(r, 2, 12);
    return r() < 0.5 ? q(t`□ × ${a} = ${a * b}`, b) : q(t`${a} × □ = ${a * b}`, b);
  };
  const divide = (r, tables) => {
    const a = pick(r, tables), b = int(r, 2, 12);
    return q(t`${a * b} ÷ ${a} = □`, b);
  };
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
    return q(t`Is ${n} a prime number?`, wantPrime ? 'Yes' : 'No', { choices: ['Yes', 'No'], full: why });
  };
  const clockText = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  const clockQ = (r, minutes) => {
    const h = int(r, 1, 12), m = pick(r, minutes);
    const wrap = (x) => ((x - 1 + 12) % 12) + 1;
    const answer = clockText(h, m);
    const wrong = [
      clockText(wrap(h + 1), m), clockText(wrap(h - 1), m),
      clockText(wrap(Math.round(m / 5) || 12), (h % 12) * 5), // hands mixed up
      clockText(h, (m + 10) % 60), clockText(h, (m + 30) % 60), clockText(h, (m + 55) % 60),
    ].filter((x, i, all) => x !== answer && all.indexOf(x) === i);
    return q('What time is it?', answer, {
      choices: shuffle(r, [answer, ...shuffle(r, wrong).slice(0, 3)]),
      visual: { type: 'clock', h, m }, full: `The clock shows ${answer}`,
    });
  };
  const percentOf = (r, rates) => {
    const p = pick(r, rates);
    let step = 1;
    while ((p * step) % 100) step++;
    const n = step * int(r, 2, Math.max(4, Math.floor(200 / step)));
    return q(t`${p}% of ${n} = □`, (p * n) / 100);
  };

  // pace: seconds that count as a quick answer. gen(r, stage), stage 0 to 2.
  const YEARS = [
    { year: 1, stations: [
      { id: 'count', name: 'Count the dots', pace: 4, tip: 'A full row is 5. Start from there and count on.',
        gen(r, s) {
          const n = int(r, [1, 4, 9][s], [5, 10, 20][s]);
          return q('□ dots', n, { visual: { type: 'dots', n }, full: n === 1 ? 'There is 1 dot' : `There are ${n} dots` });
        } },
      { id: 'bonds10', name: 'Number bonds to 10', pace: 4, tip: 'Hold up 10 fingers. Fold some down and count the rest.',
        gen(r, s) {
          const a = int(r, 1, 9);
          return q([t`${a} + □ = 10`, t`□ + ${a} = 10`, t`10 − □ = ${a}`][s], 10 - a);
        } },
      { id: 'add10', name: 'Add up to 10', pace: 4, tip: 'Start with the bigger number and count on.',
        gen(r, s) {
          const c = int(r, 2, s ? 10 : 5), a = int(r, 1, c - 1);
          return s === 2 ? q(t`${a} + □ = ${c}`, c - a) : q(t`${a} + ${c - a} = □`, c);
        } },
      { id: 'sub10', name: 'Take away from 10', pace: 4, tip: 'Count back, one hop for each number you take away.',
        gen(r, s) {
          const c = int(r, 2, s ? 10 : 5), a = int(r, 1, c - 1);
          return s === 2 ? q(t`□ − ${a} = ${c - a}`, c) : q(t`${c} − ${a} = □`, c - a);
        } },
      { id: 'line20', name: 'Number line to 20', pace: 5, tip: 'Find a number you can see, then count the marks.',
        gen(r, s) {
          const max = s ? 20 : 10, at = int(r, 1, max - 1);
          if (s === 2) {
            const more = r() < 0.5;
            return q(more ? t`One more than ${at} is □` : t`One less than ${at} is □`, more ? at + 1 : at - 1);
          }
          return q('The arrow points to □', at, { visual: { type: 'line', min: 0, max, step: 1, label: s ? 10 : 5, at } });
        } },
      { id: 'to20', name: 'Add and take to 20', pace: 5, tip: 'Go to 10 first, then do the rest.',
        gen(r, s) {
          if (s === 0) { const a = int(r, 1, 9); return q(t`10 + ${a} = □`, 10 + a); }
          const a = int(r, 3, 9), b = int(r, 11 - a, 9);
          return s === 1 ? q(t`${a} + ${b} = □`, a + b) : q(t`${a + b} − ${a} = □`, b);
        } },
    ] },
    { year: 2, stations: [
      { id: 'bonds20', name: 'Number bonds to 20', pace: 4, tip: 'If 3 + 7 = 10, then 13 + 7 = 20.',
        gen(r, s) {
          if (s === 2) { const a = 10 * int(r, 1, 9); return q(t`${a} + □ = 100`, 100 - a); }
          const a = int(r, 1, 19);
          return s ? q(t`20 − ${a} = □`, 20 - a) : q(t`${a} + □ = 20`, 20 - a);
        } },
      { id: 't2510', name: '2, 5 and 10 times tables', pace: 4, tip: '5 times a number is half of 10 times it.',
        gen(r, s) { return s === 2 ? divide(r, [2, 5, 10]) : times(r, s ? [2, 5, 10] : [2, 10]); } },
      { id: 'add100', name: 'Add up to 100', pace: 6, tip: 'Add the tens, add the ones, then put them together.',
        gen(r, s) {
          const a = int(r, 21, 58);
          if (s === 0) { const b = int(r, 2, 9); return q(t`${a} + ${b} = □`, a + b); }
          const b = s === 1 ? 10 * int(r, 1, 4) : int(r, 11, 41);
          return q(t`${a} + ${b} = □`, a + b);
        } },
      { id: 'sub100', name: 'Take away to 100', pace: 7, tip: 'Take away the tens first, then the ones.',
        gen(r, s) {
          const a = int(r, 45, 99), b = [int(r, 2, 9), 10 * int(r, 1, 4), int(r, 11, 39)][s];
          return q(t`${a} − ${b} = □`, a - b);
        } },
      { id: 'coins', name: 'Count the coins', pace: 7, tip: 'Start with the biggest coin and count on.',
        gen(r, s) {
          const coins = Array.from({ length: s + 2 }, () => pick(r, s ? [1, 2, 5, 10, 20, 50] : [1, 2, 5, 10, 20]));
          coins.sort((a, b) => b - a);
          const sum = coins.reduce((a, b) => a + b, 0);
          return q('□p altogether', sum, { visual: { type: 'coins', coins }, full: `${coins.map((c) => c + 'p').join(' + ')} = ${sum}p` });
        } },
      { id: 'halves', name: 'Halves and quarters', pace: 6, tip: 'To find a quarter, halve it and halve it again.',
        gen(r, s) {
          if (s === 0) { const a = int(r, 1, 10); return q(t`{1/2} of ${2 * a} = □`, a); }
          if (s === 1) { const a = int(r, 1, 10); return q(t`{1/4} of ${4 * a} = □`, a); }
          const a = int(r, 1, 6);
          return r() < 0.5 ? q(t`{1/3} of ${3 * a} = □`, a) : q(t`{3/4} of ${4 * a} = □`, 3 * a);
        } },
    ] },
    { year: 3, stations: [
      { id: 't348', name: '3, 4 and 8 times tables', pace: 5, tip: 'Double the 4 times table to get the 8 times table.',
        gen(r, s) { return s === 2 ? missing(r, [3, 4, 8]) : times(r, s ? [4, 8] : [3, 4]); } },
      { id: 'd348', name: 'Divide by 3, 4 and 8', pace: 5, tip: 'Ask yourself: how many 8s make this number?',
        gen(r, s) {
          if (s < 2) return divide(r, s ? [4, 8] : [3, 4]);
          const a = pick(r, [3, 4, 8]), b = int(r, 2, 12);
          return q(t`${a * b} ÷ □ = ${b}`, a);
        } },
      { id: 'bonds100', name: 'Make 100', pace: 6, tip: 'Make the next ten first, then count up in tens.',
        gen(r, s) {
          if (s === 2) { const a = 50 * int(r, 1, 19); return q(t`${a} + □ = 1,000`, 1000 - a); }
          const a = s ? int(r, 11, 89) : 5 * int(r, 1, 19);
          return q(t`${a} + □ = 100`, 100 - a);
        } },
      { id: 'three', name: 'Three-digit numbers', pace: 7, tip: 'Work out which digit changes. The others may stay the same.',
        gen(r, s) {
          const unit = [1, 10, 100][s], b = unit * int(r, 2, s === 2 ? 4 : 9);
          const a = int(r, 510, 580);
          return r() < 0.5 ? q(t`${a} + ${b} = □`, a + b) : q(t`${a} − ${b} = □`, a - b);
        } },
      { id: 'time', name: 'Tell the time', pace: 7, tip: 'The short hand shows the hour. The long hand shows the minutes.',
        gen(r, s) {
          const fives = Array.from({ length: 12 }, (_, i) => i * 5);
          return clockQ(r, [[0, 15, 30, 45], fives, Array.from({ length: 60 }, (_, i) => i)][s]);
        } },
      { id: 'frac3', name: 'Fractions', pace: 7, tip: 'Divide by the bottom number, then multiply by the top.',
        gen(r, s) {
          if (s === 0) { const d = pick(r, [3, 5, 8, 10]), a = int(r, 2, 9); return q(t`{1/${d}} of ${d * a} = □`, a); }
          if (s === 1) {
            const d = int(r, 5, 12), a = int(r, 1, d - 2), b = int(r, 1, d - 1 - a);
            return q(t`{${a}/${d}} + {${b}/${d}} = {□/${d}}`, a + b);
          }
          const d = pick(r, [3, 4, 5, 8]), n = int(r, 2, d - 1), a = int(r, 2, 8);
          return q(t`{${n}/${d}} of ${d * a} = □`, n * a);
        } },
    ] },
    { year: 4, stations: [
      { id: 't679', name: '6, 7 and 9 times tables', pace: 5, tip: 'For 9 times, do 10 times and take one lot away.',
        gen(r, s) { return s === 2 ? missing(r, [6, 7, 9]) : times(r, s ? [6, 7, 9] : [6, 9]); } },
      { id: 't1112', name: '11 and 12 times tables', pace: 5, tip: '12 times is 10 times plus 2 times.',
        gen(r, s) { return s === 2 ? missing(r, [7, 8, 11, 12]) : times(r, [s ? 12 : 11]); } },
      { id: 'd12', name: 'Division facts', pace: 5, tip: 'Turn it round: 56 ÷ 7 is the same as 7 × what = 56.',
        gen(r, s) { return divide(r, [[6, 9], [6, 7, 8, 9], [7, 8, 9, 11, 12]][s]); } },
      { id: 'round', name: 'Rounding', pace: 7, tip: 'Look at the digit to the right. 5 or more rounds up.',
        gen(r, s) {
          const to = [10, 100, 1000][s];
          let n;
          do n = int(r, [12, 110, 1100][s], [989, 4900, 9900][s]); while (n % to === 0);
          return q(t`${n} to the nearest ${to} is □`, Math.floor(n / to + 0.5) * to);
        } },
      { id: 'below0', name: 'Below zero', pace: 6, tip: 'Count back to zero, then keep going.',
        gen(r, s) {
          if (s === 0) {
            const at = -int(r, 1, 9);
            return q('The arrow points to □', at, { visual: { type: 'line', min: -10, max: 5, step: 1, label: 5, at } });
          }
          const a = int(r, 1, 8), b = a + int(r, 1, 8);
          return s === 1 ? q(t`${a} − ${b} = □`, a - b) : q(t`${-a} + ${b} = □`, b - a);
        } },
      { id: 'tenths', name: 'Tenths and hundredths', pace: 6, tip: 'One place after the point is tenths. Two places is hundredths.',
        gen(r, s) {
          if (s === 0) { const n = int(r, 1, 9); return q(t`{${n}/10} = □`, n / 10, { text: `{${n}/10} = □ as a decimal`, full: `{${n}/10} = ${n / 10}` }); }
          if (s === 1) {
            const [n, d] = r() < 0.3 ? pick(r, [[1, 2], [1, 4], [3, 4]]) : [int(r, 3, 99), 100];
            return q(`{${n}/${d}} = □ as a decimal`, n / d, { full: `{${n}/${d}} = ${n / d}` });
          }
          const d = pick(r, [10, 100]), n = int(r, 2, 99);
          return q(t`${n} ÷ ${d} = □`, n / d);
        } },
    ] },
    { year: 5, stations: [
      { id: 'x10', name: 'Times 10, 100, 1,000', pace: 6, tip: 'The digits move left when you multiply, right when you divide.',
        gen(r, s) {
          const m = pick(r, [10, 100, 1000]);
          if (s === 0) { const n = int(r, 3, 99); return q(t`${n} × ${m} = □`, n * m); }
          const n = int(r, 11, 99) / 10;
          if (s === 1) return q(t`${n} × ${m} = □`, n * m);
          const d = pick(r, [10, 100]), k = int(r, 12, 450);
          return q(t`${k} ÷ ${d} = □`, k / d);
        } },
      { id: 'squares', name: 'Squares and cubes', pace: 5, tip: '6² means 6 × 6. 2³ means 2 × 2 × 2.',
        gen(r, s) {
          const n = int(r, 2, 12);
          if (s === 0) return q(t`${n}² = □`, n * n);
          if (s === 1) return q(t`□² = ${n * n}`, n);
          const c = pick(r, [2, 3, 4, 5, 10]);
          return q(t`${c}³ = □`, c ** 3);
        } },
      { id: 'primes', name: 'Primes and factors', pace: 6, tip: 'A prime has exactly two factors: 1 and itself.',
        gen(r, s) {
          if (s < 2) return primeQ(r, s ? 20 : 2, s ? 60 : 20);
          const n = pick(r, [18, 24, 28, 30, 36, 40, 42, 45, 48, 54, 56, 60, 63, 72]);
          const all = Array.from({ length: 11 }, (_, i) => i + 2);
          const good = pick(r, all.filter((x) => n % x === 0));
          const bad = shuffle(r, all.filter((x) => n % x)).slice(0, 3);
          return q(t`Which is a factor of ${n}?`, String(good), { choices: shuffle(r, [good, ...bad]).map(String), full: t`${good} × ${n / good} = ${n}` });
        } },
      { id: 'mult', name: 'Bigger multiplying', pace: 9, tip: 'Split it up: 34 × 6 is 30 × 6 plus 4 × 6.',
        gen(r, s) {
          if (s === 0) { const a = int(r, 2, 9) * 10, b = int(r, 2, 9) * 10; return q(t`${a} × ${b} = □`, a * b); }
          const a = s === 1 ? int(r, 12, 35) : int(r, 26, 89), b = s === 1 ? int(r, 2, 5) : int(r, 3, 9);
          return q(t`${a} × ${b} = □`, a * b);
        } },
      { id: 'pct5', name: 'Percentages', pace: 6, tip: 'Per cent means out of 100. 10% is one tenth.',
        gen(r, s) {
          if (s === 0) { const [n, d] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]]); return q(`{${n}/${d}} = □%`, (100 * n) / d); }
          if (s === 1) { const n = int(r, 2, 99); return q(t`${n / 100} = □%`, n); }
          return percentOf(r, [10, 25, 50]);
        } },
      { id: 'dec5', name: 'Adding decimals', pace: 7, tip: 'Think in tenths: 0.7 + 0.6 is 7 tenths and 6 tenths.',
        gen(r, s) {
          if (s === 0) { const a = int(r, 1, 9); return q(t`${a / 10} + □ = 1`, (10 - a) / 10); }
          if (s === 1) { const a = int(r, 3, 29), b = int(r, 3, 29); return q(t`${a / 10} + ${b / 10} = □`, (a + b) / 10); }
          const a = int(r, 3, 97); return q(t`${a / 100} + □ = 1`, (100 - a) / 100);
        } },
    ] },
    { year: 6, stations: [
      { id: 'ops', name: 'Order of operations', pace: 8, tip: 'Brackets first. Then × and ÷. Then + and −.',
        gen(r, s) {
          const a = int(r, 2, 9), b = int(r, 2, 9), c = int(r, 2, 9);
          if (s === 0) return q(t`${a} + ${b} × ${c} = □`, a + b * c);
          if (s === 1) return q(t`(${a} + ${b}) × ${c} = □`, (a + b) * c);
          return q(t`${b + a + 4} − ${b * c} ÷ ${c} = □`, a + 4);
        } },
      { id: 'neg6', name: 'Negative numbers', pace: 7, tip: 'Picture the number line. Adding goes right, taking away goes left.',
        gen(r, s) {
          const a = int(r, 2, 15), b = int(r, 2, 15);
          if (s === 0) return q(t`${a} − ${a + b} = □`, -b);
          if (s === 1) return r() < 0.5 ? q(t`${-a} − ${b} = □`, -a - b) : q(t`${-a} + ${b} = □`, b - a);
          return q(t`From ${-a} up to ${b} is □`, a + b);
        } },
      { id: 'pct6', name: 'Percentages of amounts', pace: 9, tip: 'Find 10% first. Then double it, halve it or add it.',
        gen(r, s) { return percentOf(r, [[10, 25, 50], [5, 20, 30, 75], [15, 35, 45, 60, 90]][s]); } },
      { id: 'equiv', name: 'Fractions and decimals', pace: 8, tip: 'Turn the fraction into hundredths first. {3/4} is 75 hundredths.',
        gen(r, s) {
          if (s === 1) {
            const [n, d] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10]]);
            const v = Math.round((100 * n) / d), x = pick(r, [v, v - 5, v + 5, v - 10, v + 10]);
            const sign = x < v ? '<' : x > v ? '>' : '=';
            return q(t`${x / 100} □ {${n}/${d}}`, sign, { choices: ['<', '=', '>'] });
          }
          const [n, d] = s ? pick(r, [[1, 8], [3, 8], [5, 8], [7, 8], [3, 20], [7, 20], [9, 20], [3, 25], [7, 25], [11, 50]])
            : pick(r, [[1, 5], [2, 5], [3, 5], [4, 5], [1, 4], [3, 4], [1, 20], [1, 50]]);
          return q(`{${n}/${d}} = □ as a decimal`, n / d, { full: `{${n}/${d}} = ${n / d}` });
        } },
      { id: 'algebra', name: 'Find n', pace: 8, tip: 'Undo each step, starting with the last one.',
        gen(r, s) {
          const n = int(r, 2, 12), a = int(r, 2, 9), b = int(r, 2, 15);
          if (s === 0) return r() < 0.5 ? q(t`n + ${b} = ${n + b},  n = □`, n) : q(t`n − ${b} = ${n},  n = □`, n + b);
          if (s === 1) return q(t`${a}n = ${a * n},  n = □`, n);
          return q(t`${a}n + ${b} = ${a * n + b},  n = □`, n);
        } },
      { id: 'ratio', name: 'Ratio and mean', pace: 10, tip: 'For the mean, add them all up and share equally.',
        gen(r, s) {
          if (s === 0) {
            const a = int(r, 1, 5), b = a + int(r, 1, 5), k = int(r, 2, 9);
            return q(t`${a} : ${b} = ${a * k} : □`, b * k);
          }
          const len = s + 2, mean = int(r, 4, 15);
          const list = Array.from({ length: len }, () => mean);
          for (let i = 0; i < len * 2; i++) { // move amounts around, the total never changes
            const x = int(r, 0, len - 1), y = int(r, 0, len - 1), d = int(r, 1, 3);
            if (list[x] > d) { list[x] -= d; list[y] += d; }
          }
          return q(`Mean of ${list.slice(0, -1).join(', ')} and ${list[len - 1]} is □`, mean);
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
  function isRight(question, given) {
    if (question.choices) return given === question.answer;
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

  const api = { YEARS, STATIONS, STAGES, TOP, make, isRight, fmt, createLadder, createDealer, createCourse, options, tablesCheck };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Questions = api;
})(typeof window !== 'undefined' ? window : globalThis);
