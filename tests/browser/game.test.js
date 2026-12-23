/* Plays the real game in the Chrome or Edge already on this computer, opened from the file as a child would.
   Mostly with the flat scene (?flat), which is quick to draw. Run with: npm run test:browser
   GitHub's machines have no graphics card, so there the 3D scene is drawn by the processor. */
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

const GAME = pathToFileURL(path.join(__dirname, '../../index.html')).href;
const Memory = require('../../src/memory.js');
const n = (id) => require('../../src/questions.js').STATIONS.find((s) => s.id === id).n;
let browser;
before(async () => {
  for (const channel of ['chrome', 'msedge']) { try { browser = await chromium.launch({ channel, args: process.env.CI ? ['--enable-unsafe-swiftshader'] : [] }); return; } catch { /* try the other one */ } }
  throw new Error('These tests need Chrome or Edge on this computer.');
});
after(() => browser && browser.close());

// A fresh child in Year 3 on the choosing page, unless told otherwise. Any error or outside request fails the test.
async function open(t, { save = {}, size = [1280, 800], flat = true, wait = 8000 } = {}) {
  const context = await browser.newContext({ viewport: { width: size[0], height: size[1] } }), page = await context.newPage(), bad = [];
  page.on('pageerror', (e) => bad.push(e.message));
  page.on('request', (r) => { if (/^https?:/.test(r.url())) bad.push('asked for ' + r.url()); });
  page.setDefaultTimeout(wait);
  t.after(async () => { await context.close(); assert.deepEqual(bad, []); });
  // Saved after the page has opened, as the game does. Putting it in with an init script lost it now and then on file://.
  await page.goto(`${GAME}?flat`); await page.evaluate((s) => localStorage.setItem('number-line-v1', s), JSON.stringify({ year: 2, met: true, sound: false, ...save }));
  const G = {
    page,
    home: async () => { await page.goto(`${GAME}?debug${flat ? '&flat' : ''}`); await page.click('.hero [data-act=play]'); },
    play: async (mode, topic) => {
      if (topic !== undefined) await page.click(`[data-topic="${topic}"]`);
      await page.locator(`.board [data-mode=${mode === 'dig' ? 'mine' : mode}]:visible`).first().click();
      if (mode === 'mine' || mode === 'dig') { await page.click(`.dig [data-mode=${mode}]`); return G.phase('pick'); }
      return G.phase('ask');
    },
    phase: (p, asked = 0) => page.waitForFunction(([p, asked]) => __run() && __run().phase === p && (!asked || __run().asked === asked), [p, asked]),
    run: (fn, arg) => page.evaluate(fn, arg),
    saved: () => page.evaluate(() => JSON.parse(localStorage.getItem('number-line-v1'))),
    // Presses the buttons on the screen, as a child would. Gives back what was asked.
    answer: (right = true) => page.evaluate((right) => {
      const q = __run().q, list = q.options || q.choices, tap = (b) => b.click(), key = (k) => tap(document.querySelector(`#pad [data-key="${k}"]`));
      const fits = (x) => Questions.isRight(q, x);
      if (list) tap(document.querySelectorAll('[data-choice]')[list.findIndex((x) => fits(x) === right)]);
      else {
        const say = right ? (q.time ? q.answer : String(q.answer)) : q.time ? (q.answer === '1:01' ? '1:02' : '1:01') : String(Math.abs(q.answer) + 1);
        for (const c of say) key(c === '-' ? '−' : c);
        key('Enter');
      }
      return q.text + (q.visual ? JSON.stringify(q.visual) : '');
    }, right),
    leave: async () => { await page.click('#pauseButton'); await page.click('#leave'); await page.waitForSelector('.board [data-mode=express]'); },
    next: () => page.waitForSelector('.note .go').then(() => page.waitForTimeout(550)).then(() => page.click('.note .go')),
    results: async () => { // past anything a person at a station has to say
      for (let i = 0; i < 60 && !(await page.$('#resultTitle')); i++) { await page.evaluate(() => { const b = [...document.querySelectorAll('.tale button')].pop(); if (b) b.click(); }); await page.waitForTimeout(150); }
      return (await page.innerText('main')).replace(/\s+/g, ' ');
    },
    text: () => page.evaluate(() => { const q = __run().q; return q.text + (q.visual ? JSON.stringify(q.visual) : ''); }),
  };
  await G.home();
  return G;
}

const together = { concurrency: 5 };
test('in the browser', together, async (t) => {
  t.test("today's train: a mistake before leaving is still there at the end", async (t) => {
    const G = await open(t); await G.play('daily');
    const missed = await G.answer(false); await G.next();
    await G.phase('ask', 2); await G.answer(); await G.phase('ask', 3);
    const third = await G.text(); await G.leave();
    assert.match(await G.page.innerText('.board'), /Waiting at question 3 of 24/);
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
    await G.home(); assert.match(await G.page.innerText('.board'), /Bring it in/);
    await G.page.locator('[data-mode=daily]:visible').first().click();
    assert.match(await G.results(), /24 of 24/); assert.ok((await G.saved()).miles >= 100);
  });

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

  t.test('clock: shown on each rock, written with a colon, and half a time is not marked wrong', async (t) => {
    const G = await open(t); await G.play('mine', n('time'));
    assert.equal(await G.page.locator('.rocks button svg[aria-label="An analogue clock"]').count(), 3);
    await G.page.click('[data-rock="1"]'); await G.phase('ask');
    await G.page.keyboard.press('3'); await G.page.keyboard.press('Enter');
    assert.match(await G.page.innerText('.note'), /minutes too/); assert.equal(await G.run(() => __run().phase), 'ask');
    await G.page.keyboard.press('Backspace'); await G.answer(); assert.equal(await G.run(() => __run().right), 1);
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

  for (const size of [[568, 320], [667, 375], [844, 390], [320, 568], [390, 844], [768, 1024], [1280, 800]]) t.test(`every answer key fits on a ${size.join(' by ')} screen`, async (t) => {
    const G = await open(t, { size });
    const fits = async (what) => {
      const [low, right, wide] = await G.run(() => { const b = [...document.querySelectorAll('#pad button, .note .go')].filter((x) => x.offsetParent).map((x) => x.getBoundingClientRect()); return [Math.max(...b.map((r) => r.bottom)), Math.max(...b.map((r) => r.right)), document.documentElement.scrollWidth]; });
      assert.ok(low <= size[1] && right <= size[0] && wide <= size[0], `${what}: down to ${Math.round(low)}, across to ${Math.round(right)}, page ${wide} wide`);
    };
    for (const mode of ['express', 'race', 'check', 'clear', 'daily']) { await G.play(mode); await fits(mode); if (mode === 'daily') { await G.answer(false); await fits('after a mistake'); } await G.leave(); }
    await G.play('mine', n('time')); await fits('rocks'); await G.page.click('[data-rock="2"]'); await G.phase('ask'); await fits('clock'); await G.answer(false); await fits('clock, after a mistake');
  });

  // Some tips and pictures are bigger than others, so one question per screen is not enough.
  for (const size of [[568, 320], [667, 375], [844, 390], [320, 568], [390, 844], [768, 1024], [1280, 800]]) t.test(`Next question fits on a ${size.join(' by ')} screen after a mistake in any topic, and so does every step of Show me`, async (t) => {
    const G = await open(t, { size }); await G.run(() => document.fonts.ready.then(() => true));
    await G.play('mine', n('time')); await G.page.click('[data-rock="0"]'); await G.phase('ask'); await G.answer(false); // Show me says the most when it is opened there
    assert.deepEqual(await G.run(async ([w, h]) => {
      const out = [], b = document.querySelector('.note [data-lesson]'), d = document.querySelector('#lesson'), now = performance.now.bind(performance); let tick = 0;
      performance.now = () => (tick += 1000); // as if a second went by between two taps
      for (const s of Questions.STATIONS.filter((s) => Explain.LESSONS[s.id])) {
        b.dataset.lesson = s.n; b.click();
        for (let step = 1; step <= 3; step++) {
          const all = [...d.querySelectorAll('button, .see > .on svg, li.now')].map((x) => x.getBoundingClientRect());
          if (d.scrollHeight > d.clientHeight || all.some((r) => !r.width || r.top < 0 || r.bottom > h || r.left < 0 || r.right > w)) out.push(`${s.id}, step ${step}`);
          if (step < 3) d.querySelector('[data-step]').click();
        }
        d.close(); await new Promise((done) => setTimeout(done, 20)); // the run goes on once it has closed
      }
      performance.now = now; return out;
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
        if (!Explain.LESSONS[s.id]) continue; // the topics with an explanation, a picture and Show me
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
    assert.deepEqual(await step(), [3, 1, 'Carry on', 'Try it']); assert.equal(await G.page.innerText('#lesson .slot'), '63');
    await G.page.waitForTimeout(350); await G.page.click('#lesson [data-step]');
    assert.equal(await G.run(() => JSON.stringify([localStorage.getItem('number-line-v1'), __run().asked, __run().misses.length])), before);
    assert.match(await G.page.innerText('.note'), /Next question/); await G.next(); await G.phase('ask', 2); await G.answer(); await G.phase('ask', 3);
  });

  t.test('Show me before trying a topic: follows the topic tapped last, then Try it is practice on it', async (t) => {
    const G = await open(t), b = G.page.locator('#showMe'); assert.equal(await b.innerText(), 'Show me: 3, 4 and 8 times tables');
    await G.page.click(`[data-topic="${n('frac3')}"]`); assert.equal(await b.innerText(), 'Show me: Fractions');
    await G.page.click(`[data-topic="${n('time')}"]`); assert.equal(await b.innerText(), 'Show me: Tell the time');
    await b.click(); await G.page.click('#lesson [data-other]'); assert.equal(await G.run(() => document.querySelector('#lesson').open), false, 'left at once');
    await b.click(); for (let i = 0; i < 3; i++) { await G.page.waitForTimeout(350); await G.page.click('#lesson [data-step]'); }
    await G.phase('ask', 1); assert.deepEqual(await G.run(() => [__run().mode, __run().topics]), ['practice', [n('time')]]);
    const s = await G.saved(); assert.deepEqual(s.know.days, {}, 'nothing counted'); assert.deepEqual(s.pick[2], [n('time'), n('frac3')], 'the choice is still there');
    await G.leave(); await G.page.click('[data-year="4"]'); assert.equal(await b.isVisible(), false, 'Year 5 has none yet');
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
    assert.match(await G.page.innerText('.board'), /Waiting at question 8 of 24/); await G.play('daily'); assert.deepEqual(await G.run(() => [__run().asked, __run().right]), [8, 5]);
  });

  t.test('mine: a mistake is explained there too, and the other form of the fact is no shining stone', async (t) => {
    const G = await open(t); await G.play('mine', n('t348')); const take = async (rock, asked, right = true) => { await G.phase('pick'); await G.page.click(`[data-rock="${rock}"]`); await G.phase('ask', asked); return G.answer(right); };
    await take(0, 1, false); assert.match(await G.page.innerText('.note .row'), /Choose a rock\s+Show me/); assert.equal(await G.page.locator('.ask svg').count(), 1); await G.next();
    await take(1, 2); await take(2, 3, false); await G.next(); // so that three in a row does not make the stones shine
    await take(0, 4); assert.equal(await G.run(() => __run().found.at(-1).bright), true); await take(1, 5, false); await G.next(); await take(1, 6);
    await G.phase('pick'); await G.page.click('[data-rock="0"]'); await G.phase('ask', 7);
    assert.ok(await G.run(() => __run().q.related)); await G.answer(); assert.equal(await G.run(() => __run().found.at(-1).bright), false);
  });
});

// By itself, after the others: drawn by the processor it holds up every other page of the same browser, and the game counts at most a quarter of a second for each picture.
test('the 3D railway draws and the game plays in front of it', async (t) => {
  const G = await open(t, { flat: false, size: [800, 600], wait: 40000 }); // about one picture a second without a graphics card
  await G.play('express');
  assert.ok(await G.run(() => __scene.detail.triangles) > 1000, 'the 3D scene is the one in use');
  await G.answer(); assert.equal(await G.run(() => __run().right), 1);
});
