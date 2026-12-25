/* The Goods Yard: played by the taps, drags and keys of a child. The sums are the ones the game makes. */
const assert = require('node:assert/strict');
const { open, SIZES } = require('./open.js');

const track = (level, good = 0, hard = 0) => ({ yard: { level, good, hard } });

module.exports = (t) => {
  // What is in the yard now. A pile that is still on its way has already been counted.
  const look = (G) => G.run(() => { const { y, over, held, typed, at } = __yard(); return { op: y.task.op, a: y.task.a, b: y.task.b, answer: y.task.answer, level: y.task.level, text: y.task.text, kinds: y.kinds, bay: y.kinds.map(y.bay), train: y.kinds.map(y.train), tidy: y.tidy(), over, held, typed, at }; });
  const enter = async (G) => { await G.page.click('.posters [data-act=yard]'); await G.page.waitForSelector('.goods'); };
  const spot = (id) => `[data-at="${id}"]`, says = (G) => G.page.innerText('.says');
  // Two taps: the pile, then the place. The next tap brings a pile that is still moving there at once, as for a quick child.
  const move = async (G, from, to) => { await G.page.click(spot(from)); assert.equal((await look(G)).held, from); await G.page.click(spot(to)); await G.page.waitForSelector('.fly', { state: 'detached' }); };
  // Works the columns as they are taught, the ones first. swaps: how many exchanges it took.
  async function work(G, how = move) {
    let swaps = 0;
    for (const c of (await look(G)).kinds) {
      const { op, train, bay } = await look(G);
      if (op === '+') {
        if (train[c].n) await how(G, `train${c}`, `yard${c}`);
        if ((await look(G)).bay[c] > 9) { swaps++; await how(G, `yard${c}`, `yard${c + 1}`); }
      } else if (train[c].n) {
        if (bay[c] < train[c].n) { swaps++; if (!bay[c + 1]) { swaps++; await how(G, `yard${c + 2}`, `yard${c + 1}`); } await how(G, `yard${c + 1}`, `yard${c}`); }
        await how(G, `yard${c}`, `train${c}`);
      }
    }
    assert.equal((await look(G)).tidy, true);
    return swaps;
  }
  const write = async (G, n) => { if (!await G.page.isVisible('[data-press="1"]')) await G.page.click('[data-write]'); for (const k of String(n)) await G.page.click(`[data-press="${k}"]`); await G.page.click('[data-press=go]'); };
  // A wrong number for any sum is 0: every answer is more than 1, and 5 can be right.
  const whole = async (G) => { await work(G); await write(G, (await look(G)).answer); await G.page.waitForSelector('[data-next]'); };

  t.test('yard: the poster is there in Years 2, 3 and 4 and nowhere else', async (t) => {
    const G = await open(t), posters = [];
    for (let y = 0; y < 6; y++) { await G.page.click('[data-open=years]'); await G.page.click(`.yearlist [data-year="${y}"]`); posters.push(await G.run(() => [...document.querySelectorAll('.poster strong')].map((x) => x.textContent).join(', '))); }
    const three = 'Gem mine, Practice, Fast games', four = 'Gem mine, Practice, Goods Yard, Fast games'; assert.deepEqual(posters, [three, four, four, four, three, three]);
  });

  t.test('yard: an addition with an exchange, by taps, and the way back to the map', async (t) => {
    const G = await open(t, { save: { miles: 640, ...track(1) } }), before = { ...await G.run(() => Save.fresh()), ...await G.saved() }; await enter(G);
    const s = await look(G); assert.equal(s.op, '+'); assert.match(await says(G), /Unload the train/);
    assert.equal(await work(G), 1); assert.match(await says(G), /The yard is tidy\. Now write the answer/);
    const digits = (n) => String(n).padStart(2, '0').split(''); assert.deepEqual(await G.page.locator('.goods .total').allInnerTexts(), digits(s.answer)); assert.deepEqual(await G.page.locator('.goods .carry').allInnerTexts(), ['1', '']);
    await write(G, s.answer); await G.page.waitForSelector('[data-next]'); assert.match(await says(G), new RegExp(`Yes\\. ${s.a} \\+ ${s.b} = ${s.answer}\\. You earned 10 miles\\.`));
    assert.deepEqual(await G.saved(), { ...before, miles: 650, ...track(1, 1) }, 'the level and the miles are all that has changed');
    await G.page.click('[data-next]'); const n = await look(G); assert.notEqual(n.text, s.text); assert.equal(n.at, 1);
    await G.page.click('.out'); await G.page.waitForSelector('.posters'); assert.equal(await G.focus(), 'yard'); assert.match(await G.page.innerText('#shedButton'), /650 miles/);
  });

  t.test('yard: a subtraction with an exchange, by dragging', async (t) => {
    const G = await open(t, { save: track(2), size: [390, 844] }); await enter(G); const s = await look(G); assert.equal(s.op, '−');
    const middle = async (id) => { const b = await G.page.locator(spot(id)).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const drag = async (G, from, to) => { const m = G.page.mouse; await m.move(...await middle(from)); await m.down(); await m.move(...await middle(to), { steps: 4 }); assert.equal(await G.page.locator('.fly').count(), 1); await m.up(); assert.equal(await G.page.locator('.fly').count(), 0); assert.equal((await look(G)).held, null); };
    assert.equal(await work(G, drag), 1); assert.equal(await G.page.locator('.goods .upper s').count(), 1, 'the digit that was opened is crossed out');
    await write(G, s.answer); await G.page.waitForSelector('[data-next]'); assert.deepEqual((await G.saved()).yard, { level: 2, good: 1, hard: 0 });
  });

  t.test('yard: three digits, with every pile in its place at the end', async (t) => {
    const G = await open(t, { save: track(5), size: [568, 320] }); await enter(G);
    for (let i = 0; i < 2; i++) { assert.equal(await work(G), 2); const s = await look(G); assert.equal(s.bay[0] + 10 * s.bay[1] + 100 * s.bay[2], s.answer); await write(G, s.answer); await G.page.waitForSelector('[data-next]'); await G.page.click('[data-next]'); }
  });

  t.test('yard: a move that cannot be made says why, a wrong answer is shown as its load, and neither ends the sum', async (t) => {
    const G = await open(t, { save: track(1, 2) }); await enter(G); const s = await look(G);
    await G.page.click(spot('train0')); await G.page.click(spot('yard1')); assert.match(await says(G), /These are\s+crates\. They go in the ones|These are crates/); assert.deepEqual((await look(G)).bay, s.bay);
    await write(G, 5); assert.match(await says(G), /Not yet\. The train still has/); assert.equal((await look(G)).typed, '');
    await work(G); await write(G, s.answer + 1); assert.match(await says(G), /would be[^]*The yard has/); assert.equal(await G.page.locator('[data-next]').count(), 0);
    await G.page.click('[data-undo]'); assert.match(await says(G), /One step back/); assert.equal((await look(G)).tidy, false); await move(G, 'train1', 'yard1'); // the last move was the pallets
    await write(G, s.answer); await G.page.waitForSelector('[data-next]'); assert.deepEqual((await G.saved()).yard, { level: 1, good: 2, hard: 0 }, 'two mistakes: the sum counts neither way');
  });

  t.test('yard: hints lead through a whole sum, and two hard sums in a row make the next one easier', async (t) => {
    const G = await open(t, { save: track(2, 0, 1) }); await enter(G);
    for (let i = 0; i < 9 && !(await look(G)).tidy; i++) { // the first hint says where to look, the second what to do
      await G.page.click('[data-hint]'); assert.equal(await G.page.locator('.lit').count(), 1); await G.page.click('[data-hint]');
      const [from, to] = await G.run(() => __yard().lit); assert.equal(await G.page.locator('.lit').count(), 2); await move(G, from, to);
    }
    const s = await look(G); await write(G, s.answer); await G.page.waitForSelector('[data-next]'); const kept = await G.saved(); assert.deepEqual(kept.yard, { level: 1, good: 0, hard: 0 }); assert.equal(kept.miles, 10, 'as many miles as without help');
    assert.doesNotMatch(await says(G), /easier|harder/i); await G.page.click('[data-next]'); assert.equal((await look(G)).level, 1);
  });

  t.test('yard: reading one hint again costs nothing more, and holding H down asks once', async (t) => {
    const G = await open(t, { save: track(2) }); await enter(G);
    for (let i = 0; i < 4; i++) await G.page.click('[data-hint]'); assert.equal(await G.page.locator('.lit').count(), 2); await whole(G); assert.deepEqual((await G.saved()).yard, { level: 2, good: 0, hard: 0 });
    await G.page.click('[data-next]'); for (let i = 0; i < 4; i++) await G.page.keyboard.down('h'); await G.page.keyboard.up('h');
    assert.equal(await G.page.locator('.lit').count(), 1, 'still the first step of the hint'); await whole(G); assert.deepEqual((await G.saved()).yard, { level: 2, good: 1, hard: 0 });
  });

  t.test('yard: going up after a hint or a mistake is not called a row without help', async (t) => {
    const G = await open(t, { save: track(0, 1) }); await enter(G); await write(G, 0); await whole(G); await G.page.click('[data-next]'); await whole(G); await G.page.click('[data-next]');
    await G.page.click('[data-hint]'); await whole(G); assert.equal((await G.saved()).yard.level, 1); assert.match(await says(G), /You earned 10 miles\.\s+Harder sums come next\.$/); assert.doesNotMatch(await says(G), /in a row|no help/i);
  });

  t.test('yard: three clean sums go up a level, five are a visit, and the level is there after a reload', async (t) => {
    const G = await open(t, { save: track(0) }); await enter(G);
    for (let i = 1; i <= 5; i++) {
      assert.equal(await G.page.getAttribute('.count-of', 'aria-label'), `Sum ${i} of 5`); assert.equal((await look(G)).level, i > 3 ? 1 : 0); await whole(G);
      if (i === 3) assert.match(await says(G), /Harder sums come next/); if (i < 5) await G.page.click('[data-next]');
    }
    assert.match(await says(G), /That was 5 sums and 50 miles\./); assert.equal((await G.saved()).miles, 50); assert.match(await G.page.innerText('.goods .pad'), /5 more sums\s+Back to the map/); await G.page.click('.leave'); await G.page.waitForSelector('.posters');
    await G.home(); assert.deepEqual((await G.saved()).yard, { level: 1, good: 2, hard: 0 }); await enter(G); const s = await look(G); assert.deepEqual([s.level, s.at], [1, 0]);
  });

  t.test('yard: a sum gives its miles once: none half way, the same with a hint and a mistake, none again from the map or a reload', async (t) => {
    const G = await open(t, { save: { miles: 640, ...track(1) } }), miles = async () => (await G.saved()).miles, map = async () => { await G.page.click('.out'); await G.page.waitForSelector('.posters'); };
    await enter(G); await G.page.click('[data-hint]'); await write(G, 5); await move(G, 'train0', 'yard0'); assert.equal(await miles(), 640); await map(); assert.equal(await miles(), 640); await enter(G);
    await move(G, 'yard0', 'yard1'); await move(G, 'train1', 'yard1'); const s = await look(G); await write(G, s.answer + 1); assert.equal(await miles(), 640); await write(G, s.answer); await G.page.waitForSelector('[data-next]');
    assert.equal(await miles(), 650); assert.equal(await G.page.textContent('#milesTotal'), '650'); for (const k of ['Escape', 'u', '1', 'h']) await G.page.keyboard.press(k); assert.equal(await miles(), 650);
    await map(); assert.equal(await miles(), 650); await enter(G); const n = await look(G); assert.deepEqual([n.over, n.at], [false, 1]); assert.equal(await miles(), 650); await G.home(); await enter(G); assert.equal((await look(G)).over, false); assert.equal(await miles(), 650);
  });

  t.test('yard: the miles of a sum are added to what the same player has just earned in another window', async (t) => {
    const G = await open(t, { save: { miles: 640, ...track(1) } }); await enter(G);
    const W = await open(t, { beside: G }); await enter(W); await whole(W); await whole(G);
    const s = await G.saved(); assert.deepEqual([s.miles, s.yard], [660, { level: 1, good: 2, hard: 0 }]);
  });

  t.test('yard: a sum from another level gives its miles and leaves the level alone, whichever of the two is higher', async (t) => {
    for (const [from, to, mistakes] of [[track(0, 2), 1, 0], [track(2, 0, 1), 1, 3]]) {
      const G = await open(t, { save: { miles: 640, ...from } }); await enter(G); const W = await open(t, { beside: G }); await enter(W);
      for (let i = 0; i < mistakes; i++) await write(W, 0); await whole(W); assert.deepEqual((await G.saved()).yard, { level: to, good: 0, hard: 0 });
      await G.page.waitForFunction((to) => Game.state.save.yard.level === to, to); await G.page.bringToFront(); assert.equal((await look(G)).level, from.yard.level); // Chrome slows a window behind another one down
      await whole(G);
      const s = await G.saved(); assert.deepEqual([s.miles, s.yard], [660, { level: to, good: 0, hard: 0 }]); assert.doesNotMatch(await says(G), /Harder/);
      await G.page.click('[data-next]'); assert.equal((await look(G)).level, to); await whole(G); assert.deepEqual((await G.saved()).yard, { level: to, good: 1, hard: 0 });
    }
  });

  t.test('yard: an early right answer stays in the box after Undo, and a wrong one after it means writing it again', async (t) => {
    const G = await open(t, { save: { miles: 640, ...track(0) } }), miles = async () => (await G.saved()).miles, first = async () => { const { op } = await look(G); await move(G, ...(op === '+' ? ['train0', 'yard0'] : ['yard0', 'train0'])); };
    const early = async () => { const { answer } = await look(G); await write(G, answer); assert.match(await says(G), /is right\. Now make the yard show it/); await first(); await G.page.click('[data-undo]'); assert.equal(await G.page.textContent('.answer'), String(answer), 'it still counts, so it is still there'); return answer; };
    await enter(G); await early(); assert.equal(await miles(), 640); await work(G); await G.page.waitForSelector('[data-next]'); assert.equal(await miles(), 650); await G.page.click('[data-next]');
    const answer = await early(); await write(G, answer + 1); assert.match(await says(G), /Not yet/); assert.equal((await look(G)).typed, ''); await work(G);
    assert.equal((await look(G)).over, false); assert.match(await says(G), /Now write the answer/); assert.equal(await miles(), 650);
    await write(G, answer); await G.page.waitForSelector('[data-next]'); assert.equal(await miles(), 660); await G.page.click('[data-next]');
    const same = await early(); await write(G, same); assert.match(await says(G), /is right/, 'written again, not behind the one that was there'); await work(G); await G.page.waitForSelector('[data-next]'); assert.equal(await miles(), 670);
  });

  t.test('yard: the miles of a sum can open a new train, and the yard says so once', async (t) => {
    const G = await open(t, { save: { miles: 890, ...track(0, 2) } }); await enter(G); await whole(G); assert.match(await says(G), /New train: Bluebell\. It is waiting in the engine shed/);
    await G.page.click('[data-next]'); await whole(G); assert.doesNotMatch(await says(G), /New train/); assert.equal((await G.saved()).miles, 910);
  });

  t.test('yard: a sum left half way is still there after a look at the map', async (t) => {
    const G = await open(t, { save: track(1) }); await enter(G); await move(G, 'train0', 'yard0'); const s = await look(G);
    await G.page.click('.out'); await G.page.waitForSelector('.posters'); await enter(G); assert.deepEqual(await look(G), s);
    await G.page.click(spot('train1')); await G.page.click(spot('yard1')); await G.run(() => document.querySelector('.out').click()); // while the pile is still on its way
    await G.page.waitForSelector('.posters'); await enter(G); assert.equal((await look(G)).train[1].moved, true); assert.equal(await G.page.getAttribute(spot('train1'), 'aria-label'), 'Train, tens: empty');
  });

  t.test("yard: the level belongs to one player, is in a copy, and another player starts at the first level with a new sum", async (t) => {
    const G = await open(t, { save: { miles: 640, ...track(3, 2) } }); await enter(G); const s = await look(G); await whole(G); await G.page.click('[data-next]'); assert.equal((await look(G)).level, 4, s.text); await G.page.click('.out');
    assert.deepEqual(await G.run(() => { const f = Save.read(Save.open(localStorage).copy().text); return [f.left, f.players[0].save.yard]; }), [0, { level: 4, good: 0, hard: 0 }]);
    await G.run(() => { const book = Save.open(localStorage); book.add('bell'); book.choose('bell'); book.store({ ...Save.fresh(), year: 2, met: true, sound: false }); book.choose('engine'); });
    await G.page.click('#driverButton'); await G.page.click('[data-drive=bell]'); await enter(G); assert.deepEqual([(await look(G)).level, (await look(G)).at], [0, 0]); await whole(G);
    assert.deepEqual(await G.run(() => { const book = Save.open(localStorage); return ['engine', 'bell'].map((id) => { const { yard, miles } = book.choose(id).save; return [yard, miles]; }); }), [[{ level: 4, good: 0, hard: 0 }, 650], [{ level: 0, good: 1, hard: 0 }, 10]]);
  });

  // Puts a file back by the buttons a grown-up would use. choice null: looks at both sides and cancels.
  const restore = async (G, text, choice) => {
    await G.page.click('#main [data-act=report]'); const [box] = await Promise.all([G.page.waitForEvent('filechooser'), G.page.click('.copies [data-file]')]); await box.setFiles({ name: 'copy.json', mimeType: 'application/json', buffer: Buffer.from(text) });
    await G.page.waitForSelector('.both'); if (choice) { await G.page.check(`input[value=${choice}]`); await G.page.click('[data-put]'); assert.match(await G.page.innerText('.copies .said'), /The copy is back/); } else await G.page.click('main [data-act=report]');
    await G.page.click('[data-act=home]'); await G.page.waitForSelector('.posters');
  };
  const map = async (G) => { await G.page.click('.out'); await G.page.waitForSelector('.posters'); }, copyOf = (G, id) => G.run((id) => Save.open(localStorage).copy([id]).text, id);

  t.test('yard: a copy put back over this player starts a new visit, from a sum left half way and from a finished one', async (t) => {
    const G = await open(t, { save: { miles: 80, ...track(1) } }); await enter(G); await whole(G); const text = await copyOf(G, 'engine');
    await G.page.click('[data-next]'); await whole(G); await G.page.click('[data-next]'); await move(G, 'train0', 'yard0'); const half = await look(G); assert.equal(half.at, 2);
    await map(G); await restore(G, text, null); await enter(G); assert.deepEqual(await look(G), half, 'cancelled: the sum is still there');
    const fresh = async () => { const s = await look(G); assert.deepEqual([s.at, s.level, s.over, s.typed, s.train.some((x) => x.moved)], [0, 1, false, '', false]); assert.equal(await G.page.getAttribute('.count-of', 'aria-label'), 'Sum 1 of 5'); const { miles, yard } = await G.saved(); assert.deepEqual([miles, yard], [90, { level: 1, good: 1, hard: 0 }]); };
    await map(G); await restore(G, text, 'replace'); await enter(G); await fresh();
    await whole(G); assert.equal((await G.saved()).miles, 100); await map(G); await restore(G, text, 'replace'); await enter(G); await fresh();
  });

  t.test('yard: a copy of another player leaves the visit alone, and one that takes the place of a player who has not started does not', async (t) => {
    const G = await open(t, { save: { miles: 80, ...track(1) } }); await G.run(() => { const book = Save.open(localStorage); book.add('bell'); book.choose('bell'); book.store({ ...Save.fresh(), year: 2, met: true, sound: false, miles: 140 }); book.choose('engine'); }); const bell = await copyOf(G, 'bell');
    await G.run(() => { const book = Save.open(localStorage); book.choose('bell'); book.store({ ...book.load().save, miles: 150 }); book.choose('engine'); });
    await enter(G); await whole(G); await G.page.click('[data-next]'); await move(G, 'train0', 'yard0'); const half = await look(G); await map(G); await restore(G, bell, 'replace'); await enter(G); assert.deepEqual(await look(G), half);
    const N = await open(t); await enter(N); await write(N, 0); await map(N); await restore(N, JSON.stringify({ ...JSON.parse(bell), players: [{ picture: 'engine', save: JSON.parse(bell).players[0].save }] }), 'add'); assert.match(await N.page.innerText('#shedButton'), /140 miles/);
    await enter(N); await whole(N); assert.deepEqual((await N.saved()).yard, { level: 0, good: 1, hard: 0 }, 'a new sum: the mistake was made in the visit before');
  });

  // What stands in each box under the line, and how it looks. sum: a sum of our own in place of the one the game would make.
  const boxes = (G) => G.page.locator('.answer .total').allTextContents(), row = (G) => G.page.getAttribute('.answer', 'class'), keys = async (G, text) => { for (const k of text) await G.page.click(`[data-press="${k}"]`); };
  const given = (G, a, op, b, level) => G.run(([a, op, b, level]) => { const { make } = Yard; Yard.make = () => { Yard.make = make; return Yard.task(a, op, b, level); }; }, [a, op, b, level]);

  t.test('yard: the child writes the answer under the line, and the game fills in only what was done by hand', async (t) => {
    const G = await open(t, { save: track(1, 1) }); await given(G, 27, '+', 34, 1); await enter(G);
    assert.equal(await G.page.innerText('.sum'), '27 + 34'); assert.equal(await G.page.locator('.top [data-write]').count(), 0); assert.deepEqual(await boxes(G), ['', '']);
    const quiet = async () => { const says = await G.page.locator('.written [aria-label], .written .sr').evaluateAll((all) => all.map((e) => e.getAttribute('aria-label') || e.textContent).join(' ')); assert.doesNotMatch(says, /61|makes [16]\b/); return says; };
    await move(G, 'train0', 'yard0'); assert.deepEqual(await boxes(G), ['', '11']); assert.equal(await G.page.locator('.answer .full').count(), 1); await quiet();
    await move(G, 'yard0', 'yard1'); assert.deepEqual(await boxes(G), ['', '']); assert.deepEqual(await G.page.locator('.goods .carry').allInnerTexts(), ['1', '']); await quiet();
    await move(G, 'train1', 'yard1'); assert.deepEqual(await boxes(G), ['', '']); assert.match(await quiet(), /Answer: empty/); assert.match(await says(G), /Now write the answer under the line\./);
    await keys(G, '5'); assert.deepEqual(await boxes(G), ['', '5']); await keys(G, '1'); assert.deepEqual(await boxes(G), ['5', '1']); assert.equal(await G.page.getAttribute('.answer', 'aria-label'), 'Answer: 51');
    await G.page.click('[data-press=go]'); assert.match(await says(G), /51 would be\s+5\s+pallets and 1\s+crate\.\s+The yard has\s+6\s+pallets and 1\s+crate\./); assert.deepEqual(await boxes(G), ['5', '1']); assert.match(await row(G), /\bbad\b/);
    await keys(G, '6'); assert.deepEqual(await boxes(G), ['', '6'], 'a new number, not more digits behind the wrong one'); assert.doesNotMatch(await row(G), /\bbad\b/);
    await keys(G, '1'); assert.doesNotMatch(await row(G), /\bok\b/); await G.page.click('[data-press=go]'); await G.page.waitForSelector('[data-next]'); assert.deepEqual(await boxes(G), ['6', '1']); assert.match(await row(G), /\bok\b/);
    assert.equal(await G.page.evaluate(() => getComputedStyle(document.querySelector('.answer .total')).backgroundColor), 'rgb(34, 112, 74)');
  });

  t.test('yard: a wrong number leaves the boxes with the next thing the child does, and a full column is seen again', async (t) => {
    const G = await open(t, { save: track(1, 1) }); await given(G, 27, '+', 34, 1); await enter(G); await move(G, 'train0', 'yard0'); await move(G, 'train1', 'yard1');
    await keys(G, '70'); assert.deepEqual(await boxes(G), ['7', '0'], 'the written number takes the place of the full column'); assert.equal(await G.page.locator('.answer .full').count(), 0);
    await G.page.click('[data-press=go]'); assert.deepEqual(await boxes(G), ['7', '0']); await G.page.click(spot('yard0')); assert.deepEqual(await boxes(G), ['', '11']);
    await G.page.click(spot('yard0')); await keys(G, '7'); await G.page.click('[data-press=rub]'); assert.deepEqual(await boxes(G), ['', '11']);
    await write(G, 70); await map(G); await enter(G); assert.deepEqual(await boxes(G), ['', '11'], 'nor does it wait for the child to come back');
  });

  t.test('yard: an answer with fewer digits goes to its own places, and nothing says beforehand how long it is', async (t) => {
    for (const [a, b, want] of [[605, 517, ['', '8', '8']], [100, 99, ['', '', '1']]]) {
      const G = await open(t, { save: track(5, 1) }); await given(G, a, '−', b, 5); await enter(G); await work(G);
      assert.deepEqual(await boxes(G), ['', '', '']); const looks = await G.page.locator('.answer .total').evaluateAll((all) => all.map((e) => { const s = getComputedStyle(e); return [s.backgroundColor, s.borderColor, s.boxShadow, e.className].join(); })); assert.equal(new Set(looks).size, 1, 'the boxes look the same');
      await keys(G, want.join('')); assert.deepEqual(await boxes(G), want); await G.page.click('[data-press=go]'); await G.page.waitForSelector('[data-next]'); assert.deepEqual(await boxes(G), want);
    }
  });

  t.test('yard: there is one box for each column, so another digit is not taken', async (t) => {
    const G = await open(t, { save: track(1, 1) }); await given(G, 47, '+', 38, 1); await enter(G); await keys(G, '715'); assert.deepEqual(await boxes(G), ['7', '1']); assert.equal((await look(G)).typed, '71');
    await G.page.click('[data-press=rub]'); assert.deepEqual(await boxes(G), ['', '7']); await G.page.click('[data-press=rub]'); await keys(G, '0'); await keys(G, '85'); assert.deepEqual(await boxes(G), ['8', '5'], 'a zero in front is no digit of the number');
  });

  t.test('yard: a right answer given early is green under the line, also over a full column', async (t) => {
    const G = await open(t, { save: track(1, 1) }); await given(G, 27, '+', 34, 1); await enter(G); await write(G, 61); assert.match(await says(G), /Yes, 61 is right\. Now make the yard show it/); assert.match(await row(G), /\bok\b/);
    await move(G, 'train0', 'yard0'); assert.deepEqual(await boxes(G), ['6', '1']); assert.match(await row(G), /\bok\b/); await move(G, 'yard0', 'yard1'); await move(G, 'train1', 'yard1'); await G.page.waitForSelector('[data-next]');
  });

  t.test('yard: the first sum of a level is a worked example, the next ones are blank, and a reload does not bring it back', async (t) => {
    const G = await open(t, { save: track(0) }), example = () => G.run(() => __yard().y.example); await enter(G); assert.equal(await example(), true);
    const digits = async () => { const { answer, kinds } = await look(G); return String(answer).padStart(kinds.length, ' ').split('').map((d) => d.trim()); };
    await work(G); assert.deepEqual(await boxes(G), await digits(), 'the game shows it'); assert.match(await says(G), /Now write the answer over the grey numbers/); assert.equal(await G.page.locator('.answer .shown').count(), String((await look(G)).answer).length, 'every digit in grey, also when the answer is short'); assert.equal((await look(G)).over, false, 'and the child writes it');
    await keys(G, '9'); assert.deepEqual(await boxes(G), ['', '9']); await G.page.click('[data-press=rub]'); assert.deepEqual(await boxes(G), await digits());
    await write(G, 0); await write(G, (await look(G)).answer); await G.page.waitForSelector('[data-next]'); assert.deepEqual((await G.saved()).yard, { level: 0, good: 0, hard: 0 }, 'one mistake: as if nothing had been done');
    const blank = async () => { assert.equal(await example(), false); await work(G); assert.deepEqual(await boxes(G), ['', '']); await write(G, (await look(G)).answer); await G.page.waitForSelector('[data-next]'); };
    await G.page.click('[data-next]'); await blank(); await map(G); await enter(G); await blank(); await G.page.click('[data-next]'); await blank(); assert.equal((await G.saved()).yard.level, 1);
    await G.page.click('[data-next]'); assert.deepEqual([(await look(G)).level, await example()], [1, true], 'a new level'); await whole(G); await G.home(); await enter(G); assert.deepEqual([(await look(G)).level, await example()], [1, false]);
  });

  t.test('yard: at the top level three clean sums in a row do not bring the worked example back, nor does a reload after them', async (t) => {
    const G = await open(t, { save: track(5, 2) }), example = () => G.run(() => __yard().y.example); await enter(G); assert.equal(await example(), false); await whole(G); await G.page.click('[data-next]'); assert.deepEqual([(await look(G)).level, await example()], [5, false]);
    await G.home(); await enter(G); assert.deepEqual([(await look(G)).level, await example()], [5, false]);
  });

  t.test('yard: a copy put in the place of this player at the start of a level brings its worked example', async (t) => {
    const G = await open(t, { save: { miles: 80, ...track(2) } }); await enter(G); const text = await copyOf(G, 'engine'); await whole(G); await G.page.click('[data-next]'); assert.equal(await G.run(() => __yard().y.example), false);
    await map(G); await restore(G, text, 'replace'); await enter(G); assert.equal(await G.run(() => __yard().y.example), true);
  });

  t.test('yard: on a low screen the row of boxes is one button that opens the keys, also by keyboard', async (t) => {
    const G = await open(t, { save: track(5, 1), size: [568, 320] }); await enter(G); assert.equal(await G.page.locator('.written button').count(), 1); const b = await G.page.locator('.answer').boundingBox(); assert.ok(b.height >= 44 && b.width > 90, `${b.width} by ${b.height}`);
    const open1 = () => G.page.isVisible('[data-press="1"]'); assert.equal(await open1(), false);
    await G.page.mouse.click(b.x + 8, b.y + b.height - 5); assert.equal(await open1(), true, 'at its edge, away from the digits'); await G.page.click('.answer'); assert.equal(await open1(), false);
    await G.page.focus('.answer'); await G.page.keyboard.press('Enter'); assert.equal(await open1(), true); assert.equal(await G.run(() => document.activeElement.matches('.answer')), true, 'the place on the page is not lost'); await G.page.keyboard.press('0'); await G.page.keyboard.press('Enter'); assert.match(await says(G), /Not yet/);
  });

  t.test('yard: a player removed in another window leaves the yard, so the sum is nobody else\'s', async (t) => {
    const G = await open(t); await G.run(() => { const book = Save.open(localStorage); book.add('bell'); book.choose('bell'); book.store({ ...Save.fresh(), year: 2, met: true, sound: false }); }); await G.home(); await G.page.click('[data-drive=bell]'); await enter(G);
    const W = await open(t, { beside: G }); await W.run(() => { const book = Save.open(localStorage); book.choose('engine'); book.remove('bell', 'bell'); });
    await G.page.waitForSelector('.goods', { state: 'detached' });
  });

  t.test('yard: a whole sum by keyboard', async (t) => {
    const G = await open(t, { save: track(1), size: [390, 844] }), key = (k) => G.page.keyboard.press(k), on = () => G.run(() => document.activeElement.dataset.at);
    await G.page.focus('.posters [data-act=yard]'); await key('Enter'); await G.page.waitForSelector('.goods'); assert.equal(await on(), 'train0');
    const go = async (G, from, to) => { for (const id of [from, to]) { for (let i = 0; i < 9 && await on() !== id; i++) { const at = await on(); await key(!at ? 'ArrowUp' : at.slice(0, -1) !== id.slice(0, -1) ? (id.startsWith('yard') ? 'ArrowDown' : 'ArrowUp') : +at.slice(-1) < +id.slice(-1) ? 'ArrowLeft' : 'ArrowRight'); } assert.equal(await on(), id); await key(id === from ? 'Enter' : 'Space'); } await G.page.waitForSelector('.fly', { state: 'detached' }); };
    await work(G, go); const { answer } = await look(G); await key('9'); await key('Backspace'); await key('u'); assert.equal((await look(G)).tidy, false); await go(G, 'train1', 'yard1');
    for (const k of String(answer)) await key(k); assert.equal((await look(G)).typed, String(answer)); await key('Enter'); await G.page.waitForSelector('[data-next]'); await key('Enter'); assert.equal(await on(), 'train0'); assert.equal((await look(G)).at, 1);
    await key('Enter'); assert.equal((await look(G)).held, 'train0'); await key('Escape'); assert.equal((await look(G)).held, null);
  });

  for (const size of [...SIZES, [1024, 768], [1366, 650]]) t.test(`the yard fits on a ${size.join(' by ')} screen`, async (t) => {
    const G = await open(t, { size }); await enter(G); await G.run(() => document.fonts.ready.then(() => true));
    // The widest sums, at every step of the hints: each page is measured with nothing moving.
    assert.deepEqual(await G.run(() => {
      const out = [], page = document.documentElement, make = Yard.make, $ = (s) => document.querySelector(s), box = (e) => e.getBoundingClientRect(); let say = '';
      const over = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      const note = (what) => { if (!out.includes(what)) out.push(what); };
      const fits = () => {
        const name = `${__yard().y.task.text}, ${say}`;
        if (page.scrollWidth > innerWidth || page.scrollHeight > innerHeight || $('.goods').scrollHeight > innerHeight) note(`${name}: page ${page.scrollWidth} by ${page.scrollHeight}`);
        const all = [...document.querySelectorAll('.goods button')].filter((b) => b.getClientRects().length && !(__yard().over && b.closest('.train'))).map((b) => [b.dataset.at || b.textContent, box(b), b]);
        all.forEach(([what, r, b], i) => {
          if (r.width < 44 || r.height < 44 || r.left < 0 || r.top < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) note(`${name}: ${what} is ${Math.round(r.width)} by ${Math.round(r.height)}`);
          for (const [other, q, c] of all.slice(i + 1)) if (over(r, q) && !(b.dataset.at && c.closest('.pad'))) note(`${name}: ${what} touches ${other}`);
        });
        const s = $('.says'), inside = box(s), lines = [...s.children].map(box);
        if (lines[0].top < inside.top + 2 || lines.at(-1).bottom > inside.bottom - 2) note(`${name}: too long for its panel`);
        for (const x of document.querySelectorAll('.goods .name')) if (x.getClientRects().length && over(box(x.children[0]), box(x.children[1]))) note(`${name}: ${x.textContent} lies over its count`);
        for (const x of document.querySelectorAll('.goods .things svg')) { const r = box(x), q = box(x.closest('.spot')); if (r.width && (r.left < q.left - 1 || r.right > q.right + 1 || r.bottom > q.bottom + 1)) note(`${name}: the pile in ${x.closest(".spot").dataset.at} is bigger than its place, ${[r.left - q.left, q.right - r.right, q.bottom - r.bottom].map(Math.round)}`); }
        const w = $('.goods .written'), c = box($('.goods .columns')); if (c.left < box(w).left - 1 || c.right > box(w).right + 1 || c.bottom > box(w).bottom + 1 || c.top < box(w).top - 1) note(`${name}: the written sum is too big`);
        for (const x of document.querySelectorAll('.answer .total:not(:empty)')) { const r = document.createRange(); r.selectNodeContents(x); const d = box(r), q = box(x); if (d.left < q.left + 1 || d.right > q.right - 1) note(`${name}: ${x.textContent} is wider than its box`); }
        const top = [...$('.goods .top').children].map(box); top.forEach((r, i) => top.slice(i + 1).forEach((q) => { if (over(r, q)) note(`${name}: the row at the top is too full`); }));
      };
      for (const [a, op, b] of [[47, '+', 38], [99, '−', 89], [989, '−', 899], [432, '−', 178], [203, '−', 48], [889, '+', 99], [578, '+', 399]]) {
        __yard().over = true; Yard.make = () => Yard.task(a, op, b, 0); Game.yard(); Yard.make = make; say = 'at the start'; fits();
        for (let i = 0; i < 12 && !__yard().y.tidy(); i++) {
          $('[data-hint]').click(); say = 'first hint'; fits(); $('[data-hint]').click(); say = 'second hint'; fits();
          const [from, to] = __yard().lit; $(`[data-at="${from}"]`).click(); $(`[data-at="${to}"]`).click(); $('[data-at="yard0"]').click(); $('[data-at="yard0"]').click(); say = $('.says').innerText; fits(); // the tap in between lands the pile
        }
        $('[data-hint]').click(); $('[data-hint]').click(); say = 'how to write it'; fits();
        for (const k of ['8', '8', '8', 'go']) $(`[data-press="${k}"]`).click(); say = 'a wrong answer'; fits();
        for (const k of [...String(__yard().y.task.answer), 'go']) $(`[data-press="${k}"]`).click(); say = 'the end'; fits();
      }
      // The other things that can stand there at the end: a level up, the last of a visit and a new train.
      const step = Yard.step, end = (what, at, up, miles) => { __yard().over = true; Yard.make = () => Yard.task(989, '−', 899, 0); Game.yard(); Yard.make = make; __yard().at = at; Yard.step = (was) => ({ ...was, level: +up }); Game.state.save.yard.level = 0; Game.state.save.miles = miles;
        while (!__yard().y.tidy()) { const h = __yard().y.help(); if (h.from && h.to) __yard().y.move(h.from, h.to); } for (const k of [...'90', 'go']) $(`[data-press="${k}"]`).click(); Yard.step = step; say = what; if (!$('.says').innerText.includes(what)) note(`${what} is not said`); fits(); };
      end('Harder sums', 0, true, 0); end('That was 5 sums and 50 miles', 4, false, 0); end('Harder sums', 4, true, 0); end('New train', 4, false, 7995); end('New train', 0, false, 7995);
      return out;
    }), []);
  });
};
