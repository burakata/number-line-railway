/* Plays the game as somebody who has never been here, in the 3D scene on three screens, and leaves pictures to look at.
     npm run verify                 the game in this folder
     npm run verify -- mine clear   these ways to play as well
     npm run verify -- --live       the game online: is it this version, and does it play
   How to use it: .agents/skills/verify/SKILL.md */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { open } = require('../tests/browser/open.js');

const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, '.verify'), LIVE = 'https://number-line-railway.netlify.app/';
const SCREENS = [[1280, 800], [390, 844], [568, 320]], MODES = ['express', 'race', 'last', 'practice', 'check', 'clear', 'mine', 'dig', 'yard'];
const args = process.argv.slice(2), live = args.includes('--live'), modes = args.filter((a) => a !== '--live'), unknown = modes.filter((m) => !MODES.includes(m));
if (unknown.length) { console.error(`No way to play is called ${unknown.join(', ')}. Choose from: ${MODES.join(', ')}`); process.exit(1); }
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);

// Netlify adds a few lines of its own to the page, each with its name in it. Everything else has to be the same.
const own = (html) => html.split('\n').filter((line) => !/netlify/i.test(line)).join('\n');

test('the game online is the one in this folder', { skip: !live && 'only with --live' }, async () => {
  const files = execFileSync('git', ['ls-files', 'index.html', 'src', ':!src/scene3d'], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n'), next = files.values(), differ = [];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (const file of next) {
      const got = await fetch(LIVE + file, { signal: AbortSignal.timeout(20000) }), there = Buffer.from(await got.arrayBuffer()), here = fs.readFileSync(path.join(ROOT, file));
      if (!got.ok || !(file === 'index.html' ? own(there.toString()) === here.toString() : there.equals(here))) differ.push(file);
    }
  }));
  assert.ok(files.length > 50, 'found the files of the game');
  assert.deepEqual(differ, [], `${differ.length} of ${files.length} files are different online`);
});

test('played for the first time', { concurrency: SCREENS.length }, async (t) => {
  for (const size of SCREENS) t.test(size.join(' by '), async (t) => {
    const G = await open(t, { ...(live && { at: LIVE }), save: null, size, flat: false, wait: 20000 }), shots = [];
    const shot = async (name) => { await G.page.waitForTimeout(700); shots.push([name, await G.page.screenshot()]); };
    try {
      await G.page.click('[data-year="2"]'); await G.page.waitForSelector('.tale'); await shot('story');
      await G.page.click('.tale [data-act=skip]'); await G.page.waitForSelector('.today'); await shot('map');
      await G.play('daily'); await shot('question'); await G.answer();
      await G.phase('ask', 2); await G.answer(false); await G.phase('wrong'); await shot('mistake');
      assert.equal(await G.page.locator('.note .tip').count(), 1, 'the mistake is explained');
      await G.next(); await G.phase('ask', 3); await G.leave();
      await G.home(); await G.page.waitForSelector('.today'); await shot('back again'); // as if the page was closed and opened
      assert.match(await G.page.innerText('.today'), /Waiting at question 3 of 24/, "today's train waits where it was left");
      for (const mode of modes) {
        if (mode === 'yard') { await yard(G, shot); continue; }
        const rock = async () => { if (mode === 'mine' || mode === 'dig') { await G.phase('pick'); await G.page.click('[data-rock="0"]'); } };
        await G.play(mode); await rock(); await G.phase('ask', 1); await shot(mode); await G.answer();
        await rock(); await G.phase('ask', 2); await G.answer(false); await shot(`${mode}, mistake`);
        assert.deepEqual(await G.run(() => [__run().right, __run().misses.length]), [1, 1], `${mode}: one right, one wrong`);
        await G.leave();
      }
    } catch (e) { // what went wrong on the page is often the reason, and would stay behind the first failure
      if (G.bad.length) console.log(`${size.join(' by ')}, on the page: ${G.bad.join('; ')}`);
      await shot('where it stopped').catch(() => {}); throw e;
    } finally { await sheet(G.page.context(), size, shots); }
  });
});

// The Goods Yard keeps its own state, and a hint leads through any sum it can make.
async function yard(G, shot) {
  await G.page.click('.posters [data-act=yard]'); await G.page.waitForSelector('.goods'); await shot('yard');
  const tidy = () => G.run(() => __yard().y.tidy());
  for (let i = 0; i < 12 && !await tidy(); i++) {
    await G.page.click('[data-hint]'); await G.page.click('[data-hint]'); if (!i) await shot('yard, hint');
    for (const id of await G.run(() => __yard().lit)) await G.page.click(`[data-at="${id}"]`);
    await G.page.waitForSelector('.fly', { state: 'detached' });
  }
  await shot('yard, tidy');
  for (const k of [...await G.run(() => String(__yard().y.task.answer)), 'go']) await G.page.click(`[data-press="${k}"]`);
  await G.page.waitForSelector('[data-next]'); await shot('yard, right');
  await G.page.click('.out'); await G.page.waitForSelector('.posters');
}

// One picture for each screen size with every moment on it, and each moment by itself.
async function sheet(context, size, shots) {
  const name = size.join('x'), columns = size[0] > 1000 ? 2 : size[0] > 500 ? 3 : 5, page = await context.newPage();
  for (const [what, png] of shots) fs.writeFileSync(path.join(OUT, `${name} ${what}.png`), png);
  await page.setViewportSize({ width: 1560, height: 600 });
  await page.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${columns},1fr);gap:8px;font:16px sans-serif">${shots.map(([what, png]) => `<figure style="margin:0">${what}<img style="display:block;width:100%" src="data:image/png;base64,${png.toString('base64')}"></figure>`).join('')}`);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
  console.log(`Look at .verify/${name}.png`);
}
