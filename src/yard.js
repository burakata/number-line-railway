/* The Goods Yard. A crate is 1, a pallet of ten crates is 10, a wagon of ten pallets is 100.
   In addition a train brings a second load. In subtraction a train takes a load away. The child moves every
   load and makes every exchange. The column sum is worked out from the yard, so the two always agree.
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';

  const ITEMS = ['crate', 'pallet', 'wagon'], COLUMNS = ['ones', 'tens', 'hundreds'];
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  const many = (n, kind) => `${fmt(n)} ${ITEMS[kind]}${n === 1 ? '' : 's'}`;
  const digits = (n) => [n % 10, Math.floor(n / 10) % 10, Math.floor(n / 100)];
  // [5, 1, 7] is '7 wagons, 1 pallet and 5 crates'
  function load(counts) {
    const parts = [2, 1, 0].filter((k) => counts[k]).map((k) => many(counts[k], k)), last = parts.pop();
    return parts.length ? `${parts.join(', ')} and ${last}` : last || 'no crates';
  }

  /* ---------- Tasks ---------- */
  // swaps: how many exchanges the written sum needs. spare: used only if the random numbers keep missing.
  const LEVELS = [
    { name: 'Two digits, no exchange', digits: 2, swaps: 0, ops: '+−', spare: [[23, 45], [31, 46], [68, 25], [57, 34]] },
    { name: 'Two digits, adding with an exchange', digits: 2, swaps: 1, ops: '+', spare: [[47, 38], [26, 57]] },
    { name: 'Two digits, taking away with an exchange', digits: 2, swaps: 1, ops: '−', spare: [[52, 27], [64, 38]] },
    { name: 'Two digits, adding and taking away', digits: 2, swaps: 1, ops: '+−', spare: [[47, 38], [26, 57], [52, 27], [64, 38]] },
    { name: 'Three digits, one exchange', digits: 3, swaps: 1, ops: '+−', spare: [[246, 138], [354, 163], [352, 127], [436, 172]] },
    { name: 'Three digits, two exchanges', digits: 3, swaps: 2, ops: '+−', spare: [[276, 158], [367, 285], [203, 48], [432, 175]] },
  ];
  function exchanges(a, op, b) {
    const [x, y] = [digits(a), digits(b)];
    let carry = 0, n = 0;
    for (const c of [0, 1]) { carry = op === '+' ? +(x[c] + y[c] + carry > 9) : +(x[c] - y[c] - carry < 0); n += carry; }
    return n;
  }
  function task(a, op, b, level = null) {
    const answer = op === '+' ? a + b : a - b, text = `${a} ${op} ${b}`;
    return { a, op, b, answer, level, text, key: text, columns: Math.max(a, answer) > 99 ? 3 : 2 };
  }
  // last: the task before this one. Where a level has both signs they take turns.
  function make(level, r = Math.random, last = null) {
    const L = LEVELS[level], op = L.ops.length === 1 ? L.ops : last ? (last.op === '+' ? '−' : '+') : L.ops[Math.floor(r() * 2)];
    const between = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1)), top = L.digits === 2 ? 99 : 999;
    const fits = (a, b) => b % 10 && exchanges(a, op, b) === L.swaps && (op === '+' ? a + b <= top : a - b > 1) && task(a, op, b).key !== (last && last.key);
    for (let i = 0; i < 400; i++) {
      let a = between(L.digits === 2 ? 12 : 101, top);
      const b = between(12, L.digits === 2 || r() < 0.3 ? 98 : top);
      if (level === 5 && op === '−' && r() < 0.3) a -= digits(a)[1] * 10; // sums like 203 − 48, with no pallets to open
      if (fits(a, b)) return task(a, op, b, level);
    }
    const [a, b] = L.spare.find(([x, y]) => (op === '+' || x > y) && fits(x, y));
    return task(a, op, b, level);
  }

  /* ---------- Up and down the levels ---------- */
  // Three clean tasks go up one level, two hard ones in a row go down one. Anything between takes nothing away, so the three need not be in a row.
  // Clean: no wrong answer and no full instruction. The first step of a hint, which only says where to look, is still clean.
  // Refused moves and Undo never count: trying things out is how the yard is meant to be used.
  // At the top and at the bottom the count stays as it is: beginning again would look like the first sum of a level.
  function step(track, how) {
    let { level = 0, good = 0, hard = 0 } = track || {};
    if (how === 'hard') { good = 0; hard++; } else { hard = 0; if (how === 'clean') good++; }
    if (good >= 3) { if (level < LEVELS.length - 1) { good = 0; level++; } else good = 2; }
    if (hard >= 2) { if (level > 0) { hard = 0; level--; } else hard = 1; }
    return { level, good, hard };
  }
  // Has the child just come to this level? Then the sum is a worked example: its total fills in, and the child writes it.
  // last: the level of the sum before this one, if the game still knows it.
  const first = (track, last) => { const { level = 0, good = 0, hard = 0 } = track || {}; return !good && !hard && last !== level; };

  /* ---------- One task in the yard ---------- */
  // A place is 'yard0' or 'train2': where it is and which column, 0 for the ones.
  const at = (id) => ({ train: id.startsWith('train'), kind: +id.slice(-1) });

  // example: a worked example, see first()
  function create(t, example = false) {
    const A = digits(t.a), B = digits(t.b), add = t.op === '+', top = t.columns - 1, kinds = [0, 1, 2].slice(0, t.columns), past = [];
    // bay: how many stand in each column. moved: has the train's part of this column been moved?
    // swaps: exchanges between this column and the next one up. given: the child has written the right answer, and no wrong one since.
    // told: the full instructions already read. Each counts once, also when a step is taken back and done again.
    let s = { bay: A.slice(), moved: [false, false, false], swaps: [0, 0, 0] };
    let given = false, wrong = 0, hint = null;
    const told = new Set();

    const waits = (c) => B[c] > 0 && !s.moved[c];
    const waiting = () => B.map((n, c) => (waits(c) ? n : 0));
    const over = () => kinds.find((c) => s.bay[c] > 9);
    const moving = () => kinds.some(waits);
    const tidy = () => !moving() && over() === undefined;

    // Why nothing can be picked up here, or '' if it can.
    function empty(id) {
      const { train, kind: c } = at(id), item = ITEMS[c];
      if (!train) {
        if (s.bay[c]) return '';
        return `There are no ${item}s here.${!add && s.bay[c + 1] ? ` A ${ITEMS[c + 1]} opens into ten ${item}s.` : ''}`;
      }
      if (add) return waits(c) ? '' : `There are no ${item}s on the train.`;
      if (s.moved[c]) return 'This load stays on the train. Undo takes back a step.';
      return B[c] ? `The train needs ${many(B[c], c)} here.` : `The train needs no ${item}s.`;
    }
    // Why this move cannot be made, or '' if it can.
    function why(from, to) {
      const f = at(from), g = at(to), c = f.kind, item = ITEMS[c], have = s.bay[c], none = empty(from);
      if (none) return none;
      if (f.train && g.train) return `This train brings a load. Put the ${item}s in the yard.`;
      if (f.train) return g.kind === c ? '' : `These are ${item}s. They go in the ${COLUMNS[c]}.`;
      if (g.train) {
        if (add) return 'This train brings a load. It takes nothing away.';
        if (!waits(c)) return s.moved[c] ? `The train has its ${many(B[c], c)}. It needs no more.` : `The train needs no ${item}s.`;
        return have < B[c] ? `The train needs ${many(B[c], c)}. There ${have === 1 ? 'is' : 'are'} only ${have} here.` : '';
      }
      if (g.kind === c) return `The ${item}s are here already.`;
      if (g.kind > c) {
        if (g.kind > c + 1) return 'Ten crates make a pallet. Pallets go in the tens.';
        return have < 10 ? `Ten ${item}s make a ${ITEMS[c + 1]}. There ${have === 1 ? 'is' : 'are'} only ${have} here.` : '';
      }
      const small = ITEMS[g.kind];
      if (g.kind < c - 1) return 'A wagon opens into ten pallets. Pallets go in the tens.';
      if (add) return `We are adding, so the ${item}s can stay closed.`;
      if (!kinds.some((k) => k <= g.kind && waits(k))) return `The train needs no more ${small}s. The ${item}s can stay closed.`;
      if (s.bay[g.kind] && !waits(g.kind)) return `There ${s.bay[g.kind] === 1 ? 'is' : 'are'} ${many(s.bay[g.kind], g.kind)} here to open already.`;
      if (!s.swaps[g.kind]) return '';
      // One is open already, so nine or more came out of it: into this column, or on into the ones.
      const full = waits(g.kind) ? g.kind : 0;
      return `There are ${many(s.bay[full], full)} in the ${COLUMNS[full]}. That is enough for the train.`;
    }
    // How many are picked up for this move.
    const amount = (from, to) => { const f = at(from), g = at(to); return f.train || g.train ? B[f.kind] : g.kind > f.kind ? 10 : 1; };

    function move(from, to) {
      const no = why(from, to);
      if (no) return { ok: false, say: no };
      const f = at(from), g = at(to), c = f.kind;
      past.push(s); hint = null;
      s = { bay: s.bay.slice(), moved: s.moved.slice(), swaps: s.swaps.slice() };
      if (f.train || g.train) {
        s.bay[c] += f.train ? B[c] : -B[c]; s.moved[c] = true;
        if (f.train) return { ok: true, did: 'bring', say: `The ${COLUMNS[c]} now have ${many(s.bay[c], c)}.` };
        return { ok: true, did: 'send', say: `${many(B[c], c)} on the train. The yard has ${s.bay[c] || 'none'} left.` };
      }
      if (g.kind > c) {
        s.bay[c] -= 10; s.bay[c + 1]++; s.swaps[c] += add ? 1 : -1;
        return { ok: true, did: 'join', say: `Ten ${ITEMS[c]}s make 1 ${ITEMS[c + 1]}. The load is the same size.` };
      }
      s.bay[c]--; s.bay[c - 1] += 10; s.swaps[c - 1]++;
      return { ok: true, did: 'open', say: `1 ${ITEMS[c]} opens into ten ${ITEMS[c - 1]}s. The load is the same size.` };
    }
    function undo() { if (!past.length) return false; s = past.pop(); hint = null; return true; }

    // What is still to be done, in one sentence.
    function now() {
      if (moving()) return add ? `Unload the train: ${load(waiting())}.` : `Load the train: ${load(waiting())}.`;
      const c = over();
      if (c !== undefined) return `${many(s.bay[c], c)} will not fit in one digit.`;
      return given ? `${t.text} = ${t.answer}.` : `The yard is tidy. Now write the answer ${example ? 'over the grey numbers' : 'under the line'}.`;
    }

    /* The written sum, hundreds first. was: a digit that has been crossed out. carry: the small 1 under the line.
       sum is empty until this column has been worked out, and a column too full for one digit is marked over. */
    function column() {
      const ready = [];
      kinds.forEach((c) => { ready[c] = !waits(c) && (B[c] > 0 || !c || ready[c - 1]); });
      const blank = (n, c, list) => !n && c > 0 && list.slice(c).every((v) => !v);
      return kinds.map((c) => {
        const first = add ? A[c] : s.bay[c] + (s.moved[c] ? B[c] : 0);
        return {
          kind: c, name: COLUMNS[c],
          top: first === A[c] && blank(A[c], c, A) ? '' : first, was: first === A[c] ? null : A[c],
          bottom: blank(B[c], c, B) ? '' : B[c], carry: add && c ? s.swaps[c - 1] : 0,
          sum: ready[c] && !blank(s.bay[c], c, s.bay) ? s.bay[c] : '', over: ready[c] && s.bay[c] > 9,
        };
      }).reverse();
    }

    // The first time it says what to look at, the second time what to do. from and to are the places to light up.
    function nextStep() {
      for (const c of kinds) {
        const item = ITEMS[c], have = s.bay[c];
        if (waits(c)) {
          const [train, yard] = [`train${c}`, `yard${c}`], needs = `The train needs ${many(B[c], c)}. The yard has ${have || 'none'}.`;
          if (add) return { look: `Look at the train. It has ${many(B[c], c)}.`, act: `Move the ${item}s to the ${COLUMNS[c]}.`, from: train, to: yard };
          if (have >= B[c]) return { look: needs, act: `Move the ${item}s to the train.`, from: yard, to: train };
          const up = s.bay[c + 1] ? c + 1 : c + 2, big = ITEMS[up];
          return {
            look: `${needs}${up > c + 1 ? ` It has no ${ITEMS[c + 1]}s to open.` : ''}`,
            act: `Open a ${big}. Move it to the ${COLUMNS[up - 1]}.`, from: `yard${up}`, to: `yard${up - 1}`,
          };
        }
        if (have > 9) {
          const act = `Ten ${item}s make a ${ITEMS[c + 1]}. Move them to the ${COLUMNS[c + 1]}.`;
          return { look: `Look at the ${COLUMNS[c]}. There are ${many(have, c)}.`, act, from: `yard${c}`, to: `yard${c + 1}` };
        }
      }
      // A zero is named here, because its place in the number has to be written too.
      const named = (c) => `${s.bay[c]} ${s.bay[c] === 1 ? COLUMNS[c].slice(0, -1) : COLUMNS[c]}`;
      const parts = kinds.filter((c) => s.bay.slice(c).some(Boolean)).reverse().map(named), last = parts.pop();
      const act = `Write ${parts.length ? `${parts.join(', ')} and ${last}` : last} as one number.`;
      return { look: `The yard has ${load(s.bay)}.`, act, from: null, to: null };
    }
    function help() {
      const n = nextStep(), again = hint === n.look;
      hint = n.look;
      if (!again) return { say: n.look, step: 1, from: n.from, to: null };
      told.add(n.act);
      return { say: n.act, step: 2, from: n.from, to: n.to };
    }

    // A wrong number is shown as the load it would be, next to the load that is there.
    function check(n) {
      hint = null;
      if (n === t.answer) {
        given = true;
        return { right: true, done: tidy(), say: tidy() ? `Yes. ${t.text} = ${t.answer}.` : `Yes, ${t.answer} is right. Now make the yard show it.` };
      }
      wrong++; given = false;
      if (moving()) return { right: false, done: false, say: `Not yet. The train still ${add ? 'has' : 'needs'} ${load(waiting())}.` };
      return { right: false, done: false, say: `${fmt(n)} would be ${load(digits(n))}. The yard has ${load(s.bay)}.` };
    }

    return {
      task: t, example, kinds, empty, why, amount, move, undo, now, column, help, check, tidy,
      done: () => given && tidy(),
      given: () => given,
      canUndo: () => past.length > 0,
      bay: (c) => s.bay[c], // how many are in the yard
      train: (c) => ({ n: B[c], moved: s.moved[c] }),
      swaps: (c) => s.swaps[c],
      most: (c) => (add ? A[c] + B[c] + (c ? 1 : 0) : A[c] + (c < top ? 10 : 0)), // the room this column can need
      value: () => s.bay[0] + 10 * s.bay[1] + 100 * s.bay[2],
      how: () => { const n = wrong + told.size; return n === 0 ? 'clean' : n > 2 ? 'hard' : 'fine'; },
    };
  }

  const api = { ITEMS, COLUMNS, LEVELS, exchanges, task, make, step, first, create, load };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Yard = api;
})(typeof window !== 'undefined' ? window : globalThis);
