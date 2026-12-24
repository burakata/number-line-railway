const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Questions = require('../src/questions.js');
const Explain = require('../src/explain.js');

// draw.js is a plain script of the page, so it gets the page's shared names here.
const Game = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/game/draw.js'), 'utf8'), { window: { Game }, Questions, Explain });
const label = (visual) => Game.picture(visual).match(/aria-label="([^"]*)"/)[1];
const numbers = (text) => (text.match(/−?\d+/g) || []).map((x) => Number(x.replace('−', '-')));
const time = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

// Someone who only hears the label works the answer out from it.
const HEARD = {
  clock(text) {
    const [, near, a] = text.match(/The short hand (points straight at|is just past|is halfway between|is between|is just before) (\d+)/);
    const [, marks, at] = text.match(/The long hand points to (?:(\d) small marks? past )?(\d+)/);
    const m = (Number(at) % 12) * 5 + Number(marks || 0);
    return time(near === 'is just before' ? (Number(a) + 10) % 12 + 1 : Number(a), m);
  },
  line(text) {
    const half = text.match(/The arrow is halfway between (−?\d+) and (−?\d+)$/);
    if (half) { const [a, b] = numbers(half[0]); return (a + b) / 2; }
    const [, marks, side, from] = text.match(/The arrow is (\d+) marks? to the (left|right) of (−?\d+)$/);
    return numbers(from)[0] + (side === 'left' ? -1 : 1) * Number(marks);
  },
  dots(text) {
    const rows = text.match(/(\d+) full rows? of 5/);
    return (rows ? Number(rows[1]) * 5 : 0) + (text.split(': ')[1].match(/\bdot\b/g) || []).length;
  },
  coins: (text) => numbers(text).reduce((a, b) => a + b, 0),
};

test('labels: a clock says where both hands are, as someone would see it', () => {
  const says = (h, m) => label({ type: 'clock', h, m });
  assert.equal(says(8, 5), 'A clock. The short hand is just past 8. The long hand points to 1');
  assert.equal(says(3, 0), 'A clock. The short hand points straight at 3. The long hand points to 12');
  assert.equal(says(12, 30), 'A clock. The short hand is halfway between 12 and 1. The long hand points to 6');
  assert.equal(says(6, 25), 'A clock. The short hand is between 6 and 7. The long hand points to 5');
  assert.equal(says(12, 45), 'A clock. The short hand is just before 1. The long hand points to 9');
  assert.equal(says(4, 1), 'A clock. The short hand is just past 4. The long hand points to 1 small mark past 12');
  assert.equal(says(10, 58), 'A clock. The short hand is just before 11. The long hand points to 3 small marks past 11');
});

test('labels: a number line says where it starts, its step and the mark the arrow is on', () => {
  const to20 = (at) => label({ type: 'line', min: 0, max: 20, step: 1, label: 10, at });
  assert.equal(to20(13), 'A number line from 0 to 20. The marks go up in ones. The arrow is 3 marks to the right of 10');
  assert.equal(to20(19), 'A number line from 0 to 20. The marks go up in ones. The arrow is 1 mark to the left of 20');
  assert.match(to20(15), /halfway between 10 and 20$/); assert.match(to20(10), /halfway between 0 and 20$/);
  assert.match(to20(3), /7 marks to the left of 10$/, 'not 3 marks from 0, which is the answer');
  const below = (at) => label({ type: 'line', min: -10, max: 5, step: 1, label: 5, at });
  assert.equal(below(-6), 'A number line from −10 to 5. The marks go up in ones. The arrow is 1 mark to the left of −5');
  assert.match(below(-2), /2 marks to the left of 0$/); assert.match(below(-5), /halfway between −10 and 0$/);
});

test('labels: dots are heard one by one, after the full rows', () => {
  const says = (n) => label({ type: 'dots', n });
  assert.equal(says(3), 'Dots to count: dot, dot, dot'); assert.equal(says(5), 'Dots to count: dot, dot, dot, dot, dot');
  assert.equal(says(8), 'Dots to count: 1 full row of 5, then dot, dot, dot'); assert.equal(says(20), 'Dots to count: 4 full rows of 5');
});

test('labels: every question with a picture can be answered from what is heard, and the answer itself is never said', () => {
  let x = 5; const r = () => (x = (x * 48271) % 2147483647) / 2147483647, seen = {}; // the same questions every time
  const heard = (visual, answer) => {
    const text = label(visual), key = JSON.stringify(visual), kind = seen[visual.type] = seen[visual.type] || new Map();
    assert.equal(HEARD[visual.type](text), answer, `${text} (${answer})`);
    assert.ok(typeof answer === 'number' ? !numbers(text).includes(answer) : !text.includes(answer), `${text} says ${answer}`);
    assert.ok(!kind.has(text) || kind.get(text) === key || visual.type === 'dots', `two pictures sound the same: ${text}`); kind.set(text, key);
  };
  for (const s of Questions.STATIONS) for (let stage = 0; stage < 3; stage++) for (let i = 0; i < 300; i++) {
    const q = Questions.make(s, stage, r); if (q.visual) heard(q.visual, q.answer);
  }
  assert.deepEqual(Object.keys(seen).sort(), ['clock', 'coins', 'dots', 'line']);
  for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m++) heard({ type: 'clock', h, m }, time(h, m));
  for (let at = -9; at < 0; at++) heard({ type: 'line', min: -10, max: 5, step: 1, label: 5, at }, at);
  for (const [max, by] of [[10, 5], [20, 10]]) for (let at = 1; at < max; at++) heard({ type: 'line', min: 0, max, step: 1, label: by, at }, at);
});
