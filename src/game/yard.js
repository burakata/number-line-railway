/* The Goods Yard: sums in columns, worked with crates, pallets and wagons. No clock.
   Every rule and sentence comes from src/yard.js. This part draws the yard, listens, and keeps the level in state.save.yard. */
(function (Game) {
  'use strict';

  const { state, $, main, body, scene, show, store, freshen, home, book, sounds, yardArt } = Game;
  const { fmt } = Questions;
  const { BLUE, YELLOW, load, mini } = yardArt;
  const SUMS = 5, MILES = 10; // in one visit, and for each finished sum, however much help it took: nobody has to hurry

  /* A visit stays here while the game is open, so a sum left half way is still there after a look at the map.
     y: the sum being worked (Yard.create). at: how many sums came before it. held: the pile that has been picked up. lit: places a hint
     points at. writing: the number is being written. wrong: the number that was not right, until the child does something else. touched: something has been moved. over: this sum is finished. before: the written sum as last drawn. */
  let v = null, root = null;
  const levels = {}; // the level of the last sum of each player, while the game is open
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const shown = () => !!root && root.isConnected, here = () => shown() && !document.querySelector('dialog[open]'); // here: and nothing in front of it
  const find = (s) => root.querySelector(s), spot = (id) => find(`[data-at="${id}"]`), spots = () => [...root.querySelectorAll('.spot')];
  const adding = () => v.y.task.op === '+';
  const first = () => `${adding() ? 'train' : 'yard'}0`; // where a sum begins
  const only = (c, n) => Yard.load([0, 1, 2].map((k) => (k === c ? n : 0)));

  function sum(at, last) {
    const { yard } = state.save, example = Yard.first(yard, levels[book.now]); levels[book.now] = yard.level;
    v = { who: book.now, at, y: Yard.create(Yard.make(yard.level, Math.random, last), example), held: null, typed: '', wrong: '', lit: [], writing: false, touched: false, over: false, before: null };
  }
  // The one that was left, unless it was finished or belongs to somebody else
  function resume() {
    if (!v || v.who !== book.now || v.y.task.level !== state.save.yard.level && !v.over) return sum(0);
    if (v.over) return sum((v.at + 1) % SUMS, v.y.task);
    letGo();
  }

  // A copy has taken the place of this player's save, so the sums of the visit before it are not in there.
  function dropVisit(who) { delete levels[who]; if (v && v.who === who) v = null; }

  function yard() {
    if ((freshen() || {}).gone) return Game.play();
    resume(); land = null; drag = null;
    show('yard', `<div class="goods">
      <div class="top"><button type="button" class="tool out" data-act="home" aria-label="Back to the map"><svg viewBox="0 0 12 16" aria-hidden="true"><path d="M9 2L3 8l6 6"/></svg>Map</button>
        <div class="count-of" role="img"></div><h1 class="sum" tabindex="-1"></h1>
        <div class="tools"><button type="button" class="tool" data-undo>Undo</button><button type="button" class="tool" data-hint>Hint</button></div></div>
      <div class="says"></div><section class="place" aria-label="The goods yard"></section>
      <section class="written" aria-label="The written sum"></section><section class="pad" aria-label="Number keys"></section></div>`);
    root = main.firstElementChild;
    scene.setSpeed(0);
    listen(); begin();
  }
  function begin() {
    build(); draw(); say(v.y.now());
    spot(first()).focus({ preventScroll: true });
    document.fonts.ready.then(() => { if (shown()) draw(); }); // the letters change how much room there is
  }

  /* ---------- What stands where ---------- */
  const digit = (n, c) => Math.floor(n / 10 ** c) % 10;
  // The first number is blue and the second yellow, and ten that were put together keep their colours.
  function pile(id) {
    const { y } = v, c = +id.slice(-1), A = digit(y.task.a, c), t = y.train(c);
    if (id.startsWith('train')) {
      if (adding()) return t.moved ? [] : Array(t.n).fill(YELLOW);
      return t.moved ? Array(t.n).fill(c < y.kinds.length - 1 && A < t.n ? YELLOW : BLUE) : [];
    }
    if (!adding()) return Array.from({ length: y.bay(c) }, (_, i) => (i < A ? BLUE : YELLOW));
    return arrived(c).slice(y.swaps(c) ? 10 : 0);
  }
  function arrived(c) { // everything that has come into this column of an addition, before ten are taken out
    const { y } = v, list = Array(digit(y.task.a, c)).fill(BLUE);
    if (y.train(c).moved) list.push(...Array(y.train(c).n).fill(YELLOW));
    if (c && y.swaps(c - 1)) list.push(arrived(c - 1).slice(0, 10));
    return list;
  }

  /* ---------- Drawing ---------- */
  const LOCO = `<svg class="loco" viewBox="0 0 92 66" aria-hidden="true"><g transform="translate(1 64) scale(-1 1) translate(-1 0)"><path d="M-86-19H1v7H-86z" fill="#1B2A6B"/><path d="M-58-18v-24H-10l6 6v18z" fill="#FFC400"/><path d="M-46-37h3v12h-3zM-39-37h3v12h-3zM-32-37h3v12h-3zM-25-37h3v12h-3zM-18-37h3v12h-3zM-20-52h6v11h-6zM-90-63h38v7H-90z" fill="#1B2A6B"/><path d="M-86-58h30v40h-30z" fill="#FFC400"/><path d="M-90-63h38v7h-38z" fill="#1B2A6B"/><rect x="-80" y="-52" width="18" height="14" rx="2" fill="#CFEBFF"/>${[-72, -46, -18].map((x) => `<circle cx="${x}" cy="-9" r="9" fill="#1A1F3A"/><circle cx="${x}" cy="-9" r="5.4" fill="#8B93B5"/>`).join('')}</g></svg>`;
  const TOWN = (() => { // roofs behind the train
    const height = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return 16 + (x - Math.floor(x)) * 26; };
    const row = (base, colour, from) => `<path fill="${colour}" d="${Array.from({ length: 44 }, (_, i) => { const x = i * 38, h = height(i + from); return `M${x} 100V${base - h}L${x + 19} ${base - h - 13}L${x + 38.6} ${base - h}V100z`; }).join('')}"/>`;
    return `<svg class="town" viewBox="0 0 1600 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${row(66, '#8C90C9', 5)}${row(96, '#6C5A9A', 60)}</svg>`;
  })();

  function build() {
    const order = v.y.kinds.slice().reverse();
    root.dataset.columns = order.length; root.dataset.op = adding() ? 'add' : 'take';
    find('.sum').textContent = v.y.task.text;
    find('.place').innerHTML = `${TOWN}<div class="line train">${LOCO}${order.map((c) => `<button type="button" class="spot" data-at="train${c}"><span class="things"></span><span class="bed"></span><b class="count"></b></button>`).join('')}</div><div class="rails"></div>
      <div class="line ground"><div class="arrow" aria-hidden="true"><svg viewBox="0 0 60 84"><path d="${adding() ? 'M20 4h20v40h16L30 80 4 44h16z' : 'M20 80h20V40h16L30 4 4 40h16z'}"/></svg></div>${order.map((c) => `<button type="button" class="spot" data-at="yard${c}"><span class="name"><span>${Yard.COLUMNS[c]}</span><b class="count">0</b></span><span class="things"></span></button>`).join('')}</div>`;
    const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0']; // in the same places as in the rest of the game
    find('.pad').innerHTML = `${keys.map((k) => `<button type="button" data-press="${k}">${k}</button>`).join('')}<button type="button" class="rub" data-press="rub">Delete</button><button type="button" class="enter" data-press="go">Go</button>`;
    const dots = find('.count-of');
    dots.innerHTML = Array.from({ length: SUMS }, (_, i) => `<i class="${i < v.at ? 'in' : i === v.at ? 'on' : ''}"></i>`).join('');
    dots.setAttribute('aria-label', `Sum ${v.at + 1} of ${SUMS}`);
  }

  // late: a pile still on its way there is left out until it lands
  function draw(late = null) {
    const { y, over } = v, waiting = y.kinds.some((c) => y.train(c).n && !y.train(c).moved);
    // First everything that changes how much room there is.
    for (const [name, on] of Object.entries({ ready: y.tidy() && !over, moving: waiting, fresh: !v.touched, writing: v.writing, won: over })) root.classList.toggle(name, on);
    if (!late) drawWritten(); // on a low screen the yard is as wide as the written sum leaves it
    for (const el of spots()) if (el.dataset.at !== late) drawSpot(el);
    mark();
    find('[data-undo]').disabled = !y.canUndo() || over; find('[data-hint]').disabled = over;
  }
  function drawSpot(el) {
    const { y } = v, id = el.dataset.at, c = +id.slice(-1), train = id.startsWith('train'), t = y.train(c), things = el.querySelector('.things');
    const fills = pile(id), n = fills.length, wants = train && !adding() && !t.moved ? t.n : 0;
    const tens = !train && c < 2 && y.most(c) > 9; // this column can fill up: ten places are marked on its ground
    const room = train ? { room: Math.max(n, wants), floor: wants, most: 1.9 } : { room: Math.max(n, tens ? 10 : y.most(c)), floor: tens ? 10 : 0, most: 2.6 };
    things.innerHTML = n || wants || !train ? load(c, fills, things.clientWidth, things.clientHeight, room) : '';
    el.querySelector('.count').innerHTML = wants ? `<span class="word">needs </span>${wants}` : train ? n || '' : n;
    el.classList.toggle('done', train && !adding() && t.moved); el.classList.toggle('over', !train && n > 9);
    el.setAttribute('aria-label', `${train ? 'Train' : 'Yard'}, ${Yard.COLUMNS[c]}: ${wants ? `needs ${only(c, wants)}` : n ? only(c, n) : 'empty'}`);
  }
  // Every place that could take the load is marked, also the ones that will say why not: choosing is the child's part.
  const targets = (from) => spots().map((el) => el.dataset.at).filter((id) => id !== from && (id.startsWith('yard') || !from.startsWith('train') && !adding()));
  function mark() {
    const { held, lit } = v, to = held ? targets(held) : [];
    for (const el of spots()) {
      const id = el.dataset.at;
      el.classList.toggle('held', id === held); el.classList.toggle('target', to.includes(id)); el.classList.toggle('lit', lit.includes(id));
      el.setAttribute('aria-pressed', id === held);
    }
    for (const el of root.querySelectorAll('.written [data-c]')) el.classList.toggle('hot', !!held && el.dataset.c === held.slice(-1));
  }
  /* The number stands in the boxes from the right, as on a calculator, and takes the place of everything the game shows there:
     a column too full for one digit, and in a worked example the total. */
  function drawWritten() {
    const { typed, wrong, over } = v, cols = v.y.column(), was = v.before, number = typed || wrong, digits = [...number.padStart(cols.length)];
    const shown = (c) => (!number && (c.over || v.y.example) ? c.sum : ''), focused = document.activeElement.matches('.answer');
    const cell = (cls, c, what) => `<span class="${cls}" data-c="${c.kind}">${what}</span>`;
    const fresh = (c, i, key) => (was && was[i][key] !== c[key] ? ' new' : '');
    const top = (c) => {
      if (c.was === null) return c.top;
      return c.top === c.was + 10 ? `<sup>1</sup>${c.was}` : `<i>${c.top}</i><s>${c.was}</s>`; // the small 1 written in front, or a digit crossed out
    };
    const heard = cols.map((c) => `${c.name}: ${c.top || 0} ${adding() ? 'and' : 'take away'} ${c.bottom || 0}${c.carry ? ' and 1' : ''}${shown(c) === '' ? '' : `, makes ${c.sum}`}`).join('. ');
    const total = (c, i) => cell(`d total${shown(c) === '' ? '' : `${c.over ? ' full' : ' shown'}${fresh(c, i, 'sum')}`}`, c, number ? digits[i].trim() : shown(c));
    find('.written').innerHTML = `<div class="columns"><div class="given" role="img" aria-label="${heard}">
      <span></span>${cols.map((c) => cell('head-of', c, c.name[0].toUpperCase())).join('')}
      <span></span>${cols.map((c, i) => cell(`d upper${fresh(c, i, 'top')}`, c, top(c))).join('')}
      <span class="d">${v.y.task.op}</span>${cols.map((c) => cell('d', c, c.bottom)).join('')}
      <span class="rule"></span></div>
      <button type="button" class="answer${over || typed && typed === accepted() ? ' ok' : wrong ? ' bad' : ''}" data-write aria-label="Answer: ${number || 'empty'}">${cols.map(total).join('')}</button>
      <div class="given" aria-hidden="true"><span></span>${cols.map((c, i) => cell(`carry${fresh(c, i, 'carry')}`, c, c.carry || '')).join('')}</div></div>`;
    if (focused) find('.answer').focus({ preventScroll: true });
    v.before = cols;
  }
  // Each part has its own line, with a small picture in every number of crates, pallets or wagons.
  function say(...parts) {
    const lines = parts.filter(Boolean);
    find('.says').innerHTML = lines.map((s) => `<p>${s.replace(/([\d,]+) (crate|pallet|wagon)(s?)/g, (_, n, w, s2) => `<span class="amount"><b>${n}</b> ${mini(Yard.ITEMS.indexOf(w))} ${w}${s2}</span>`)}</p>`).join('');
    $('live').textContent = lines.join(' ');
  }

  /* ---------- Moving the load ---------- */
  let land = null, drag = null, quiet = 0; // land: brings a pile that is still on its way there at once. quiet: when the last drag ended
  const settle = () => { if (land) land(); };
  const again = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const letGo = () => { v.held = null; v.lit = []; v.writing = false; v.wrong = ''; };

  function go(from, to, dropped) {
    settle(); letGo(); v.touched = true;
    const c = +from.slice(-1), carried = pile(from).slice(0, v.y.amount(from, to)), start = spot(from).querySelector('.things').getBoundingClientRect(), did = v.y.move(from, to);
    if (!did.ok) { say(did.say); draw(); again(spot(to), 'no'); return; }
    sounds.pick();
    const end = () => { draw(); again(spot(to), 'pop'); sounds.clank(); after(did.say); };
    if (calm.matches || dropped) { end(); return; }
    const goal = spot(to).querySelector('.things').getBoundingClientRect(), fly = document.createElement('div');
    fly.className = 'fly'; fly.innerHTML = load(c, carried, start.width, start.height, { most: 2 }); root.append(fly);
    const f = fly.getBoundingClientRect(), move = (r) => ({ transform: `translate(${r.left + (r.width - f.width) / 2}px, ${r.top + (r.height - f.height) / 2}px)` });
    draw(to);
    const run = fly.animate([move(start), move(goal)], { duration: 420, easing: 'cubic-bezier(.3,.1,.2,1)', fill: 'both' });
    land = () => { land = null; run.cancel(); fly.remove(); if (root.contains(spot(to))) end(); };
    run.onfinish = settle;
  }
  function after(did) {
    if (v.y.done()) { finish(); return; }
    if (v.y.tidy()) v.writing = true;
    say(did, v.y.now()); draw();
  }
  function choose(id) {
    settle(); if (v.over) return;
    const { held } = v; letGo();
    if (held && held !== id) { go(held, id); return; }
    if (held) { say(v.y.now()); draw(); return; }
    const none = v.y.empty(id);
    if (none) { say(none); draw(); again(spot(id), 'no'); return; }
    v.held = id; const n = pile(id).length; sounds.pick();
    say(`${only(+id.slice(-1), n)}. Where ${n === 1 ? 'does it' : 'do they'} go?`); draw();
  }
  function hint() {
    settle(); if (v.over) return;
    letGo(); const h = v.y.help();
    v.lit = [h.from, h.to].filter(Boolean); v.writing = !h.from && v.y.tidy();
    say(h.say); draw();
  }
  function undo() {
    settle(); if (v.over || !v.y.undo()) return;
    letGo(); v.typed = accepted(); say('One step back.', v.y.now()); draw();
  }

  /* ---------- The answer ---------- */
  const accepted = () => (v.y.given() ? String(v.y.task.answer) : ''); // a right answer given early still counts, so it stays in the boxes
  function press(k) {
    settle(); if (v.over) return;
    letGo(); v.writing = true;
    if (k === 'go') { answer(); return; }
    const full = v.typed.length === v.y.kinds.length;
    if (k === 'rub') v.typed = v.typed.slice(0, -1);
    else if (v.typed === '0' || v.typed === accepted()) v.typed = k; // a new number, not more digits behind the one that counts
    else if (!full) v.typed += k;
    draw(); if (full && v.typed.length === v.y.kinds.length) again(find('.answer'), 'no'); // no box is left for it
  }
  function answer() {
    if (!v.typed) { say('Write a number first.', v.y.now()); draw(); return; }
    const r = v.y.check(+v.typed); v.writing = false;
    if (r.done) { finish(); return; }
    if (r.right) { say(r.say, v.y.now()); draw(); return; }
    v.wrong = v.typed; v.typed = ''; sounds.wrong();
    say(...r.say.split(/(?<=\.) (?=The yard)/)); draw(); again(find('.answer'), 'no');
  }
  // The level and the miles are kept after every sum, so leaving early loses nothing.
  function finish() {
    const { y } = v, was = state.save.yard, last = v.at + 1 >= SUMS, before = state.save.miles;
    letGo(); v.over = true; v.typed = String(y.task.answer);
    if (y.task.level === was.level) state.save.yard = Yard.step(was, y.how()); // the level may have changed in another window since this sum began
    state.save.miles += MILES; store(); $('milesTotal').textContent = fmt(state.save.miles);
    if (last) sounds.finish(); else sounds.right(v.at);
    draw(); root.querySelectorAll('.count-of i')[v.at].className = 'in';
    const right = `Yes. ${y.task.text} = ${y.task.answer}. ${last ? `That was ${SUMS} sums and ${SUMS * MILES} miles.` : `You earned ${MILES} miles.`}`, train = Scene.TRAINS.find((t) => t.miles > before && t.miles <= before + MILES), up = state.save.yard.level > was.level && 'Harder sums come next.';
    say(right, train ? `New train: ${train.name}. It is waiting in the engine shed.` : up || (last ? 'The yard is tidy.' : `The yard has ${Yard.load([0, 1, 2].map((c) => (c < y.kinds.length ? y.bay(c) : 0)))}.`));
    find('.pad').innerHTML = `<button type="button" class="enter" data-next>${last ? `${SUMS} more sums` : 'Next sum'}</button>${last ? '<button type="button" class="leave" data-act="home">Back to the map</button>' : ''}`;
    find('[data-next]').focus({ preventScroll: true });
  }
  function next() { settle(); sum((v.at + 1) % SUMS, v.y.task); begin(); }

  /* ---------- Fingers, mouse and keys ---------- */
  function listen() { // for as long as this page is open
    root.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const d = b.dataset;
      if (d.at) { if (Date.now() - quiet > 60) choose(d.at); } // the end of a drag is also a click
      else if (d.press) press(d.press); else if ('next' in d) next(); else if ('undo' in d) undo(); else if ('hint' in d) hint();
      else if ('write' in d && !v.over) { const { writing } = v; settle(); letGo(); v.writing = !writing; draw(); }
    });
    find('.place').addEventListener('pointerdown', (e) => {
      const el = e.target.closest('.spot'); if (!el || e.button || v.over || drag) return;
      settle(); drag = { id: el.dataset.at, x: e.clientX, y: e.clientY, pointer: e.pointerId, el: null, over: null };
    });
  }
  // How many are carried depends on where they are going: ten to the next column up, one to be opened.
  function carry(to) {
    const { id } = drag, fills = pile(id), c = +id.slice(-1), n = to && targets(id).includes(to) ? v.y.amount(id, to) : id.startsWith('train') ? fills.length : c ? 1 : 10;
    drag.el.innerHTML = load(c, fills.slice(0, n), 150, 150, { most: 1.7 });
  }
  const hover = (id) => { for (const el of spots()) el.classList.toggle('hover', el.dataset.at === id && id !== drag.id); };
  document.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    if (!here()) { drag = null; return; }
    if (!drag.el) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return;
      const { id } = drag, none = v.y.empty(id);
      if (none) { drag = null; quiet = Date.now(); say(none); again(spot(id), 'no'); return; }
      drag.el = document.createElement('div'); drag.el.className = 'fly'; root.append(drag.el);
      letGo(); v.held = id; draw(); carry(null);
    }
    const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('.spot')?.dataset.at || null;
    if (under !== drag.over) { drag.over = under; carry(under); hover(under); }
    drag.el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -58%)`;
  });
  function drop(e) {
    if (!drag || e.pointerId !== drag.pointer) return;
    if (!drag.el || !here()) { drag = null; return; }
    const { id, over, el } = drag; hover(null); drag = null; quiet = Date.now(); el.remove(); v.held = null;
    if (e.type === 'pointercancel' || !over || over === id) { say(v.y.now()); draw(); } else go(id, over, true);
  }
  for (const end of ['pointerup', 'pointercancel']) document.addEventListener(end, drop);

  document.addEventListener('keydown', (e) => {
    if (!here() || e.altKey || e.metaKey || e.ctrlKey && e.key !== 'z') return;
    if (/^\d$/.test(e.key)) { if (v.over) return; e.preventDefault(); press(e.key); find('.enter').focus({ preventScroll: true }); }
    else if (e.key === 'Backspace') { e.preventDefault(); press('rub'); }
    else if (e.key === 'Escape') { if (v.over) return; settle(); letGo(); say(v.y.now()); draw(); }
    else if (e.key === 'z' && e.ctrlKey || e.key === 'u') { e.preventDefault(); undo(); }
    else if (e.key === 'h') { if (!e.repeat) hint(); }
    else if (e.key.startsWith('Arrow') && !v.over) {
      e.preventDefault(); if (v.writing) { v.writing = false; draw(); } // on a low screen the keys stand where the train is
      const on = document.activeElement.dataset.at, c = on && +on.slice(-1);
      spot(!on ? first() : e.key === 'ArrowUp' ? `train${c}` : e.key === 'ArrowDown' ? `yard${c}`
        : on.slice(0, -1) + Math.max(0, Math.min(v.y.kinds.length - 1, c + (e.key === 'ArrowLeft' ? 1 : -1)))).focus({ preventScroll: true });
    }
  });
  let wait = 0;
  window.addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => { if (shown()) { settle(); draw(); } }, 80); });

  const visit = () => v; // the sum on the page, for start.js and the tests
  Object.assign(Game, { yard, visit, dropVisit });
})(window.Game);
