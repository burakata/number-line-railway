/* The gem mine. */
const assert = require('node:assert/strict');
const { open, n, SIZES, Memory } = require('./open.js');

module.exports = (t) => {
  t.test('mine: a quick answer is not taken as speed, and the third right answer finds a shining stone', async (t) => {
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

  const cards = (G) => G.run(() => [...document.querySelectorAll('.rocks button')].map((b) => ({ said: b.getAttribute('aria-label'), text: b.innerText.replace(/\s+/g, ' '), picks: [...b.querySelectorAll('.picks svg')].filter((x) => getComputedStyle(x).opacity === '1').length, glowing: b.matches('.glowing') })));
  const WORDS = ['Easier question', 'Harder question', 'Hardest question'], MISSED = 'One you missed before. Put it right and the stone will shine.';
  // 7 × 8, missed two days ago, so it was due yesterday
  const missed = () => { const know = Memory.fresh(), day = Memory.dayOf(); Memory.record(know, { question: { text: '7 × 8 = □', answer: 56, station: n('t679'), stage: 1 }, ok: false, secs: 3, pace: 5, day: day - 2 }); return know; };

  t.test('mine: a rock tells its stone and how hard its question is, and never the question', async (t) => {
    for (const mode of ['mine', 'dig']) {
      const G = await open(t, { save: { gems: { quartz: { n: 1, bright: false }, amber: { n: 1, bright: false }, agate: { n: 1, bright: false }, fluorite: { n: 1, bright: false } } } }); await G.play(mode, n('three'));
      const slots = await G.run(() => __run().mine.slots.map((s) => [s.gem.name, s.q.text.replace(' = □', '')])), list = await cards(G);
      list.forEach((c, i) => {
        const [name, sum] = slots[i], tag = i ? 'New stone ' : ''; assert.equal(c.text, `${i + 1} ${tag}${name} ${WORDS[i]}`); assert.equal(c.picks, i + 1); assert.equal(c.glowing, false);
        assert.equal(c.said, `${['Small', 'Medium', 'Big'][i]} rock: ${name}. ${i ? 'New stone. ' : ''}${WORDS[i]}`);
        for (const said of [c.said, c.text]) assert.ok(!said.includes(sum));
      });
      const page = await G.run(() => document.body.innerText + document.getElementById('live').textContent); for (const [, sum] of slots) assert.ok(!page.includes(sum), sum);
      await G.page.keyboard.press('3'); await G.phase('ask'); assert.ok((await G.page.innerText('.ask')).includes(slots[2][1])); assert.match(await G.page.innerText('#where'), /^Big rock/);
    }
  });

  t.test('mine: a mistake from an earlier day waits in one glowing rock, shines when put right, and comes back later', async (t) => {
    for (const mode of ['mine', 'dig']) {
      const G = await open(t, { save: { year: 3, know: missed() } }); await G.play(mode, n('t679'));
      const list = await cards(G); assert.deepEqual(list.map((c) => c.glowing), [false, true, false]); assert.match(list[1].text, /^2 Glowing rock \w+ One you missed before\. Put it right and the stone will shine\.$/); assert.equal(list[1].picks, 0);
      assert.ok(list[1].said.endsWith(`. Glowing rock. ${MISSED}`));
      await G.page.click('[data-rock="1"]'); await G.phase('ask'); assert.match(await G.text(), /^(7 × 8|8 × 7) = □$/); assert.match(await G.page.innerText('#where'), /^Glowing rock/);
      await G.answer(); assert.match(await G.page.innerText('.found'), /You put it right!/); assert.equal(await G.run(() => __run().found[0].bright), true);
      const { know } = await G.saved(), F = know.facts.x7x8; assert.ok(F.due > Memory.dayOf()); assert.equal(F.box, 1, 'it counted as today\'s first answer');
      await G.phase('pick'); assert.ok((await cards(G)).every((c) => !c.glowing));
    }
  });

  t.test('mine: a mistake cracks the rock at once, and its card stays an ordinary one until the question is back', async (t) => {
    const G = await open(t), marks = () => G.run(() => __run().mine.slots.map((s) => [!!s.cracked, !!s.glowing])); await G.play('mine', n('time')); const names = (await cards(G)).map((c) => c.text);
    const miss = async (rock, asked) => { await G.page.click(`[data-rock="${rock}"]`); await G.phase('ask', asked); await G.answer(false); await G.next(); await G.phase('pick'); };
    await miss(1, 1); assert.deepEqual(await marks(), [[false, false], [true, false], [false, false]]); assert.deepEqual((await cards(G)).map((c) => c.text), names);
    await miss(0, 2); await miss(2, 3); assert.deepEqual(await marks(), [[true, false], [true, true], [true, false]]); assert.deepEqual((await cards(G)).map((c) => c.glowing), [false, true, false]);
  });

  t.test('mine: only mistakes of the stations of this visit wait there, and a wrong answer takes nothing away', async (t) => {
    const G = await open(t, { save: { year: 3, know: missed() } }); await G.play('mine', n('round')); assert.ok((await cards(G)).every((c) => !c.glowing)); await G.leave();
    const F = await open(t, { save: { year: 3, know: missed() } }); await F.play('mine', n('t679')); const gem = await F.run(() => __run().mine.slots[1].gem.id);
    await F.page.click('[data-rock="1"]'); await F.phase('ask'); await F.answer(false); await F.next(); await F.phase('pick');
    assert.equal(await F.run(() => __run().mine.slots[1].gem.id), gem); assert.ok((await cards(F)).every((c) => !c.glowing)); assert.equal(await F.run(() => __run().right), 0);
  });

  t.test('mine: the counter says 1 stone and 2 stones', async (t) => {
    const G = await open(t), says = () => G.run(() => document.getElementById('hudScore').textContent + ' ' + document.getElementById('hudScoreLabel').textContent); await G.play('mine', n('t348')); assert.equal(await says(), '0 stones');
    for (const [i, want] of [[1, '1 stone'], [2, '2 stones']]) { await G.phase('pick'); await G.page.keyboard.press('1'); await G.phase('ask', i); await G.answer(); assert.equal(await says(), want); }
  });

  for (const size of SIZES) t.test(`the rocks fit on a ${size.join(' by ')} screen, with everything on them`, async (t) => {
    const G = await open(t, { size, save: { year: 3, know: missed() } }); await G.play('dig', n('t679')); // a glowing rock between two new stones, under the clock
    for (const last of [false, true]) {
      if (last) await G.run(() => { const s = __run().mine.slots; s.forEach((v, i) => { v.gem = Gems.byId(['fluorite', 'amethyst', 'sapphire'][i]); }); document.querySelectorAll('.rocks b').forEach((b, i) => { b.textContent = s[i].gem.name; }); }); // the longest names
      const bad = await G.run(() => {
        const list = [], inside = (a, b) => a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1; if (document.documentElement.scrollWidth > innerWidth) list.push('the page is too wide');
        for (const b of document.querySelectorAll('.rocks button')) {
          const r = b.getBoundingClientRect(), all = [...b.children].map((x) => [x.className || x.tagName, x.getBoundingClientRect(), x]); if (r.bottom > innerHeight) list.push('down to ' + Math.round(r.bottom)); if (r.height < 44) list.push('low');
          all.forEach(([name, q, x], i) => { if (q.width && !inside(q, r)) list.push(name + ' sticks out'); if (x.scrollWidth > x.clientWidth + 1 && x.clientWidth) list.push(name + ' is cut'); for (const [other, o] of all.slice(i + 1)) if (q.width && o.width && q.left < o.right - 1 && o.left < q.right - 1 && q.top < o.bottom - 1 && o.top < q.bottom - 1) list.push(`${name} over ${other}`); });
        }
        return list;
      });
      assert.deepEqual(bad, []);
    }
  });
};
