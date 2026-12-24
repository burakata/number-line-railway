const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Q = require('../src/questions.js');
const M = require('../src/memory.js');
const G = require('../src/gems.js');
const S = require('../src/save.js');

const { KEY } = S, WHO = 'number-line-players';
const copyOf = (v) => JSON.parse(JSON.stringify(v));

// A browser's storage. room: characters it holds, names included. A write that does not fit throws and changes nothing, as in a real one.
function storage(start = {}, room = Infinity) {
  const map = new Map(Object.entries(start).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)]));
  const size = () => [...map].reduce((n, [k, v]) => n + k.length + v.length, 0);
  return { map, room, writes: [], size, get length() { return map.size; },
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) {
      const old = map.has(k) ? k.length + map.get(k).length : 0;
      if (size() - old + k.length + v.length > this.room) throw Object.assign(new Error('full'), { name: 'QuotaExceededError' });
      map.set(k, String(v)); this.writes.push(k);
    },
    removeItem(k) { map.delete(k); this.writes.push(k); } };
}
const book = (box) => S.open(() => box);
const all = (box) => Object.fromEntries(box.map);

// How the game reads its save today (23 December 2026), before there were players. It must find a good save whatever has happened here.
function before(box) {
  const fresh = () => ({ year: null, here: {}, open: {}, met: false, stamps: {}, miles: 0, train: 'pip', best: {}, pick: {}, pace: 5, sound: true,
    know: M.fresh(), daily: { day: 0, at: 0, right: 0 }, gems: {} });
  const s = { ...fresh(), ...JSON.parse(box.getItem(KEY)) };
  if (s.reached) {
    for (const n of Object.values(s.reached)) for (let i = n - (n % 6 || 6); i < n; i++) s.open[Q.STATIONS[i].id] = true;
    delete s.reached;
  }
  return s;
}

// Made-up progress, answered through the real memory so that it holds what a real save holds.
function played(miles, day, more = {}) {
  const s = { ...S.fresh(), year: 2, met: true, miles, ...more }; let seed = miles + day;
  const r = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  for (const st of Q.STATIONS) for (let stage = 0; stage < 3; stage++) for (let d = 3; d >= 0; d--) {
    const question = Q.make(st, stage, r);
    M.record(s.know, { question, ok: r() < 0.8, secs: r() * 12, pace: st.pace, day: day - d, sure: r() < 0.8 });
  }
  s.open = { t2510: true, t348: true }; s.here = { 1: 20, 2: 40 }; s.stamps = { t348: 9 }; s.pick = { 2: [12, 13] }; s.pace = 4.25;
  s.best = { express2: 41, check2: 22, check: 20, race2: 3, coal: 14, cart: 9 }; s.gems = { ruby: { n: 2, bright: true }, amber: { n: 7, bright: false } };
  return s;
}
const MADE = '2026-12-20T10:00:00.000Z';
const file = (save, more = {}) => JSON.stringify({ game: 'number-line', format: 1, made: MADE, players: [{ picture: 'bell', save }], ...more });

/* ---------- The save that is there today ---------- */
test('the one save of today is the first player, with nothing lost and nothing written', () => {
  const save = played(640, 100), box = storage({ [KEY]: save }), b = book(box);
  assert.deepEqual(b.load(), { save: copyOf(save), damaged: false });
  assert.deepEqual(b.players().map((p) => [p.picture, p.now, p.sum.miles, p.sum.stations, p.sum.stones, p.sum.last]), [['engine', true, 640, 2, 2, 100]]);
  assert.deepEqual(box.writes, []);
  assert.deepEqual(b.store({ ...save, miles: 650 }), { ok: true });
  assert.deepEqual([...box.map.keys()], [KEY], 'a family with one child has the same one key as before');
});

test('what this version does not know in a save from this browser is kept', () => {
  const box = storage({ [KEY]: { ...played(10, 5), best: { goods2: 7 }, colour: 'red' } }), { save } = book(box).load();
  assert.equal(save.colour, 'red'); assert.equal(save.best.goods2, 7);
});

test('older saves load: stations reached, no stones, no memory, nothing at all', () => {
  const box = storage({ [KEY]: { year: 1, reached: { 1: 9, 2: 18 }, miles: 5 } }), { save } = book(box).load();
  assert.deepEqual(Object.keys(save.open), ['bonds20', 't2510', 'add100', 't348', 'd348', 'bonds100', 'three', 'time', 'frac3']);
  assert.deepEqual(save.open, before(box).open);
  assert.equal(save.reached, undefined); assert.deepEqual(save.gems, {}); assert.deepEqual(save.know, M.fresh()); assert.equal(save.miles, 5);
  assert.deepEqual(book(storage()).load(), { save: S.fresh(), damaged: false });
  assert.equal(book(storage({ [KEY]: '{"year":2,' })).load().damaged, true);
  const odd = book(storage({ [KEY]: { year: 'x', know: { facts: [] }, gems: null, miles: '3', reached: { 1: 1e9 }, open: 4 } })).load().save;
  assert.deepEqual(odd, S.fresh(), 'a part of the wrong kind starts again instead of stopping the game');
});

test('the Goods Yard: a save from before it opens at the first level, and a yard that cannot be starts again', () => {
  const { yard, ...older } = played(640, 100), box = storage({ [KEY]: older }), was = all(box), { save } = book(box).load();
  assert.deepEqual(save, { ...copyOf(older), yard: { level: 0, good: 0, hard: 0 } }); assert.deepEqual(all(box), was, 'opening writes nothing');
  for (const yard of [{}, { level: 99 }, { level: 2, good: 'x', hard: 0 }]) assert.deepEqual(book(storage({ [KEY]: { ...older, yard } })).load().save.yard, S.fresh().yard);
  assert.equal(S.sum({ ...S.fresh(), yard: { level: 0, good: 1, hard: 0 } }).blank, false, 'a player with only yard work has something to lose');
});

test('the Goods Yard: the level is in a copy, and two windows do not take it from each other', () => {
  const yard = { level: 3, good: 2, hard: 0 }, box = storage({ [KEY]: { ...played(640, 100), yard } }), one = book(box), two = book(box), f = S.read(one.copy().text);
  assert.deepEqual([f.left, f.players[0].save.yard], [0, yard]);
  const older = two.load().save, mine = one.load().save; one.store({ ...mine, yard: { level: 4, good: 0, hard: 0 } });
  assert.deepEqual(two.store({ ...older, sound: false }), { ok: true, newer: true }); assert.deepEqual(two.newer().save.yard, { level: 4, good: 0, hard: 0 });
  assert.equal(two.store({ ...older, yard: { level: 3, good: 0, hard: 1 } }).ok, true); one.store({ ...one.load().save, miles: 700 });
  assert.equal(two.store({ ...older, yard: { level: 2, good: 0, hard: 0 } }).why, 'both', 'yard work on both sides is never written over');
});

test('the game as it was finds the first player and can play on, whatever has been done with players', () => {
  const box = storage({ [KEY]: played(640, 100) }), b = book(box), miles = () => before(box).miles;
  b.add('bell'); b.choose('bell'); b.store(played(90, 101)); assert.equal(miles(), 640);
  b.change('engine', 'clock'); assert.equal(miles(), 640);
  const old = before(box); old.miles = 700; box.setItem(KEY, JSON.stringify(old)); // it plays on and saves in its own way
  const again = book(box);
  assert.deepEqual(again.players().map((p) => [p.picture, p.sum.miles]), [['clock', 700], ['bell', 90]]);
  assert.equal(again.now, 'bell'); assert.equal(again.load().save.miles, 90);
  again.remove('clock', 'clock'); assert.equal(miles(), 90, 'the next player moves to the first place');
  again.putBack(again.compare(S.read(file(played(33, 90)))), { bell: 'replace' }); assert.equal(miles(), 33);
  assert.deepEqual(Object.keys(before(box)).sort(), Object.keys(S.fresh()).sort());
});

/* ---------- Players ---------- */
test('up to four players, each with one picture and progress of their own', () => {
  const box = storage({ [KEY]: played(640, 100) }), b = book(box);
  assert.equal(S.PICTURES.length, 8); assert.equal(b.free().length, 7);
  assert.deepEqual(b.add('lantern'), { ok: true }); assert.equal(b.now, 'engine', 'adding does not choose');
  assert.equal(b.add('lantern').why, 'picture'); assert.equal(b.add('engine').why, 'picture'); assert.equal(b.add('__proto__').why, 'picture');
  const got = b.choose('lantern'); assert.deepEqual(got.save, S.fresh()); assert.deepEqual(got.kept, { ok: true });
  b.store({ ...got.save, miles: 12 }); assert.equal(b.choose('engine').save.miles, 640); assert.equal(b.choose('lantern').save.miles, 12);
  b.add('bell'); b.add('clock'); assert.equal(b.add('ticket').why, 'many'); assert.equal(b.players().length, 4);
  assert.equal(book(box).now, 'lantern', 'who played last is remembered'); assert.equal(b.choose('ticket').why, 'gone');
});

test('a player is removed only by typing the name of the picture, and never the last one', () => {
  const box = storage({ [KEY]: played(640, 100) }), b = book(box);
  assert.equal(b.remove('engine', 'engine').why, 'only');
  b.add('bell'); b.choose('bell'); b.store(played(90, 101)); const full = JSON.stringify(all(box));
  for (const typed of [undefined, null, true, '', 'yes', 'engine', 'bel']) assert.equal(b.remove('bell', typed).why, 'sure');
  assert.equal(JSON.stringify(all(box)), full);
  assert.deepEqual(b.remove('bell', ' Bell '), { ok: true });
  assert.deepEqual([...box.map.keys()].sort(), [WHO, KEY].sort()); assert.equal(b.now, 'engine'); assert.equal(b.load().save.miles, 640);
});

test('two windows: each saves its own player, and a player removed elsewhere is not brought back', () => {
  const box = storage({ [KEY]: played(640, 100) }), one = book(box); one.add('bell');
  const two = book(box); two.choose('bell'); two.store(played(90, 101));
  one.store(played(650, 101)); assert.deepEqual(one.players().map((p) => p.sum.miles), [650, 90]);
  two.remove('engine', 'engine'); const now = JSON.stringify(all(box));
  assert.equal(one.store(played(660, 102)).why, 'gone'); assert.equal(JSON.stringify(all(box)), now); assert.equal(before(box).miles, 90);
});

/* ---------- The same player in two windows ---------- */
// Two windows of the game, both opened on the same progress. Each keeps its own save in hand, as the page does.
function windows(start = { [KEY]: played(640, 100) }) {
  const box = storage(start), one = book(box), two = book(box);
  return { box, one, two, a: one.load().save, b: two.load().save, kept: () => JSON.parse(box.getItem(KEY)) };
}
const answered = (save) => { save.know.days[101] = { asked: 1, right: 1 }; save.daily = { day: 101, at: 1, right: 1 }; save.miles += 9; return save; };

test('an old window that only changes the sound keeps the newer progress', () => {
  const { one, two, a, b, kept } = windows(); one.store(answered(a));
  b.sound = false; const got = two.store(b);
  assert.deepEqual(got, { ok: true, newer: true });
  assert.deepEqual(kept(), copyOf({ ...a, sound: false }));
  assert.deepEqual(two.newer().save, kept(), 'and the old window can take it up');
  assert.equal(two.newer(), null, 'once'); assert.deepEqual(two.store({ ...kept(), miles: 700 }), { ok: true }); assert.equal(kept().miles, 700);
});

test('a window with nothing in play takes up what is newer, and nothing when nothing is', () => {
  const { box, one, two, a } = windows(); assert.equal(two.newer(), null); assert.deepEqual(box.writes, []);
  one.store(answered(a)); assert.equal(one.newer(), null, 'its own'); assert.deepEqual(two.newer().save, copyOf(a));
  box.map.clear(); assert.equal(two.newer(), null, 'a browser that was cleared has nothing newer');
  assert.deepEqual(two.store(a), { ok: true }); assert.equal(before(box).miles, a.miles, 'so this window saves it again');
});

test('play in both windows is never settled in silence, and a copy holds the one that could not be kept', () => {
  const { box, one, two, a, b, kept } = windows(); one.store(answered(a)); const was = all(box);
  b.miles += 30; b.sound = false;
  for (let i = 0; i < 2; i++) { const got = two.store(b); assert.equal(got.why, 'both'); assert.match(got.say, /another window/); }
  assert.deepEqual(all(box), was, 'nothing is written');
  assert.equal(S.read(two.copy(['engine'], { live: b }).text).players[0].save.miles, 670); assert.equal(kept().miles, 649);
  const save = two.load().save; save.miles++; assert.deepEqual(two.store(save), { ok: true }, 'after taking up the newer one it saves again');
});

test('a setting changed in another window is taken over by the one that plays', () => {
  const { one, two, a, b, kept } = windows(); one.store({ ...a, sound: false, train: 'buttercup' });
  const got = two.store(answered(b)); assert.deepEqual(got, { ok: true, take: { sound: false, train: 'buttercup' } });
  assert.deepEqual(kept(), copyOf({ ...b, sound: false, train: 'buttercup' }));
  Object.assign(b, got.take, { miles: 700 }); assert.deepEqual(two.store(b), { ok: true }); assert.equal(kept().sound, false);
});

test('two players in two windows never disturb each other', () => {
  const { box, one, two, a } = windows(); one.add('bell'); const bell = two.choose('bell').save;
  for (let i = 0; i < 3; i++) { a.miles++; bell.miles++; assert.deepEqual([one.store(a), two.store(bell), one.newer(), two.newer()], [{ ok: true }, { ok: true }, null, null]); }
  assert.deepEqual([before(box).miles, one.players().map((p) => p.sum.miles)], [643, [643, 3]]);
});

test('a window left open while a copy is put back does not write over it', () => {
  const { one, two, b, kept } = windows(); one.putBack(one.compare(S.read(JSON.stringify({ ...JSON.parse(file(played(500, 95))), players: [{ picture: 'engine', save: played(500, 95) }] }))), { engine: 'replace' });
  b.sound = false; assert.equal(two.store(b).newer, true); assert.equal(kept().miles, 500); assert.equal(kept().sound, false);
  const again = windows(); again.one.putBack(again.one.compare(S.read(JSON.stringify({ ...JSON.parse(file({})), players: [{ picture: 'engine', save: played(500, 95) }] }))), { engine: 'replace' });
  assert.equal(again.two.store(answered(again.b)).why, 'both'); assert.equal(again.kept().miles, 500);
});

test('a window left open follows its player to another picture, and says so when the player is gone', () => {
  for (const mine of ['engine', 'bell']) { // the first player and one with a key of their own
    const { box, one, two } = windows(); one.add('bell'); two.choose('bell'); two.store(played(90, 100)); two.choose(mine); const save = two.load().save;
    one.change(mine, 'clock'); assert.deepEqual(two.newer().save, save); assert.equal(two.now, 'clock'); assert.equal(two.newer(), null);
    save.miles += 5; assert.deepEqual(two.store(save), { ok: true }); assert.equal(one.players().find((p) => p.picture === 'clock').sum.miles, mine === 'bell' ? 95 : 645);
    const was = all(box); one.change('clock', 'ticket'); const now = all(box); save.miles += 5; assert.notDeepEqual(now, was);
    assert.deepEqual(two.store(save), { ok: true }, 'also in the middle of a game'); assert.equal(two.now, 'ticket');
  }
  const { one, two, b } = windows(); one.add('bell'); one.remove('engine', 'engine');
  assert.equal(two.store(answered(b)).why, 'gone'); const got = two.newer(); assert.equal(got.gone, true); assert.equal(two.now, 'bell'); assert.equal(got.save.miles, 0);
});

test('a new player is never taken for one who has gone, though both have done nothing', () => {
  const { one, two } = windows({}); one.store(S.fresh()); two.load(); one.add('bell'); one.remove('engine', 'engine');
  assert.equal(two.store(answered(S.fresh())).why, 'gone'); assert.equal(one.players()[0].sum.miles, 0);
});

/* ---------- When saving fails ---------- */
test('a full storage says so, and the last good save is still there', () => {
  const box = storage({ [KEY]: played(640, 100) }), b = book(box), good = box.getItem(KEY); box.room = box.size();
  const got = b.store(played(700, 100, { colour: 'x'.repeat(9000) }));
  assert.equal(got.ok, false); assert.equal(got.why, 'full'); assert.match(got.say, /no room/); assert.equal(box.getItem(KEY), good);
  box.room = Infinity; assert.deepEqual(b.store(played(700, 100)), { ok: true }, 'it can work again later');
});

test('blocked and private storage: the game still opens, and saving says it did not work', () => {
  const throws = () => { throw Object.assign(new Error('no'), { name: 'SecurityError' }); };
  for (const give of [throws, null, undefined, () => null, { getItem: throws, setItem: throws, removeItem: throws }, storage({}, 0),
    { getItem: () => null, setItem() {}, removeItem() {}, length: 0 }]) { // the last one forgets without saying so
    const b = S.open(give);
    assert.deepEqual(b.load().save, S.fresh()); assert.equal(b.players().length, 1);
    assert.equal(b.store(played(5, 5)).why, 'blocked'); assert.equal(b.add('bell').ok, false);
    assert.equal(S.read(b.copy(null, { live: played(5, 5) }).text).players[0].sum.miles, 5, 'what is being played can still go into a file');
  }
});

test('changes in several steps are done whole or not at all, wherever they fail', () => {
  const begin = () => {
    const box = storage({ [KEY]: played(640, 100) }), b = book(box);
    b.add('bell'); b.choose('bell'); b.store(played(90, 101)); return { box, b };
  };
  const copy = begin().b.copy().text;
  const jobs = { add: (b) => b.add('clock'), change: (b) => b.change('bell', 'clock'),
    first: (b) => b.remove('engine', 'engine'), other: (b) => b.remove('bell', 'bell'),
    back: (b) => b.putBack(b.compare(S.read(copy)), { engine: 'add', bell: 'replace' }) };
  for (const [name, job] of Object.entries(jobs)) for (let fail = 1, failed = true; failed; fail++) {
    const { box, b } = begin(), was = all(box); let left = fail;
    const once = (f) => function (...a) { if (--left === 0) throw new Error('broken'); return f.apply(this, a); };
    const { setItem, removeItem } = box; box.setItem = once(setItem); box.removeItem = once(removeItem);
    const got = job(b); failed = left <= 0;
    assert.equal(got.ok, !failed, `${name} ${fail}`);
    if (failed) { assert.deepEqual(all(box), was, `${name} ${fail}`); assert.equal(b.now, 'bell'); }
    assert.ok(before(box).miles > 0);
  }
});

/* ---------- A copy in a file ---------- */
test('a copy holds everything the game saves, except the questions of a train that is half way', () => {
  const save = played(640, 100), box = storage({ [KEY]: save }), b = book(box); b.add('bell');
  const c = b.copy(null, { date: new Date(2026, 11, 23, 0, 30) });
  assert.equal(c.name, 'number-line-2026-12-23.json'); assert.deepEqual(c.wrong, []);
  assert.equal(b.copy(['bell'], { date: new Date(2026, 11, 23) }).name, 'number-line-bell-2026-12-23.json');
  const f = S.read(c.text); assert.equal(f.ok, true); assert.equal(f.left, 0);
  assert.deepEqual(f.players.map((p) => p.picture), ['engine', 'bell']); assert.deepEqual(f.players[0].save, copyOf(save));
  assert.ok(c.text.length < S.LIMIT / 20);
  const d = M.createDaily(save.know, { day: 100, year: 2, ladder: Q.createLadder(40) }); d.next();
  const half = { ...save, daily: { day: 100, year: 2, at: 9, right: 7, miles: 30, opened: [12], place: '<b>', here: 40, ladder: {},
    misses: [{ full: '<img>' }], train: d.state(false) } };
  assert.deepEqual(S.check(half).save.daily, { day: 100, year: 2, at: 9, right: 7, miles: 30, opened: [12] });
  const daily = S.check({ ...half, daily: { ...half.daily, at: 24, right: 24 } }).save.daily; // answered, not yet arrived
  assert.deepEqual([daily.at, daily.right], [23, 23]);
  assert.equal(S.check({ ...half, daily: { day: 100, at: 24, right: 20 } }).save.daily.at, 24);
});

// When the game starts to save something new, this fails until save.js knows it, so that copies never leave it out in silence.
test('every part of the save and every best score in the game is known here', () => {
  const parts = path.join(__dirname, '../src/game'), game = fs.readdirSync(parts).map((f) => fs.readFileSync(path.join(parts, f), 'utf8')).join('\n');
  assert.match(game, /Save\.open\(/); assert.match(game, /\.best\['clear' \+ y\]/);
  const used = new Set([...game.matchAll(/state\.save\.([a-z]\w*)/g)].map((m) => m[1]));
  for (const k of used) assert.ok(k in S.fresh() || ['reached'].includes(k), `save.${k}`);
  for (const [, m] of game.matchAll(/save\.best\['(\w+)' \+ y\]/g)) assert.ok(S.BEST.includes(m + 0), m);
  const scene = fs.readFileSync(path.join(__dirname, '../src/scene.js'), 'utf8').match(/const TRAINS = \[([\s\S]*?)\n {2}\];/)[1];
  assert.deepEqual([...scene.matchAll(/id: '(\w+)'/g)].map((m) => m[1]), S.TRAINS);
});

test('a file that is wrong or damaged is refused in plain words', () => {
  const good = played(640, 100), why = (text) => S.read(text).why, whole = file(good);
  assert.equal(S.read(whole).ok, true); assert.equal(S.read('\uFEFF' + whole).ok, true);
  for (const t of ['', '  ', undefined, null, 7]) assert.equal(why(t), 'empty');
  assert.equal(why('x'.repeat(S.LIMIT + 1)), 'big');
  for (const t of ['hello', '[]', 'null', '5', '{}', '{"game":"chess"}', JSON.stringify(good), '['.repeat(500000)]) assert.equal(why(t), 'other');
  assert.equal(why(whole.slice(0, 900)), 'cut'); assert.equal(why(file(good, { format: 2 })), 'newer');
  for (const more of [{ format: 0 }, { format: '1' }, { made: 'yesterday' }, { made: '2026-99-99T10:00:00.000Z' }, { made: 5 },
    { players: {} }, { players: [] }, { players: [null] }, { players: [{ picture: 'engine' }] },
    { players: [{ picture: '<img>', save: good }] }, { players: Array(2).fill({ picture: 'bell', save: good }) },
    { players: Array(5).fill({ picture: 'bell', save: good }) }]) assert.equal(why(file(good, more)), 'damaged', JSON.stringify(more).slice(0, 60));
  const odd = { ...good, miles: -4, gems: { ruby: { n: 0, bright: true } } };
  assert.equal(S.read(file(odd)).say, 'This copy is damaged. It cannot be right about the miles and the stones.');
});

test('every value of a file is checked', () => {
  const fact = (F) => ({ facts: { x6x7: F } }), daily = (more) => ({ day: 1, at: 0, right: 0, ...more });
  const bad = {
    year: [6, -1, 1.5, '2', {}], here: [[], { 2: 0 }, { 2: 54 }, { 2: '40' }, { 2: null }], open: [[], { t348: 1 }, { t348: 'true' }], met: [1, 'yes'],
    stamps: [{ t348: 11 }, { t348: -1 }, 5], miles: ['640', -1, 1e9, null, [1]], train: [5, {}, null], best: [{ coal: '9' }, { coal: -1 }, { coal: 1e12 }, []],
    pick: [{ 2: 12 }, { 2: [11] }, { 2: [12, 12] }, { 2: ['12'] }, []], pace: ['5', -1, 61], sound: [0],
    gems: [{ ruby: 3 }, { ruby: { n: 1 } }, { ruby: { n: 1.5, bright: true } }, { ruby: { n: 1, bright: 1 } }, []],
    know: [[], 4, { facts: [] }, fact({ r: '4' }), fact({ r: '' }), fact({ r: '2222222' }), fact({ r: 22 }), fact({ r: '2', box: 1 }),
      fact({ r: '2', box: 5, due: 9 }), fact({ r: '2', got: 1e9 }), fact({ r: '2', tap: 'x' }), { topics: { t348: { r: '2', n: -1 } } },
      { topics: { t348: { r: '2', quick: 1.5 } } }, { topics: { t348: { r: '2', rightOn: '5' } } },
      { topics: { t348: 'x' } }, { days: { 5: { asked: 1, right: 2 } } }, { days: { 5: { asked: 1 } } }, { days: 5 }],
    daily: [5, {}, daily({ at: 25 }), daily({ at: 3, right: 4 }), daily({ day: -1 }), daily({ opened: [36] }), daily({ opened: 'x' }), daily({ miles: '<b>' })],
    yard: [3, [], {}, { level: 1 }, { level: 6, good: 0, hard: 0 }, { level: '1', good: 0, hard: 0 }, { level: 1, good: 3, hard: 0 }, { level: 1, good: 0, hard: 2 }],
  };
  assert.deepEqual(Object.keys(bad).sort(), Object.keys(S.fresh()).sort());
  for (const [part, values] of Object.entries(bad)) for (const v of values) {
    const got = S.check(JSON.parse(JSON.stringify({ ...S.fresh(), [part]: v })));
    assert.deepEqual(got.wrong, [part], `${part}: ${JSON.stringify(v)}`);
    assert.deepEqual(S.check(got.save), { save: got.save, wrong: [], left: 0 }, 'what is left can be used');
  }
});

test('unknown and surprising names in a file are left out and counted, and touch nothing', () => {
  const text = file({}).replace('"save":{}', `"save":{"miles":7,"__proto__":{"miles":9,"evil":1},"constructor":{"prototype":{"evil":1}},"toString":1,
    "extra":[1],"open":{"__proto__":true,"constructor":true,"moon":true,"t348":true},"best":{"toString":4,"goods9":3},"train":"rocket",
    "gems":{"__proto__":{"n":1,"bright":true},"kryptonite":{"n":1,"bright":true}},"know":{"__proto__":{"evil":1},"facts":{"__proto__":{"r":"2"},
    "x13x2":{"r":"2"},"x7x6":{"r":"2"},"s:constructor:0":{"r":"2"},"x6x7":{"r":"2","__proto__":{"evil":1},"html":"<img>"}},
    "topics":{},"days":{"01":{"asked":1,"right":1}}}}`);
  const f = S.read(text), { save } = f.players[0];
  assert.equal(f.ok, true); assert.ok(f.left >= 15, String(f.left));
  const want = S.fresh(); want.miles = 7; want.open = { t348: true }; want.know.facts = { x6x7: { r: '2' } };
  assert.deepEqual(save, want); for (const o of [{}, save, save.know.facts.x6x7]) assert.equal(o.evil, undefined);
  for (const o of [save, save.open, save.gems, save.know, save.know.facts, save.know.facts.x6x7]) assert.equal(Object.getPrototypeOf(o), Object.prototype);
  assert.ok(!JSON.stringify(save).includes('<'));
});

test('a file may hold the older shape of a save', () => {
  const { players } = S.read(file({ year: 1, reached: { 1: 8 }, miles: 5 }));
  assert.deepEqual(players[0].save.open, { bonds20: true, t2510: true }); assert.equal(S.read(file({ reached: { 1: -5, 2: 1e9 } })).ok, true);
});

/* ---------- Putting it back ---------- */
test('nothing is replaced before a parent has seen both sides, and chosen', () => {
  const box = storage({ [KEY]: played(640, 100) }), b = book(box); b.change('engine', 'bell'); const was = all(box);
  const f = S.read(file(played(500, 95))), plan = b.compare(f), [p] = plan.players;
  assert.deepEqual([p.picture, p.file.miles, p.here.miles, p.file.stations, p.here.stones, p.newer, p.same], ['bell', 500, 640, 2, 2, 'here', false]);
  assert.deepEqual(p.can, ['replace', 'add']); assert.equal(plan.made, MADE);
  for (const unseen of [f, copyOf(plan), undefined]) assert.equal(b.putBack(unseen, { bell: 'replace' }).why, 'unseen');
  assert.equal(b.putBack(plan, {}).why, 'none');
  assert.deepEqual(all(box), was);
  b.store(played(641, 100)); assert.equal(b.putBack(plan, { bell: 'replace' }).why, 'changed');
  assert.equal(b.load().save.miles, 641, 'progress made since then is safe');
  assert.deepEqual(b.putBack(b.compare(f), { bell: 'replace' }), { ok: true, added: [] }); assert.deepEqual(b.load().save, f.players[0].save);
});

test('which one is newer: by the last day played, and not said when it cannot be known', () => {
  const day = (here, there) => { const b = book(storage({ [KEY]: here })); b.change('engine', 'bell'); return b.compare(S.read(file(there))).players[0]; };
  assert.equal(day(played(1, 100), played(1, 101)).newer, 'file'); assert.equal(day(played(1, 100), played(1, 99)).newer, 'here');
  assert.equal(day(played(1, 100), played(2, 100)).newer, null); assert.equal(day({ miles: 5 }, played(2, 100)).newer, null);
  const save = played(640, 100); assert.equal(day(save, save).same, true);
});

test('both can be kept: the one from the file comes in with another picture if its own is taken', () => {
  const box = storage({ [KEY]: played(640, 100) }), b = book(box); b.change('engine', 'bell');
  const got = b.putBack(b.compare(S.read(file(played(500, 95)))), { bell: 'add' });
  assert.deepEqual(got, { ok: true, added: [{ from: 'bell', picture: 'engine' }] });
  assert.deepEqual(b.players().map((p) => [p.picture, p.sum.miles, p.now]), [['bell', 640, true], ['engine', 500, false]]);
  b.add('clock'); b.add('ticket');
  const plan = b.compare(S.read(file(played(1, 90))));
  assert.deepEqual(plan.players[0].can, ['replace']); assert.equal(b.putBack(plan, { bell: 'add' }).why, 'many');
});

test('after the browser has lost everything, a copy brings every player back as they were', () => {
  const box = storage({ [KEY]: played(640, 100) }), b = book(box); b.change('engine', 'clock'); b.add('bell'); b.choose('bell'); b.store(played(90, 101));
  const empty = storage(), c = book(empty), plan = c.compare(S.read(b.copy().text));
  assert.deepEqual(plan.players.map((p) => [p.picture, p.here, p.can]), [['clock', null, ['add']], ['bell', null, ['add']]]);
  assert.equal(c.putBack(plan, { clock: 'add', bell: 'add' }).ok, true);
  assert.deepEqual(c.players().map((p) => [p.picture, p.sum.miles, p.now]), [['clock', 640, true], ['bell', 90, false]]);
  assert.equal(before(empty).miles, 640);
});
