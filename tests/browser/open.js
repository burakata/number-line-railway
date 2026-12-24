/* Plays the real game in the Chrome or Edge already on this computer, opened from the file as a child would.
   Mostly with the flat scene (?flat), which is quick to draw. Run with: npm run test:browser
   GitHub's machines have no graphics card, so there the 3D scene is drawn by the processor. */
const { before, after } = require('node:test');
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
// at: another address of the game. save: null is somebody who has never been here. beside: a game that is already open, for a second window of the same browser.
async function open(t, { at = GAME, beside, save = beside ? null : {}, size = [1280, 800], flat = true, wait = 8000 } = {}) {
  const context = beside ? beside.page.context() : await browser.newContext({ viewport: { width: size[0], height: size[1] } }), page = await context.newPage(), bad = [];
  page.on('pageerror', (e) => bad.push(e.message));
  page.on('request', (r) => { if (/^https?:/.test(r.url()) && !r.url().startsWith(at)) bad.push('asked for ' + r.url()); });
  page.setDefaultTimeout(wait);
  t.after(async () => { if (!beside) await context.close(); assert.deepEqual(bad, []); });
  // Saved after the page has opened, as the game does. Putting it in with an init script lost it now and then on file://.
  if (save) { await page.goto(`${at}?flat`); await page.evaluate((s) => localStorage.setItem('number-line-v1', s), JSON.stringify({ year: 2, met: true, sound: false, ...save })); }
  const G = {
    page, bad,
    home: async () => { await page.goto(`${at}?debug${flat ? '&flat' : ''}`); await page.click('.hero [data-act=play]'); },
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
    // The button takes no tap in the first half second, by the clock of the game, which falls behind on a slow computer.
    next: () => page.waitForSelector('.note .go').then(() => page.waitForFunction(() => __run().t > 0.5)).then(() => page.click('.note .go')),
    results: async () => { // past anything a person at a station has to say
      for (let i = 0; i < 60 && !(await page.$('#resultTitle')); i++) { await page.evaluate(() => { const b = [...document.querySelectorAll('.tale button')].pop(); if (b) b.click(); }); await page.waitForTimeout(150); }
      return (await page.innerText('main')).replace(/\s+/g, ' ');
    },
    text: () => page.evaluate(() => { const q = __run().q; return q.text + (q.visual ? JSON.stringify(q.visual) : ''); }),
  };
  await G.home();
  return G;
}

const SIZES = [[568, 320], [667, 375], [844, 390], [320, 568], [390, 844], [768, 1024], [1280, 800]];

module.exports = { open, n, SIZES, GAME, Memory };
