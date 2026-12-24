/* Today's train. */
const assert = require('node:assert/strict');
const { open, n, Memory } = require('./open.js');

module.exports = (t) => {
  t.test("today's train: a mistake before leaving is still there at the end", async (t) => {
    const G = await open(t); await G.play('daily');
    const missed = await G.answer(false); await G.next();
    await G.phase('ask', 2); await G.answer(); await G.phase('ask', 3);
    const third = await G.text(); await G.leave();
    assert.match(await G.page.innerText('.today'), /Waiting at question 3 of 24/);
    await G.play('daily'); assert.equal(await G.text(), third, 'the same question is waiting');
    for (let i = 3; i <= 24; i++) { await G.phase('ask', i); const q = await G.answer(); if (i === 4) assert.equal(q, missed, 'the missed one comes back three later'); }
    const end = await G.results();
    assert.match(end, /23 of 24/); assert.match(end, /Look at these again/); assert.doesNotMatch(end, /No mistakes/); assert.match(end, /One question will come back tomorrow/);
    const { daily } = await G.saved(); assert.equal(daily.at, 24); assert.equal(daily.train, undefined);
  });

  t.test("today's train: reloading keeps the question, the place and the count", async (t) => {
    const G = await open(t); await G.play('daily');
    for (let i = 1; i <= 3; i++) { await G.phase('ask', i); await G.answer(); }
    await G.phase('ask', 4); const q = await G.text(), rung = await G.run(() => __run().ladder.up);
    await G.home(); await G.play('daily');
    assert.equal(await G.text(), q);
    assert.deepEqual(await G.run(() => [__run().asked, __run().right, __run().ladder.up]), [4, 3, rung]);
  });

  t.test("today's train: closed after the last answer, it can still be brought in", async (t) => {
    const G = await open(t); await G.play('daily');
    const saved = await G.saved(); Object.assign(saved.daily, { at: 24, right: 24 }); saved.daily.train.at = 24; saved.daily.train.held = null;
    await G.run((s) => localStorage.setItem('number-line-v1', s), JSON.stringify(saved));
    await G.home(); assert.match(await G.page.innerText('.today'), /Bring it in/);
    await G.page.click('.today');
    assert.match(await G.results(), /24 of 24/); assert.ok((await G.saved()).miles >= 100);
  });

  t.test("today's train: a missed fact put right comes back in another form, also after a break, and Try it lets the train wait", async (t) => {
    const know = Memory.fresh(); Memory.record(know, { question: { text: '7 × 8 = □', answer: 56, station: n('t348'), stage: 1 }, ok: false, secs: 3, pace: 5, day: Memory.dayOf() - 1 }); // missed yesterday, so it comes first
    const G = await open(t, { save: { know } }); await G.play('daily'); assert.match(await G.answer(false), /^(7 × 8|8 × 7) = □$/);
    await G.next(); for (let i = 2; i <= 5; i++) { await G.phase('ask', i); await G.answer(); }
    await G.phase('ask', 6); await G.home(); await G.play('daily'); await G.answer(); await G.phase('ask', 7);
    const [text, answer, where] = await G.run(() => [__run().q.text, __run().q.answer, document.querySelector('.where').textContent]);
    assert.match(where, /^Turn it round/); assert.match(`${text} ${answer}`, /^(56 ÷ 8 = □ 7|8 × □ = 56 7)$/);
    await G.answer(false); await G.phase('wrong'); await G.page.click('.note [data-lesson]');
    for (let i = 0; i < 2; i++) { await G.page.waitForTimeout(350); await G.page.click('#lesson [data-step]'); }
    assert.match(await G.page.innerText('#lesson .after'), /Today's train will wait for you/); await G.page.click('#lesson [data-other]');
    await G.phase('ask', 1); assert.equal(await G.run(() => __run().mode), 'practice'); await G.leave();
    assert.match(await G.page.innerText('.today'), /Waiting at question 8 of 24/); await G.play('daily'); assert.deepEqual(await G.run(() => [__run().asked, __run().right]), [8, 5]);
  });
};
