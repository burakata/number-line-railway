/* The map of the line. */
const assert = require('node:assert/strict');
const { open, n, Memory } = require('./open.js');

module.exports = (t) => {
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
};
