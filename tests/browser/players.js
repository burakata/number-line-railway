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
};
