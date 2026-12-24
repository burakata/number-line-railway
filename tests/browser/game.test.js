/* Plays the real game in the Chrome or Edge already on this computer, opened from the file as a child would.
   Mostly with the flat scene (?flat), which is quick to draw. Run with: npm run test:browser
   GitHub's machines have no graphics card, so there the 3D scene is drawn by the processor. */
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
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
    play: async (mode, topic) => { // from the map, by the buttons a child would tap. A topic: practice on its station, or a game with only that one ticked
      const dig = mode === 'mine' || mode === 'dig', tick = async (way) => { if (topic === undefined) return; await page.click(way); await page.click(`[data-stop="${topic}"]`); await page.click('[data-use]'); };
      if (mode === 'daily') await page.click('.today');
      else if (dig) { await page.click('.posters [data-mode=mine]'); await tick('.dig [data-act=mix]'); await page.click(`.dig [data-mode=${mode}]`); }
      else if (mode === 'practice' && topic !== undefined) { await page.click(`[data-stop="${topic}"]`); await page.click('.station [data-station]'); }
      else if (mode === 'practice') { await page.click('[data-mix=practice]'); await page.click('.mix [data-mode=practice]'); }
      else { await page.click('[data-open=games]'); await tick('[data-mix=games]'); await page.click(`.games [data-mode=${mode}]`); }
      return G.phase(dig ? 'pick' : 'ask');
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
    leave: async () => { await page.click('#pauseButton'); await page.click('#leave'); await page.waitForSelector('.posters'); },
    // A whole practice set, with this many right
    set: async (right) => { for (let i = 1; i <= 10; i++) { await G.phase('ask', i); await G.answer(i <= right); if (i > right) await G.next(); } return G.results(); },
    focus: () => page.evaluate(() => { const b = document.activeElement; return b.dataset.stop || b.dataset.open || b.dataset.mix || b.dataset.act || b.dataset.mode || b.className || b.tagName; }),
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

// What a child knows who has missed four of the 8 times table today
const missed = () => { const know = Memory.fresh(), { make, STATIONS } = require('../../src/questions.js'); for (let i = 0, at = 0; i < 4 && at < 400; at++) { const q = make(STATIONS[n('t348')], 1); if (!/\b8 ×|× 8\b/.test(q.text)) continue; i++; Memory.record(know, { question: q, ok: false, secs: 4, pace: 5, day: Memory.dayOf() }); } return know; };

const SIZES = [[568, 320], [667, 375], [844, 390], [320, 568], [390, 844], [768, 1024], [1280, 800]];
const together = { concurrency: 5 };
test('in the browser', together, async (t) => {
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

  for (const size of SIZES) t.test(`every answer key fits on a ${size.join(' by ')} screen`, async (t) => {
    const G = await open(t, { size });
    const fits = async (what) => {
      const [low, right, wide] = await G.run(() => { const b = [...document.querySelectorAll('#pad button, .note .go')].filter((x) => x.offsetParent).map((x) => x.getBoundingClientRect()); return [Math.max(...b.map((r) => r.bottom)), Math.max(...b.map((r) => r.right)), document.documentElement.scrollWidth]; });
      assert.ok(low <= size[1] && right <= size[0] && wide <= size[0], `${what}: down to ${Math.round(low)}, across to ${Math.round(right)}, page ${wide} wide`);
    };
    for (const mode of ['express', 'race', 'check', 'clear', 'daily']) { await G.play(mode); await fits(mode); if (mode === 'daily') { await G.answer(false); await fits('after a mistake'); } await G.leave(); }
    await G.play('mine', n('time')); await fits('rocks'); await G.page.click('[data-rock="2"]'); await G.phase('ask'); await fits('clock'); await G.answer(false); await fits('clock, after a mistake');
  });

  // Some tips and pictures are bigger than others, so one question per screen is not enough.
  for (const size of SIZES) t.test(`Next question fits on a ${size.join(' by ')} screen after a mistake in any topic, and so does every step of Show me`, async (t) => {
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
        await new Promise((done) => { d.addEventListener('close', () => setTimeout(done), { once: true }); d.close(); }); // the run goes on once it has closed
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

  t.test('map: a new child sees six dark stations and the train at the first; every other page is one tap away and comes back', async (t) => {
    const G = await open(t);
    assert.deepEqual(await G.page.locator('.stop .sr').allTextContents(), [', dark, your train is here. ', ...Array(5).fill(', dark. ')]);
    assert.match(await G.page.innerText('.head'), /Forest Line\s+No lights yet/); assert.match(await G.page.innerText('.today'), /to Owlbury\. 24 questions, no clock/); assert.equal(await G.page.locator('.flag').count(), 0);
    await G.page.click('#shedButton'); await G.page.click('#shed [data-close]');
    await G.page.click('#soundButton'); assert.equal((await G.saved()).sound, true); await G.page.click('#soundButton');
    await G.page.click('.foot [data-act=report]'); assert.match(await G.page.innerText('#resultTitle'), /Nothing to show yet/); await G.page.click('[data-act=home]');
    await G.page.click('#aboutButton'); assert.equal(await G.page.locator('.hero').count(), 1); await G.page.click('.hero [data-act=play]');
    await G.page.setViewportSize({ width: 390, height: 844 }); await G.page.click('.foot [data-act=front]'); assert.equal(await G.page.locator('.hero').count(), 1, 'on a phone too');
  });

  t.test("map: each station shows its real state, and needs practice exactly when the grown-ups' page says needs help", async (t) => {
    const know = Memory.fresh(), day = Memory.dayOf(); for (let i = 2; i < 8; i++) { Memory.record(know, { question: { text: `${i * 8} ÷ 8 = □`, answer: i, station: n('d348'), stage: 1 }, ok: i > 5, secs: 3, pace: 5, day }); Memory.record(know, { question: { text: `${i * 10} + □ = 100`, answer: 100 - i * 10, station: n('bonds100'), stage: 1 }, ok: true, secs: 3, pace: 5, day }); }
    const G = await open(t, { save: { know, open: { t348: true, d348: true }, here: { 2: n('bonds100') * 3 }, stamps: { d348: 5, bonds100: 7 }, train: 'bluebell' } });
    assert.deepEqual(await G.page.locator('.stop .sr').allTextContents(), [', lit. ', ', lit. ', ', dark, your train is here. ', ', dark. ', ', dark. ', ', dark. ']);
    assert.match(await G.page.innerText('.head'), /2 of 6 stations lit/); assert.equal(await G.page.locator('.stops li:nth-child(3) .engine').count(), 1);
    const flagged = await G.run(() => [...document.querySelectorAll('.stop:has(.flag) b')].map((b) => b.textContent)); assert.deepEqual(flagged, ['Divide by 3, 4 and 8']);
    const says = async (id) => { await G.page.click(`[data-stop="${n(id)}"]`); return G.page.innerText('.station .about'); };
    assert.match(await says('t348'), /Owlbury[^]*Hattie says/); assert.match(await says('d348'), /Needs practice[^]*Best so far: 5 out of 10/); assert.match(await says('bonds100'), /Your train is here\. Best so far: 7 out of 10\. Get 8 to light it/); assert.match(await says('three'), /Still dark[^]*8 out of 10/);
    await G.page.click('.foot [data-act=report]'); assert.deepEqual(await G.run(() => [...document.querySelectorAll('.states li')].filter((li) => /Needs help/.test(li.textContent)).map((li) => li.firstChild.textContent)), flagged);
  });

  t.test('practice on one station: 8 out of 10 lights it and moves the train on, 7 does not', async (t) => {
    const G = await open(t), id = n('t348'); await G.play('practice', id);
    const seven = await G.set(7); assert.match(seven, /7 out of 10/); assert.match(seven, /To light Owlbury 8 out of 10/); assert.deepEqual((await G.saved()).open, {});
    await G.page.click('[data-act=home]'); assert.equal(await G.page.locator('.lit').count(), 0); await G.play('practice', id);
    await G.phase('ask', 1); for (let i = 1; i <= 10; i++) { await G.phase('ask', i); await G.answer(i < 9); if (i > 8) await G.next(); }
    await G.page.waitForSelector('.tale'); assert.match(await G.page.innerText('.tale'), /Hattie/, 'the person at the station comes out');
    const eight = await G.results(); assert.match(eight, /8 out of 10/); assert.match(eight, /You lit up Owlbury!/); assert.deepEqual((await G.saved()).open, { t348: true });
    await G.page.click('[data-act=home]'); assert.equal(await G.page.locator('.stops li:nth-child(1) .lit').count(), 1); assert.equal(await G.page.locator('.stops li:nth-child(2) .engine').count(), 1); assert.match(await G.page.innerText('.today'), /Sharing Oak/);
    await G.play('practice', id); await G.set(10); assert.equal(await G.page.locator('.tale').count(), 0); // an open station has no second opening
    assert.match(await G.page.innerText('.lead'), /You know this/);
  });

  t.test('practice on a mix opens nothing, even with every answer right, and asks only the ticked stations', async (t) => {
    const G = await open(t), mix = [n('d348'), n('three')];
    await G.page.click('[data-mix=practice]'); for (const m of mix) await G.page.click(`[data-stop="${m}"]`);
    assert.match(await G.page.innerText('.mix'), /Divide by 3, 4 and 8, Three-digit numbers[^]*Practise these 2/); await G.page.click('.mix [data-mode=practice]');
    const asked = new Set(); for (let i = 1; i <= 10; i++) { await G.phase('ask', i); asked.add(await G.run(() => __run().q.station)); await G.answer(); }
    assert.doesNotMatch(await G.results(), /lit up/); assert.deepEqual([...asked].sort((a, b) => a - b), mix); assert.deepEqual((await G.saved()).open, {});
    await G.page.click('[data-act=home]'); await G.page.click('[data-mix=practice]'); await G.page.click('[data-none]'); assert.deepEqual((await G.saved()).pick[2], []); assert.match(await G.page.innerText('.mix .go'), /all 6/);
    await G.page.click('.mix [data-mode=practice]'); await G.phase('ask', 1); assert.deepEqual(await G.run(() => __run().topics), [12, 13, 14, 15, 16, 17], 'none ticked is the whole line');
  });

  t.test('stations chosen for a fast game are the only ones asked, there and in the mine', async (t) => {
    const G = await open(t), mix = [n('bonds100'), n('three')];
    await G.page.click('[data-open=games]'); assert.match(await G.page.innerText('.board'), /whole line/); await G.page.click('[data-mix=games]'); for (const m of mix) await G.page.click(`[data-stop="${m}"]`);
    await G.page.click('[data-use]'); assert.match(await G.page.innerText('.board'), /Questions from Make 100 and Three-digit numbers/); await G.page.click('.games [data-mode=express]');
    for (let i = 1; i <= 8; i++) { await G.phase('ask', i); assert.ok(mix.includes(await G.run(() => __run().q.station))); await G.answer(); }
    await G.leave(); await G.page.click('.posters [data-mode=mine]'); assert.match(await G.page.innerText('.dig'), /your 2 stations/); await G.page.click('.dig [data-mode=mine]'); await G.phase('pick');
    assert.ok(await G.run((mix) => __run().mine.slots.every((x) => mix.includes(x.q.station)), mix));
  });

  t.test('years: another line keeps its own stations and choices, and the first year is still there on the way back', async (t) => {
    const G = await open(t, { save: { open: { t348: true, t679: true, t1112: true }, here: { 3: 60 }, pick: { 2: [n('time')], 3: [n('round')] } } });
    const year = async (y) => { await G.page.click('[data-open=years]'); await G.page.click(`.yearlist [data-year="${y}"]`); return [await G.page.innerText('#lineName'), await G.page.locator('.lit').count(), await G.run(() => document.querySelector('.engine').parentElement.querySelector('b').textContent), await G.focus()]; };
    assert.deepEqual(await year(3), ['Town Line', 2, 'Division facts', 'years']); await G.page.click('[data-open=games]'); assert.match(await G.page.innerText('.board'), /Rounding[^]*2 to 12/);
    assert.deepEqual(await year(2), ['Forest Line', 1, '3, 4 and 8 times tables', 'years']); await G.page.click('[data-open=games]'); assert.match(await G.page.innerText('.board'), /Tell the time/); assert.equal((await G.saved()).year, 2);
  });

  t.test('map by keyboard: Enter goes in, Escape and Back go one step out, to the button that led there', async (t) => {
    const G = await open(t), key = (k) => G.page.keyboard.press(k), to = async (s) => { for (let i = 0; i < 40 && !(await G.page.evaluate((s) => document.activeElement.matches(s), s)); i++) await key('Tab'); assert.ok(await G.page.evaluate((s) => document.activeElement.matches(s), s), `Tab reaches ${s}`); };
    for (const [s, name] of [['.year', 'years'], ['[data-stop="13"]', '13'], ['[data-mix=practice]', 'practice'], ['[data-open=games]', 'games']]) {
      await to(s); await key('Enter'); assert.equal(await G.run(() => document.activeElement.tagName), 'H2'); await key('Escape'); assert.equal(await G.focus(), name); await key('Enter'); await to('[data-back]'); await key('Enter'); assert.equal(await G.focus(), name);
    }
    await key('Enter'); await to('[data-mix=games]'); await key('Enter'); await to('[data-stop="14"]'); await key('Space'); assert.equal(await G.run(() => document.activeElement.getAttribute('aria-pressed')), 'true');
    await key('Escape'); assert.equal(await G.focus(), 'games'); assert.equal(await G.page.locator('.board').count(), 1, 'one step only'); await key('Escape'); assert.equal(await G.page.locator('.posters').count(), 1);
    await to('.posters [data-mode=mine]'); await key('Enter'); await to('[data-act=mix]'); await key('Enter'); await key('Escape'); assert.equal(await G.focus(), 'mix'); await key('Escape'); assert.equal(await G.focus(), 'mine');
    await to('[data-stop="14"]'); await key('Enter'); await to('[data-station]'); await key('Enter'); await G.phase('ask', 1); assert.deepEqual(await G.run(() => __run().topics), [14]);
  });

  for (const size of [[568, 320], [320, 568], [390, 844], [768, 1024], [1280, 800]]) t.test(`the map and everything under it fits on a ${size.join(' by ')} screen`, async (t) => {
    const scrolls = size[0] === 320, ids = require('../../src/questions.js').STATIONS.map((s) => s.id);
    const G = await open(t, { size, save: { year: 0, miles: 11400, open: Object.fromEntries(ids.filter((_, i) => i % 2).map((id) => [id, true])), stamps: Object.fromEntries(ids.map((id) => [id, 7])), here: Object.fromEntries([0, 1, 2, 3, 4, 5].map((y) => [y, y * 18 + 3 * y])) } });
    await G.run(() => document.fonts.ready.then(() => true));
    assert.deepEqual(await G.run((scrolls) => {
      const out = [], page = document.documentElement, click = (s) => document.querySelector(s).click();
      const look = (name) => {
        if (page.scrollWidth > innerWidth || !scrolls && page.scrollHeight > innerHeight) out.push(`${name}: page ${page.scrollWidth} by ${page.scrollHeight}`);
        const all = [...document.querySelectorAll('button')].filter((b) => b.getClientRects().length && !b.closest('dialog')).map((b) => [b, b.getBoundingClientRect()]);
        all.forEach(([b, r], i) => {
          if (r.width < 44 || r.height < 44 || r.left < 0 || r.right > innerWidth + 0.5) out.push(`${name}: ${b.textContent} is ${Math.round(r.width)} by ${Math.round(r.height)}`);
          for (const [c, q] of all.slice(i + 1)) if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 1 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 1) out.push(`${name}: ${b.textContent} touches ${c.textContent}`);
        });
        for (const x of document.querySelectorAll('.desk .sign, .board, .poster, .desk button')) if (x.getClientRects().length && !x.matches('.today') && (x.scrollHeight > x.clientHeight + 2 || x.scrollWidth > x.clientWidth + 2)) out.push(`${name}: ${x.className} is too full`);
      };
      for (let y = 0; y < 6; y++) {
        click('[data-open=years]'); look('years'); click(`.yearlist [data-year="${y}"]`); look(`Year ${y + 1}`);
        for (let i = y * 6; i < y * 6 + 6; i++) { click(`[data-stop="${i}"]`); look(`station ${i}`); }
        click('[data-back]'); click('[data-open=games]'); look('games'); click('[data-mix=games]'); for (let i = y * 6; i < y * 6 + 3; i++) click(`[data-stop="${i}"]`); look('mix'); click('[data-back]'); click('[data-back]');
      }
      return out;
    }, scrolls), []);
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

  t.test('mine: a mistake is explained there too, and the other form of the fact is no shining stone', async (t) => {
    const G = await open(t); await G.play('mine', n('t348')); const take = async (rock, asked, right = true) => { await G.phase('pick'); await G.page.click(`[data-rock="${rock}"]`); await G.phase('ask', asked); return G.answer(right); };
    await take(0, 1, false); assert.match(await G.page.innerText('.note .row'), /Choose a rock\s+Show me/); assert.equal(await G.page.locator('.ask svg').count(), 1); await G.next();
    await take(1, 2); await take(2, 3, false); await G.next(); // so that three in a row does not make the stones shine
    await take(0, 4); assert.equal(await G.run(() => __run().found.at(-1).bright), true); await take(1, 5, false); await G.next(); await take(1, 6);
    await G.phase('pick'); await G.page.click('[data-rock="0"]'); await G.phase('ask', 7);
    assert.ok(await G.run(() => __run().q.related)); await G.answer(); assert.equal(await G.run(() => __run().found.at(-1).bright), false);
  });

  /* ---------- Players and copies ---------- */
  const second = (G, save = {}) => G.run((save) => { const book = Save.open(localStorage); book.add('bell'); book.choose('bell'); book.store({ ...Save.fresh(), sound: false, ...save }); book.choose('engine'); }, save);
  const players = (G) => G.run(() => { const book = Save.open(localStorage); return book.players().map((p) => ({ picture: p.picture, now: p.now, miles: p.sum.miles })); });
  const bar = async (G) => (await G.page.innerText('.top-tools')).replace(/\s*\. Change player\s*/, ', ').replace(/\s*Engine shed\s*/, ', ');
  const grownUps = async (G) => { await G.page.click('#main [data-act=report]'); await G.page.waitForSelector('#copies'); };
  const download = async (G, way) => { const [file] = await Promise.all([G.page.waitForEvent('download'), G.page.click(way)]); return { name: file.suggestedFilename(), text: fs.readFileSync(await file.path(), 'utf8') }; };
  const putFile = async (G, text) => { const [box] = await Promise.all([G.page.waitForEvent('filechooser'), G.page.click('.copies [data-file]')]); await box.setFiles({ name: 'copy.json', mimeType: 'application/json', buffer: Buffer.from(text) }); await G.page.waitForSelector('#copies', { state: 'detached' }); };

  t.test('players: a save from before there were players is the Engine, and Play asks nothing', async (t) => {
    const G = await open(t, { save: { miles: 640, open: { t348: true }, stamps: { t348: 9 }, best: { check2: 21 }, gems: { ruby: { n: 2, bright: true } } } });
    assert.equal(await G.run(() => document.body.dataset.view), 'home'); // the map at once: there is nobody to choose between
    assert.match(await G.page.innerText('#driverButton'), /Engine/); assert.match(await G.page.innerText('#shedButton'), /640 miles/);
    await G.play('practice', n('t348')); await G.answer(); await G.leave();
    const s = await G.saved(); assert.deepEqual([s.miles, s.open.t348, s.stamps.t348, s.best.check2, s.gems.ruby], [640, true, 9, 21, { n: 2, bright: true }]);
    await G.page.click('#driverButton'); assert.match(await G.page.innerText('.drivers'), /Engine\s+640 miles\s+\+\s+New player/);
    await G.page.click('[data-drive=engine]'); await G.page.waitForSelector('.today');
  });

  t.test('players: a new player starts from the beginning and the two never mix', async (t) => {
    const G = await open(t, { save: { miles: 640 } }); await G.play('daily'); await G.answer(); await G.phase('ask', 2); const waiting = await G.text(); await G.leave();
    await G.page.click('#driverButton'); await G.page.click('[data-newcomer]');
    assert.equal(await G.page.isDisabled('[data-picture=engine]'), true); assert.equal(await G.page.isDisabled('[data-settle]'), true);
    await G.page.click('[data-picture=clock]'); await G.page.click('[data-settle]');
    assert.match(await G.page.innerText('main'), /Which year are you in/); assert.equal(await bar(G), 'Clock, 0 miles, Sound off');
    await G.page.click('[data-year="0"]'); await G.page.waitForSelector('.tale'); // the story, as for any new child
    await G.home(); assert.match(await G.page.innerText('.drivers h2'), /Who is driving today/);
    await G.page.click('[data-drive=clock]'); await G.play('practice'); await G.answer(); await G.leave();
    await G.page.click('#driverButton'); await G.page.click('[data-drive=engine]'); assert.match(await G.page.innerText('#shedButton'), /640 miles/);
    await G.play('daily'); assert.equal(await G.text(), waiting, 'the first child finds the same question');
    await G.leave(); await G.page.click('#shedButton'); await G.page.click('[data-reset]'); assert.match(await G.page.innerText('#shed'), /clear everything Engine has done/); await G.page.click('[data-reset]'); await G.page.waitForSelector('.picker');
    const all = await G.run(() => { const book = Save.open(localStorage); return Object.fromEntries(book.players().map((p) => [p.picture, Object.keys(book.choose(p.picture).save.know.days).length])); });
    assert.deepEqual(all, { engine: 0, clock: 1 }, 'clearing is only for the one who is driving');
  });

  t.test('players: a year chosen on the front page is for the one who is driving next', async (t) => {
    const G = await open(t, { save: { miles: 640 } }); await second(G, { year: 0, met: true });
    await G.page.goto(`${GAME}?debug&flat`); await G.page.click('.years [data-year="4"]'); await G.page.click('[data-drive=bell]'); await G.page.waitForSelector('.today');
    assert.deepEqual(await G.run(() => { const book = Save.open(localStorage), years = {}; for (const { picture } of book.players()) years[picture] = book.choose(picture).save.year; return years; }), { engine: 2, bell: 4 });
  });

  t.test('copies: everything lost comes back from the file, for both players', async (t) => {
    const G = await open(t, { save: { miles: 640, stamps: { t348: 9 }, know: missed() } }); await second(G, { year: 0, met: true, miles: 90 }); await G.home(); await G.page.click('[data-drive=engine]');
    await grownUps(G); assert.match(await G.page.innerText('.week'), /Worth practising/);
    const copy = await download(G, '.copies [data-copy]'), before = await G.saved(); assert.match(copy.name, /^number-line-\d{4}-\d\d-\d\d\.json$/); assert.match(await G.page.innerText('.copies .said'), /The copy is with your browser/);
    await G.run(() => localStorage.clear()); await G.page.reload(); await G.page.click('.hero [data-act=play]'); await G.page.click('#driverButton'); await grownUps(G);
    await putFile(G, copy.text); assert.match(await G.page.innerText('main'), /This copy was made today/); await G.page.click('[data-put]');
    assert.match(await G.page.innerText('.copies .said'), /The copy is back/);
    assert.deepEqual((await players(G)).map((p) => [p.picture, p.miles]).sort(), [['bell', 90], ['engine', 640]]);
    await G.page.click('[data-act=home]'); await G.page.click('#driverButton'); await G.page.click('[data-drive=engine]'); assert.match(await G.page.innerText('#shedButton'), /640 miles/);
    assert.deepEqual(await G.run(() => { const s = Save.open(localStorage).load().save; return [s.know, s.stamps]; }), [before.know, before.stamps]);
  });

  t.test('copies: nothing changes until a choice is made, and a damaged file changes nothing', async (t) => {
    const G = await open(t, { save: { miles: 640 } }); await grownUps(G); const copy = await download(G, '.copies [data-copy]');
    await G.run(() => { const s = JSON.parse(localStorage.getItem('number-line-v1')); s.miles = 700; localStorage.setItem('number-line-v1', JSON.stringify(s)); }); await G.home(); await grownUps(G);
    await putFile(G, copy.text.slice(0, 200)); assert.match(await G.page.innerText('main'), /This file cannot be used/); assert.match(await G.page.innerText('main'), /Nothing was changed/);
    await G.page.click('main [data-act=report]'); await putFile(G, copy.text);
    assert.equal(await G.page.isDisabled('[data-put]'), true); assert.equal((await G.saved()).miles, 700);
    await G.page.check('input[value=add]'); await G.page.click('[data-put]');
    assert.deepEqual((await players(G)).map((p) => p.miles).sort(), [640, 700]);
    assert.match(await G.page.innerText('#shedButton'), /700 miles/, 'the one playing goes on');
  });

  t.test('players: another picture keeps the progress, and removing needs its name', async (t) => {
    const G = await open(t, { save: { miles: 640 } }); await second(G, { year: 0, met: true, miles: 90 }); await G.home(); await G.page.click('[data-drive=engine]'); await grownUps(G);
    await G.page.click('[data-change=engine]'); await G.page.click('[data-picture=whistle]'); await G.page.click('[data-settle]');
    assert.match(await G.page.innerText('.copies .said'), /Engine is now Whistle/); assert.match(await G.page.innerText('#driverButton'), /Whistle/);
    assert.deepEqual((await players(G)).find((p) => p.now), { picture: 'whistle', now: true, miles: 640 });
    await G.page.click('[data-remove=bell]'); await G.page.fill('#typed', 'whistle'); assert.equal(await G.page.isDisabled('[data-drop]'), true);
    await G.page.keyboard.press('Escape'); assert.equal((await players(G)).length, 2);
    await G.page.click('[data-remove=whistle]'); await G.page.fill('#typed', ' Whistle '); await G.page.click('[data-drop]'); // the one who is playing
    assert.deepEqual(await players(G), [{ picture: 'bell', now: true, miles: 90 }]); assert.equal(await bar(G), 'Bell, 90 miles, Sound off');
    assert.equal(await G.page.locator('[data-remove]').count(), 0, 'the last one stays');
    await G.home(); assert.equal(await bar(G), 'Bell, 90 miles, Sound off');
  });

  for (const size of SIZES) t.test(`the players' pages fit on a ${size.join(' by ')} screen`, async (t) => {
    const G = await open(t, { size, save: { miles: 11400 } }); await G.run(() => { const book = Save.open(localStorage); for (const p of ['bell', 'whistle', 'clock']) book.add(p); });
    const fits = async (what, tall) => { const [wide, long, small] = await G.run(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight, [...document.querySelectorAll('main button, .top-tools button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width && (r.height < 43.5 || r.width < 43.5 || r.left < 0 || r.right > innerWidth + 0.5); }).map((b) => b.innerText)]); assert.ok(wide <= 0, what + ' goes past the side'); if (!tall) assert.ok(long <= 0, `${what} is ${long} too long`); assert.deepEqual(small, [], what); };
    const apart = async () => assert.equal(await G.run(() => { const r = [...document.querySelectorAll('.brand, .top-tools > *')].map((e) => e.getBoundingClientRect()).filter((x) => x.width); return r.some((a, i) => r.some((b, j) => j > i && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)); }), false, 'the buttons at the top lie over each other');
    await apart(); await G.home(); await G.page.waitForSelector('.drivers'); await fits('choosing a player', true); await apart();
    await G.page.click('[data-drive=engine]'); await grownUps(G); await fits('the page for grown-ups', true); await apart();
    await G.page.click('[data-change=engine]'); await fits('choosing a picture', size[1] < 600 && size[0] < 400);
  });

  t.test('saving fails: the game goes on, says so, and a copy holds what could not be kept', async (t) => {
    const G = await open(t, { save: { miles: 640 } });
    await G.run(() => { const put = Storage.prototype.setItem; window.room = () => { Storage.prototype.setItem = put; }; Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; });
    await G.play('practice', n('t348')); assert.equal(await G.page.isVisible('#alarm'), false); const end = await G.set(10); assert.match(end, /10 out of 10|10 of 10/);
    const now = await G.run(() => Game.state.save.miles); assert.ok(now > 640); assert.equal((await G.saved()).miles, 640);
    assert.equal(await G.page.isVisible('#alarm'), true); await G.page.click('#alarm button'); assert.match(await G.page.innerText('#box'), /no room left/);
    assert.equal(JSON.parse((await download(G, '#box [data-copy]')).text).players[0].save.miles, now); await G.page.click('#box [data-close]');
    await G.run(() => window.room()); await G.page.click('#soundButton'); assert.equal(await G.page.isVisible('#alarm'), false); assert.equal((await G.saved()).miles, now);
  });
});

// By itself, after the others: drawn by the processor it holds up every other page of the same browser, and the game counts at most a quarter of a second for each picture.
test('the 3D railway draws and the game plays in front of it', async (t) => {
  const G = await open(t, { flat: false, size: [800, 600], wait: 40000 }); // about one picture a second without a graphics card
  await G.play('express');
  assert.ok(await G.run(() => __scene.detail.triangles) > 1000, 'the 3D scene is the one in use');
  await G.answer(); assert.equal(await G.run(() => __run().right), 1);
});
