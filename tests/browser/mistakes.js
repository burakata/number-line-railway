/* After a mistake, and Show me. */
const assert = require('node:assert/strict');
const { open, n, SIZES, Memory } = require('./open.js');

module.exports = (t) => {
  // Some tips and pictures are bigger than others, so one question per screen is not enough.
  for (const size of SIZES) t.test(`Next question fits on a ${size.join(' by ')} screen after a mistake in any topic, and so does every step of Show me`, async (t) => {
    const G = await open(t, { size, wait: 20000 }); await G.run(() => document.fonts.ready.then(() => true));
    await G.play('mine', n('time')); await G.page.click('[data-rock="0"]'); await G.phase('ask'); await G.answer(false); // Show me says the most when it is opened there
    assert.deepEqual(await G.run(async ([w, h]) => {
      const out = [], b = document.querySelector('.note [data-lesson]'), d = document.querySelector('#lesson'), now = performance.now.bind(performance); let tick = 0;
      performance.now = () => (tick += 1000); // as if a second went by between two taps
      const missed = __run().q, any = Questions.STATIONS.flatMap((s) => Explain.examples(s.n).map((L) => [s, L]));
      for (const [s, L] of any) { // each example there is, opened as if its topic had just been missed
        Explain.lesson = () => L; b.dataset.lesson = s.n; b.click();
        for (let step = 1; step <= 3; step++) {
          const all = [...d.querySelectorAll('button, .see > .on svg, li.now')].map((x) => x.getBoundingClientRect());
          if (d.scrollHeight > d.clientHeight || all.some((r) => !r.width || r.top < 0 || r.bottom > h || r.left < 0 || r.right > w)) out.push(`${s.id}, ${L.text} ${L.answer}, step ${step}`);
          if (step < 3) d.querySelector('[data-step]').click();
        }
        await new Promise((done) => { d.addEventListener('close', () => setTimeout(done), { once: true }); d.close(); }); // the run goes on once it has closed
      }
      performance.now = now; return missed === __run().q ? out : 'the run has moved on';
    }, size), []);
    await G.leave(); await G.play('practice');
    const low = await G.run(([w, h]) => {
      const run = __run(), out = [];
      for (const s of Questions.STATIONS) for (let i = 0; i < 24; i++) {
        const q = Questions.make(s, i % 3); delete q.choices;
        Object.assign(run, { q, phase: 'ask', typed: q.time ? (q.answer === '1:01' ? '1:02' : '1:01') : '98765' });
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        const b = document.querySelector('.note .go'), to = b ? Math.round(b.getBoundingClientRect().bottom) : Infinity;
        if (to > h) out.push(`${s.id}: ${q.text} down to ${to}`);
        if (!Explain.examples(s.n).length) continue; // the topics with an explanation, a picture and Show me
        const all = [...document.querySelectorAll('.note .row button, .note .tip, .ask svg')].map((x) => x.getBoundingClientRect()), draw = document.querySelectorAll('.ask svg'), page = document.documentElement;
        if (all.some((r) => r.bottom > h || r.left < 0 || r.right > w) || page.scrollHeight > h || page.scrollWidth > w) out.push(`${s.id}: ${q.text} does not fit`);
        if (draw.length !== 1 || !draw[0].getAttribute('aria-label') || draw[0].getBoundingClientRect().height < 48) out.push(`${s.id}: ${q.text} has ${draw.length} pictures`);
        const wide = draw[0].getBoundingClientRect().width / draw[0].viewBox.baseVal.width, letters = Math.min(...[...draw[0].querySelectorAll('text')].map((x) => x.getAttribute('font-size') * wide));
        if (letters < 9.9) out.push(`${s.id}: ${q.text} has letters of ${letters.toFixed(1)}`);
        if (document.querySelectorAll('.tip').length !== 1 || all.length !== 4) out.push(`${s.id}: ${q.text} says two things`);
      }
      return out;
    }, size);
    assert.deepEqual(low, []);
  });

  t.test('a mistake is explained with a picture, and Show me from there comes back to it with nothing counted', async (t) => {
    const G = await open(t, { save: { year: 3 } }); await G.play('practice', n('t679'));
    assert.equal(await G.page.locator('.ask svg, [data-lesson]').count(), 0, 'nothing given away before the answer');
    await G.answer(false); await G.phase('wrong');
    const [why, tip, full, label] = await G.run(() => { const q = __run().q, at = (x) => document.querySelector(x); return [Explain.explain(q).say, at('.note .tip').textContent.replace(/\u00a0/g, ' '), at('.note .full').textContent === q.full, at('.ask svg').getAttribute('aria-label')]; });
    assert.equal(tip, why); assert.ok(full); assert.match(label, /wagons? with \d+ crates? on each/); assert.ok((await G.page.textContent('#live')).endsWith(why), 'read out too');
    const before = await G.run(() => JSON.stringify([localStorage.getItem('number-line-v1'), __run().asked, __run().misses.length]));
    await G.page.click('.note [data-lesson]');
    const step = () => G.run(() => [document.querySelectorAll('#lesson li.on').length, document.querySelectorAll('#lesson .see > .on').length, document.querySelector('#lesson [data-step]').textContent, document.querySelector('#lesson [data-other]').textContent]);
    assert.deepEqual(await step(), [1, 1, 'Next step', 'Close']);
    await G.page.waitForTimeout(350); await G.run(() => { const b = document.querySelector('#lesson [data-step]'); b.click(); b.click(); }); assert.deepEqual(await step(), [2, 1, 'Next step', 'Close'], 'one tap, one step');
    await G.page.keyboard.press('Escape'); assert.equal(await G.run(() => document.querySelector('#lesson').open), false);
    await G.page.click('.note [data-lesson]'); for (let i = 0; i < 2; i++) { await G.page.waitForTimeout(350); await G.page.click('#lesson [data-step]'); }
    assert.deepEqual(await step(), [3, 1, 'Carry on', 'Try it']);
    const [shown, answer, same] = await G.run(() => { const q = __run().q, L = Explain.lesson(q.station, q); return [document.querySelector('#lesson .slot').innerText, Questions.fmt(L.answer), L.text === q.text]; });
    assert.equal(shown, answer); assert.equal(same, false, 'the example has other numbers than the question');
    await G.page.waitForTimeout(350); await G.page.click('#lesson [data-step]');
    assert.equal(await G.run(() => JSON.stringify([localStorage.getItem('number-line-v1'), __run().asked, __run().misses.length])), before);
    assert.match(await G.page.innerText('.note'), /Next question/); await G.next(); await G.phase('ask', 2); await G.answer(); await G.phase('ask', 3);
  });

  // Fractions: 10 questions with no clock, one part of a number first, then sums, then more parts
  t.test('Show me stays with the kind of question that was missed, and Carry on comes back to the same set', async (t) => {
    const G = await open(t), id = n('frac3'), KINDS = [[/^\{1\/\d+\} of/, /^\{1\/\d+\} of \d+ = □$/], [/\+/, /^\{\d+\/(\d+)\} \+ \{\d+\/\1\} = \{□\/\1\}$/], [/^\{[2-9]\/\d+\} of/, /^\{[2-9]\/\d+\} of \d+ = □$/]], left = [...KINDS];
    await G.play('practice', id);
    for (let i = 1; i <= 10 && left.length; i++) {
      await G.phase('ask', i); const text = await G.text(), at = left.findIndex(([asked]) => asked.test(text));
      if (at < 0) { await G.answer(); continue; }
      const [[, example]] = left.splice(at, 1); await G.answer(false); await G.phase('wrong');
      const before = await G.run(() => JSON.stringify([localStorage.getItem('number-line-v1'), __run().asked, __run().right, __run().miles, __run().misses.length]));
      await G.page.click('.note [data-lesson]'); const shown = await G.run(() => { const L = Explain.lesson(__run().q.station, __run().q), read = (h) => h.replace(/\s|&nbsp;/g, ''); const box = document.createElement('div'); box.innerHTML = Game.rich(L.text, '<span class="slot"></span>'); return [L.text, read(box.innerHTML) === read(document.querySelector('#lesson .sum').innerHTML)]; });
      assert.match(shown[0], example); assert.notEqual(shown[0], text); assert.ok(shown[1], 'that is the one on the screen');
      for (let k = 0; k < 3; k++) { await G.page.waitForTimeout(350); await G.page.click('#lesson [data-step]'); }
      assert.equal(await G.run(() => JSON.stringify([localStorage.getItem('number-line-v1'), __run().asked, __run().right, __run().miles, __run().misses.length])), before, 'nothing counted');
      await G.next();
    }
    assert.deepEqual(left, [], 'all three kinds came up'); await G.leave();
    await G.page.click(`[data-stop="${id}"]`); await G.page.click('.station [data-lesson]'); assert.match((await G.page.innerText('#lesson .sum')).replace(/\s+/g, ' '), /3 4 of 20/, 'from the map it is the general one');
  });

  t.test('Show me before trying a topic: each station shows its own, then Try it is practice on it', async (t) => {
    const pick = [n('time'), n('frac3')], G = await open(t, { save: { pick: { 2: pick }, know: Memory.fresh() } }), b = G.page.locator('.station [data-lesson]'), title = () => G.page.innerText('#lessonTitle');
    for (const [id, name] of [['t348', '3, 4 and 8 times tables'], ['frac3', 'Fractions'], ['time', 'Tell the time']]) {
      await G.page.click(`[data-stop="${n(id)}"]`); await b.click(); assert.equal(await title(), `Show me: ${name}`);
      await G.page.click('#lesson [data-other]'); assert.equal(await G.run(() => document.querySelector('#lesson').open), false, 'left at once');
    }
    await b.click(); await G.page.keyboard.press('Escape'); assert.equal(await b.isVisible(), true, 'Escape closes the example, not the station');
    await b.click(); for (let i = 0; i < 3; i++) { await G.page.waitForTimeout(350); await G.page.click('#lesson [data-step]'); }
    await G.phase('ask', 1); assert.deepEqual(await G.run(() => [__run().mode, __run().topics]), ['practice', [n('time')]]);
    const s = await G.saved(); assert.deepEqual(s.know.days, {}, 'nothing counted'); assert.deepEqual(s.pick[2], pick, 'the choice is still there');
    assert.match(await G.set(8), /You lit up Clockhouse Wood!/, 'Try it lights the station too');
    await G.page.click('[data-act=home]'); await G.page.click('[data-open=years]'); await G.page.click('[data-year="4"]');
    for (let i = 24; i < 30; i++) { await G.page.click(`[data-stop="${i}"]`); assert.equal(await b.count(), 0, 'Year 5 has none yet'); }
  });
};
