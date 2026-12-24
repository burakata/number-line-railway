/* The gem mine. */
const assert = require('node:assert/strict');
const { open, n } = require('./open.js');

module.exports = (t) => {
  t.test('mine: reading the rocks first is not speed, and the third right answer finds a shining stone', async (t) => {
    const G = await open(t, { save: { pace: 5 } }); await G.play('mine', n('t348'));
    for (let i = 1; i <= 3; i++) { await G.phase('pick'); await G.page.click('[data-rock="0"]'); await G.phase('ask', i); await G.answer(); }
    assert.deepEqual(await G.run(() => __run().found.map((g) => g.bright)), [false, false, true]);
    const s = await G.saved(); assert.equal(s.pace, 5); assert.ok(Object.values(s.know.facts).every((f) => /^3+$/.test(f.r)));
  });

  t.test('mine: a mistake put right finds a shining stone and says so', async (t) => {
    const G = await open(t); await G.play('mine', n('t348'));
    await G.page.click('[data-rock="0"]'); await G.phase('ask'); await G.answer(false); await G.next();
    for (let i = 2; i <= 3; i++) { await G.phase('pick'); await G.page.click(`[data-rock="${i - 1}"]`); await G.phase('ask', i); await G.answer(); }
    await G.phase('pick'); await G.page.click('[data-rock="0"]'); await G.phase('ask', 4);
    assert.ok(await G.run(() => __run().q.repeat)); await G.answer(); assert.match(await G.page.innerText('.found'), /You put it right!/);
    assert.equal(await G.run(() => __run().found.at(-1).bright), true);
  });

  t.test('mine: a mistake is explained there too, and the other form of the fact is no shining stone', async (t) => {
    const G = await open(t); await G.play('mine', n('t348')); const take = async (rock, asked, right = true) => { await G.phase('pick'); await G.page.click(`[data-rock="${rock}"]`); await G.phase('ask', asked); return G.answer(right); };
    await take(0, 1, false); assert.match(await G.page.innerText('.note .row'), /Choose a rock\s+Show me/); assert.equal(await G.page.locator('.ask svg').count(), 1); await G.next();
    await take(1, 2); await take(2, 3, false); await G.next(); // so that three in a row does not make the stones shine
    await take(0, 4); assert.equal(await G.run(() => __run().found.at(-1).bright), true); await take(1, 5, false); await G.next(); await take(1, 6);
    await G.phase('pick'); await G.page.click('[data-rock="0"]'); await G.phase('ask', 7);
    assert.ok(await G.run(() => __run().q.related)); await G.answer(); assert.equal(await G.run(() => __run().found.at(-1).bright), false);
  });
};
