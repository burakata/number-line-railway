/* Players and copies. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { open, n, SIZES, GAME, Memory } = require('./open.js');

// What a child knows who has missed four of the 8 times table today
const missed = () => { const know = Memory.fresh(), { make, STATIONS } = require('../../src/questions.js'); for (let i = 0, at = 0; i < 4 && at < 400; at++) { const q = make(STATIONS[n('t348')], 1); if (!/\b8 ×|× 8\b/.test(q.text)) continue; i++; Memory.record(know, { question: q, ok: false, secs: 4, pace: 5, day: Memory.dayOf() }); } return know; };

module.exports = (t) => {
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

  t.test("grown-ups: a player without recorded practice is told what fills the page, and that the Goods Yard does not", async (t) => {
    const says = /Today's train or Practice fills this page\. The Goods Yard earns miles, but it does not show here\./, row = async (G) => { const { text } = await download(G, '.copies [data-copy]'); await putFile(G, text); return (await G.page.innerText('.both tbody tr:first-child')).replace(/\s+/g, ' ').trim(); };
    const never = await open(t); await grownUps(never); assert.match(await never.page.innerText('.results .lead'), says); assert.match(await never.page.innerText('.people'), /Nothing yet/);
    const yard = await open(t, { save: { miles: 90, yard: { level: 0, good: 1, hard: 0 } } }); await grownUps(yard); assert.equal(await yard.page.innerText('#resultTitle'), 'Nothing to show yet'); assert.match(await yard.page.innerText('.results .lead'), says); assert.match(await yard.page.innerText('.people'), /90 miles/);
    assert.equal(await row(yard), 'Last recorded practice Not known Not known');
    const old = await open(t, { save: { miles: 90, know: missed() } }); await grownUps(old); assert.doesNotMatch(await old.page.innerText('main'), /Goods Yard|Nothing to show/); assert.match(await old.page.innerText('.people'), /Last recorded practice: Today/); assert.equal(await old.page.locator('.states li').count() > 0, true);
    assert.equal(await row(old), 'Last recorded practice Today Today');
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
    // Both sides of a copy with the widest things that can stand there: a long label, a date and Newer.
    const text = await G.run(() => { const old = JSON.parse(Save.open(localStorage).copy(['engine']).text), day = Memory.dayOf(); old.players[0].save.know.days = { [day - 100]: { asked: 9, right: 9 } }; const s = Game.state.save; s.know.days = { [day - 90]: { asked: 9, right: 9 } }; Game.store(); return JSON.stringify(old); });
    await putFile(G, text); assert.match(await G.page.innerText('.both'), /Newer[^]*Last recorded practice/); await fits('both sides of a copy', true);
    assert.deepEqual(await G.run(() => { const r = document.querySelector('.both').getBoundingClientRect(); return [...document.querySelectorAll('.both *')].filter((e) => { const q = e.getBoundingClientRect(); return q.width && (q.right > r.right || q.left < r.left || e.scrollWidth > e.clientWidth + 1 && e.matches('th, td')); }).map((e) => e.outerHTML); }), [], 'inside the frame'); await G.page.click('main [data-act=report]');
    await G.page.click('[data-change=engine]'); await fits('choosing a picture', size[1] < 600 && size[0] < 400);
  });

  // A child answers the first question of today's train in one window and leaves it.
  const oneAnswer = async (G) => { await G.play('daily'); await G.answer(); await G.phase('ask', 2); const waiting = await G.text(); await G.leave(); return waiting; };
  const alarm = (G) => G.page.isVisible('#alarm'), boxed = (G) => G.page.isVisible('#box');

  t.test('two windows: changing the sound in the old one keeps the question, the score and what has to come back', async (t) => {
    const A = await open(t), B = await open(t, { beside: A }); await B.page.goto(`${GAME}?debug&flat`); // B waits on the front page
    await B.run(() => window.addEventListener('storage', (e) => e.stopImmediatePropagation(), true)); // as in a window that was asleep: nothing tells it
    await A.play('daily'); await A.answer(false); await A.next(); await A.phase('ask', 2); const waiting = await A.text(); await A.leave(); const was = await A.saved();
    await B.page.click('#soundButton');
    const now = await A.saved(); assert.equal(now.sound, true); assert.deepEqual({ ...now, sound: false }, was); assert.equal(now.daily.at, 1); assert.equal(Object.keys(now.know.facts).length, 1);
    await A.home(); assert.match(await A.page.innerText('.today'), /Waiting at question 2 of 24/); await A.play('daily'); assert.equal(await A.text(), waiting);
    assert.deepEqual([await alarm(A), await alarm(B), await boxed(B)], [false, false, false]);
  });

  t.test('two windows: one with nothing in play takes up the newer progress by itself, and plays on from there', async (t) => {
    const A = await open(t), B = await open(t, { beside: A }), waiting = await oneAnswer(A);
    await B.page.waitForFunction(() => /Waiting at question 2/.test(document.querySelector('.today').innerText)); // nobody touched it
    await B.play('daily'); assert.equal(await B.text(), waiting); await B.answer(); await B.phase('ask', 3); await B.leave();
    await A.page.waitForFunction(() => /Waiting at question 3/.test(document.querySelector('.today').innerText));
    await A.play('practice', n('t348')); await A.set(3); await B.page.click('#shedButton'); await B.page.click('#shed [data-close]');
    assert.deepEqual([await alarm(A), await alarm(B)], [false, false]); assert.equal((await A.saved()).daily.at, 2); assert.equal((await A.saved()).stamps.t348, 3);
    await B.page.waitForFunction(() => document.querySelector('#milesTotal').textContent === String(Game.state.save.miles) && Game.state.save.stamps.t348 === 3);
  });

  t.test('two windows: play in both is told at once, can go into a copy, and the newer progress is taken up only when asked', async (t) => {
    const A = await open(t, { save: { miles: 640 } }), B = await open(t, { beside: A });
    await B.play('practice', n('t348')); await B.answer(); await B.phase('ask', 2); await oneAnswer(A); const was = await A.saved();
    assert.equal(await boxed(B), false); await B.answer(); await B.page.waitForSelector('#box[open]');
    assert.match(await B.page.innerText('#box'), /two windows[^]*another window[^]*not being saved/i); assert.deepEqual(await A.saved(), was, 'nothing was written over');
    const copy = JSON.parse((await download(B, '#box [data-copy]')).text); assert.deepEqual(copy.players.map((p) => [p.picture, p.save.daily.at, Object.values(p.save.know.days)[0].asked]), [['engine', 0, 2]]);
    await B.page.click('#box [data-close]'); for (let i = 3; i <= 10; i++) { await B.phase('ask', i); await B.answer(); } await B.results(); // the game goes on
    assert.equal(await boxed(B), false, 'told once'); assert.equal(await alarm(B), true); assert.deepEqual(await A.saved(), was);
    await B.page.click('[data-act=home]'); await B.page.click('#driverButton'); await B.page.click('[data-drive=engine]'); assert.equal(await boxed(B), true, 'not dropped by choosing a player');
    await B.page.click('#box [data-newest]'); await B.page.waitForSelector('.today'); assert.match(await B.page.innerText('.today'), /Waiting at question 2 of 24/);
    assert.deepEqual([await alarm(B), await boxed(B), await alarm(A)], [false, false, false]); await B.page.click('#soundButton'); assert.equal((await A.saved()).daily.at, 1);
  });

  t.test('two windows: two players play side by side without a word about it', async (t) => {
    const A = await open(t, { save: { miles: 640 } }); await second(A, { year: 2, met: true, miles: 90 }); await A.home(); await A.page.click('[data-drive=engine]');
    const B = await open(t, { beside: A }); await B.page.click('[data-drive=bell]'); await A.play('practice', n('t348')); await B.play('daily');
    for (let i = 1; i <= 3; i++) { await A.phase('ask', i); await B.phase('ask', i); await A.answer(); await B.answer(); }
    await A.leave(); await B.leave(); assert.deepEqual([await alarm(A), await alarm(B), await boxed(A), await boxed(B)], [false, false, false, false]);
    assert.match(await bar(A), /^Engine, 640/); assert.match(await bar(B), /^Bell, 90/); assert.match(await B.page.innerText('.today'), /Waiting at question 4/); assert.doesNotMatch(await A.page.innerText('.today'), /Waiting/);
  });

  t.test('two windows: a copy put back, another picture and a removed player reach the window that was left open', async (t) => {
    const A = await open(t, { save: { miles: 640 } }), B = await open(t, { beside: A }); await grownUps(A); const copy = await download(A, '.copies [data-copy]');
    await A.page.click('[data-act=home]'); await A.play('practice', n('t348')); await A.set(3); await A.page.click('[data-act=home]'); await grownUps(A);
    await putFile(A, copy.text); await A.page.check('input[value=replace]'); await A.page.click('[data-put]');
    await B.page.waitForFunction(() => /640/.test(document.querySelector('#shedButton').innerText) && !Game.state.save.stamps.t348); await B.page.click('#soundButton'); assert.equal((await A.saved()).miles, 640);
    await A.page.click('[data-change=engine]'); await A.page.click('[data-picture=whistle]'); await A.page.click('[data-settle]');
    await B.page.waitForFunction(() => /Whistle/.test(document.querySelector('#driverButton').innerText)); await B.page.waitForSelector('.today');
    await A.run((save) => { const book = Save.open(localStorage); book.add('bell'); book.choose('bell'); book.store({ ...Save.fresh(), ...save }); }, { sound: false, year: 2, met: true, miles: 90 }); await A.home(); await A.page.click('[data-drive=bell]'); await grownUps(A);
    await A.page.click('[data-remove=whistle]'); await A.page.fill('#typed', 'whistle'); await A.page.click('[data-drop]');
    await B.page.waitForFunction(() => /^Bell/.test(document.querySelector('#driverButton').innerText.trim())); assert.equal(await alarm(B), false); assert.equal(await bar(B), 'Bell, 90 miles, Sound off');
  });

  t.test('two windows: a player removed in the middle of a game can still go into a copy', async (t) => {
    const A = await open(t, { save: { miles: 640 } }); await second(A, { year: 2, met: true, miles: 90 }); await A.home(); await A.page.click('[data-drive=bell]');
    const B = await open(t, { beside: A }); await B.page.click('[data-drive=engine]'); await B.play('practice', n('t348')); await B.answer(); await B.phase('ask', 2);
    await grownUps(A); await A.page.click('[data-remove=engine]'); await A.page.fill('#typed', 'engine'); await A.page.click('[data-drop]');
    await B.answer(); await B.page.waitForSelector('#box[open]'); assert.match(await B.page.innerText('#box'), /removed/);
    const copy = JSON.parse((await download(B, '#box [data-copy]')).text); assert.deepEqual(copy.players.map((p) => [p.picture, p.save.miles]), [['engine', 640]]);
    await B.page.click('#box [data-newest]'); await B.page.waitForSelector('.today'); assert.equal(await bar(B), 'Bell, 90 miles, Sound off'); assert.deepEqual((await players(B)).map((p) => p.miles), [90]);
  });

  for (const size of SIZES) t.test(`the message about two windows fits on a ${size.join(' by ')} screen`, async (t) => {
    const G = await open(t, { size, save: { miles: 640 } }); await G.play('practice', n('t348'));
    await G.run(() => { const s = JSON.parse(localStorage.getItem('number-line-v1')); s.miles = 700; localStorage.setItem('number-line-v1', JSON.stringify(s)); }); await G.answer(); await G.page.waitForSelector('#box[open]');
    const [over, small] = await G.run(() => { const d = document.querySelector('#box'), r = d.getBoundingClientRect(); return [[d.scrollHeight - d.clientHeight, d.scrollWidth - d.clientWidth, -r.left, r.right - innerWidth, -r.top, r.bottom - innerHeight].filter((x) => x > 0.5), [...d.querySelectorAll('button')].filter((b) => b.getBoundingClientRect().height < 43.5).map((b) => b.innerText)]; });
    assert.deepEqual([over, small], [[], []]);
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
};
