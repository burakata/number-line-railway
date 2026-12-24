/* Playing: questions, keys and every way to play. */
const assert = require('node:assert/strict');
const { open, n, SIZES } = require('./open.js');

module.exports = (t) => {
  t.test('tips: adding fractions explains adding fractions', async (t) => {
    const G = await open(t); await G.play('practice', n('frac3'));
    for (let i = 1; i <= 4; i++) { await G.phase('ask', i); await G.answer(); }
    await G.phase('ask', 5); assert.match(await G.answer(false), /\} \+ \{/);
    assert.match(await G.page.innerText('.note .tip'), /same size, so add the top numbers/);
  });

  t.test('measuring: a right pick from four is not counted as quick', async (t) => {
    const G = await open(t); await G.play('clear', n('t348')); await G.answer();
    const { facts } = (await G.saved()).know; assert.deepEqual(Object.values(facts).map((f) => [f.r, f.good]), [['3', 0]]);
  });

  t.test('clock: shown on each rock, written with a colon, and half a time is not marked wrong', async (t) => {
    const G = await open(t); await G.play('mine', n('time'));
    const clocks = await G.run(() => [...document.querySelectorAll('.rocks button svg')].map((x) => x.getAttribute('aria-label')));
    assert.equal(clocks.length, 3); assert.equal(new Set(clocks).size, 3, 'told apart by ear too'); for (const text of clocks) assert.match(text, /^A clock\. The short hand .+\. The long hand points to /);
    await G.page.click('[data-rock="1"]'); await G.phase('ask');
    assert.equal(await G.page.textContent('#live'), `${clocks[1]}. The time is what`);
    await G.page.keyboard.press('3'); await G.page.keyboard.press('Enter');
    assert.match(await G.page.innerText('.note'), /minutes too/); assert.equal(await G.run(() => __run().phase), 'ask');
    await G.page.keyboard.press('Backspace'); await G.answer(); assert.equal(await G.run(() => __run().right), 1);
  });

  t.test('rocks: sums are read out in whole words, with their gap, their fraction and their minus', async (t) => {
    for (const [id, first] of [['frac3', /^Small rock: 1\/\d+ of \d+\. $/], ['bonds10', /^Small rock: \d \+ what = 10\. $/], ['below0', /^Small rock: $/], ['coins', /^Small rock: $/]]) {
      const G = await open(t, { save: { year: Math.floor(n(id) / 6) } }); await G.play('mine', n(id));
      const rocks = await G.run(() => __run().mine.slots.map((s, i) => { const b = document.querySelector(`[data-rock="${i}"]`), sum = b.querySelector('b'); return [b.querySelector('.sr').textContent, !sum || sum.getAttribute('aria-hidden') === 'true']; }));
      assert.equal(new Set(rocks.map(([said]) => said)).size, 3); assert.match(rocks[0][0], first); assert.ok(rocks.every(([, once]) => once), 'read once, not twice');
      if (id === 'below0') assert.match(rocks[2][0], /^Big rock: minus \d \+ \d+\. $/);
      if (id === 'coins') { await G.page.click('[data-rock="0"]'); await G.phase('ask'); assert.match(await G.page.textContent('#live'), /^Coins: \d+p, \d+p\. what p altogether$/); }
    }
  });

  t.test('keypad: only the keys a topic can need, and the digits stay where they are', async (t) => {
    const at = {};
    for (const [year, id, want] of [[2, 't348', 0], [3, 'below0', '−'], [3, 'tenths', '.'], [2, 'time', ':']]) {
      const G = await open(t, { save: { year } }); await G.play('practice', n(id));
      const keys = await G.run(() => { // each key with its column and row
        const all = [...document.querySelectorAll('#pad [data-key]')].map((b) => [b.dataset.key, b.getBoundingClientRect()]), rank = (side, r) => [...new Set(all.map(([, q]) => Math.round(q[side])))].sort((a, b) => a - b).indexOf(Math.round(r[side]));
        return all.map(([k, r]) => [k, `column ${rank('x', r)}, row ${rank('y', r)}`]);
      });
      assert.deepEqual(keys.map(([k]) => k).filter((k) => /[−.:]/.test(k)), want ? [want] : [], id);
      for (const [k, where] of keys) if (/^\d$|Enter/.test(k)) assert.equal(at[k] = at[k] || where, where, `${id}: ${k}`);
    }
  });

  t.test('every way to play starts, takes a right answer and notices a wrong one', async (t) => {
    const G = await open(t);
    for (const mode of ['express', 'race', 'last', 'practice', 'check', 'daily', 'clear', 'mine', 'dig']) {
      await G.play(mode); const dig = mode === 'mine' || mode === 'dig';
      if (dig) { await G.page.click('[data-rock="1"]'); await G.phase('ask'); }
      await G.answer(); assert.equal(await G.run(() => __run().right), 1, mode);
      if (dig) { await G.phase('pick'); await G.page.click('[data-rock="0"]'); }
      await G.phase('ask', 2); await G.answer(false); assert.equal(await G.run(() => __run().misses.length), 1, mode);
      await G.leave();
    }
  });

  for (const size of SIZES) t.test(`every answer key fits on a ${size.join(' by ')} screen`, async (t) => {
    const G = await open(t, { size });
    const fits = async (what) => {
      const [low, right, wide] = await G.run(() => { const b = [...document.querySelectorAll('#pad button, .note .go')].filter((x) => x.offsetParent).map((x) => x.getBoundingClientRect()); return [Math.max(...b.map((r) => r.bottom)), Math.max(...b.map((r) => r.right)), document.documentElement.scrollWidth]; });
      assert.ok(low <= size[1] && right <= size[0] && wide <= size[0], `${what}: down to ${Math.round(low)}, across to ${Math.round(right)}, page ${wide} wide`);
    };
    for (const mode of ['express', 'race', 'check', 'clear', 'daily']) { await G.play(mode); await fits(mode); if (mode === 'daily') { await G.answer(false); await fits('after a mistake'); } await G.leave(); }
    await G.play('mine', n('time')); await fits('rocks'); await G.page.click('[data-rock="2"]'); await G.phase('ask'); await fits('clock'); await G.answer(false); await fits('clock, after a mistake');
  });
};
