(function () {
  'use strict';

  const { YEARS, STATIONS, STAGES, isRight, unfinished, fmt, createLadder, createDealer, createCourse, options, tablesCheck, make } = Questions;
  const $ = (id) => document.getElementById(id);
  const main = $('main'), body = document.body, hud = document.querySelector('.hud');
  const { LINES, STOPS } = Story;
  const { scene, portrait, drawGem } = openScene();
  const TOP_MPH = 186;

  // The model railway needs WebGL. Without it, or with ?flat in the address, use the drawn one.
  function openScene() {
    if (window.Scene3D && !/[?&]flat\b/.test(location.search)) {
      try { return { scene: Scene3D.create($('scene'), Scene.TRAINS), portrait: Scene3D.portrait, drawGem: Scene3D.gem }; } catch (e) {
        console.warn('3D scene unavailable, using the flat one.', e);
        const again = $('scene').cloneNode(); $('scene').replaceWith(again); // a canvas keeps its first kind of context
      }
    }
    body.classList.add('flat');
    return { scene: Scene.create($('scene')), portrait: Scene.portrait, drawGem: Scene.gem };
  }

  /* ---------- Saved progress (stays in this browser) ---------- */
  const KEY = 'number-line-v1';
  const fresh = () => ({ year: null, here: {}, open: {}, met: false, stamps: {}, miles: 0, train: 'pip', best: {}, pick: {}, pace: 5, sound: true, know: Memory.fresh(), daily: { day: 0, at: 0, right: 0 }, gems: {} }); // gems: { ruby: { n: how many, bright: found shining } }
  function load() {
    try {
      const s = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY)) };
      if (s.reached) { // saves from before stations could be opened
        for (const n of Object.values(s.reached)) for (let i = n - (n % 6 || 6); i < n; i++) s.open[STATIONS[i].id] = true;
        delete s.reached;
      }
      return s;
    } catch { return fresh(); }
  }
  let save = load();
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private mode: play on without saving */ } };

  /* ---------- Sound ---------- */
  let audio;
  function note(freq, at = 0, len = 0.12, type = 'triangle', vol = 0.16) {
    if (!save.sound) return;
    try {
      audio = audio || new AudioContext();
      if (audio.state === 'suspended') audio.resume();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
    } catch { /* no audio device */ }
  }
  function steam() { // a burst of filtered noise
    if (!save.sound) return;
    try {
      audio = audio || new AudioContext();
      const len = audio.sampleRate * 0.5, b = audio.createBuffer(1, len, audio.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
      const n = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
      n.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(3200, audio.currentTime); f.frequency.exponentialRampToValueAtTime(240, audio.currentTime + 0.45); g.gain.value = 0.32;
      n.connect(f).connect(g).connect(audio.destination); n.start();
    } catch { /* no audio device */ }
  }
  const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  const sounds = {
    right: (streak) => { const f = 392 * 2 ** (scale[Math.min(streak, 10)] / 12); note(f); note(f * 1.5, 0.05, 0.14); },
    wrong: () => { note(150, 0, 0.25, 'sawtooth', 0.09); note(110, 0.09, 0.3, 'sawtooth', 0.09); },
    station: () => { note(659, 0, 0.45, 'sine', 0.2); note(523, 0.24, 0.7, 'sine', 0.2); },
    light: (i) => note(i === 2 ? 880 : 440, 0, i === 2 ? 0.4 : 0.14, 'square', 0.06),
    horn: () => { for (const f of [311, 370, 466]) note(f, 0, 0.6, 'sawtooth', 0.05); },
    blast: (streak) => { steam(); sounds.right(streak); note(92, 0.14, 0.3, 'sine', 0.3); },
    jump: () => note(330, 0, 0.1, 'sine', 0.12),
    coal: (n) => note(523 * 2 ** (scale[n % 6] / 12), 0, 0.12, 'triangle', 0.13),
    spill: () => { note(98, 0, 0.3, 'sawtooth', 0.1); note(73, 0.06, 0.3, 'sine', 0.25); },
    clank: () => { note(1180, 0, 0.09, 'square', 0.05); note(420, 0.01, 0.16, 'triangle', 0.16); },
    gem: (size, bright) => { steam(); [523, 659, 784, 1047, 1319].slice(0, 3 + size).forEach((f, i) => note(f * (bright ? 1.5 : 1), 0.16 + i * 0.07, 0.5, 'sine', 0.13)); if (bright) note(2637, 0.55, 0.7, 'sine', 0.05); },
    pick: () => note(294, 0, 0.12, 'triangle', 0.16),
    lamp: () => { note(330, 0, 0.18, 'triangle', 0.18); note(247, 0.16, 0.45, 'triangle', 0.18); },
    finish: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.35)),
  };

  /* ---------- Turning question text into HTML ---------- */
  function rich(text, slot = '') {
    return text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\{([^/}]+)\/([^}]+)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>')
      .replace('□', slot);
  }

  // For explanations: lines break between sentences where they can, and never inside a sum.
  const unbroken = (text) => rich(text).replace(/ ([×÷+−=]) /g, '\u00a0$1\u00a0').split(/(?<=[.?]) /).map((x) => `<i>${x}</i>`).join(' ');

  const DRAW = {
    dots({ n }) {
      const rows = Math.ceil(n / 5);
      let s = '';
      for (let i = 0; i < rows * 5; i++) {
        const x = 26 + (i % 5) * 46, y = 26 + Math.floor(i / 5) * 46;
        s += `<circle cx="${x}" cy="${y}" r="18" fill="${i < n ? 'var(--line)' : '#fff'}" stroke="${i < n ? 'var(--line)' : '#C3CFEA'}" stroke-width="3"/>`;
      }
      return [236, rows * 46 + 6, s, 'Dots to count'];
    },
    line({ min, max, step, label, at }) {
      const x = (v) => 30 + ((v - min) / (max - min)) * 540;
      let s = '<path d="M14 70H586" stroke="#0C1B5C" stroke-width="7" stroke-linecap="round"/>';
      for (let v = min; v <= max; v += step) {
        const big = v % label === 0;
        s += `<path d="M${x(v)} ${big ? 52 : 59}V${big ? 88 : 81}" stroke="#0C1B5C" stroke-width="4"/>`;
        if (big) s += `<text x="${x(v)}" y="118" text-anchor="middle" font-size="26" fill="#0C1B5C">${fmt(v)}</text>`;
      }
      s += `<path d="M${x(at)} 50l-15-26h10V4h10v20h10z" fill="var(--line)"/>`;
      return [600, 126, s, 'A number line with an arrow'];
    },
    coins({ coins }) {
      const look = { 1: [21, '#B8683A'], 2: [26, '#B8683A'], 5: [20, '#A9B2C6'], 10: [25, '#A9B2C6'], 20: [24, '#A9B2C6'], 50: [31, '#A9B2C6'] };
      let x = 8, s = '';
      for (const c of coins) {
        const [r, fill] = look[c]; x += r;
        if (c === 20 || c === 50) {
          const pts = Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7; return `${x + r * Math.cos(a)},${38 + r * Math.sin(a)}`; }).join(' ');
          s += `<polygon points="${pts}" fill="${fill}" stroke="#0C1B5C" stroke-width="2.5" stroke-linejoin="round"/>`;
        } else s += `<circle cx="${x}" cy="38" r="${r}" fill="${fill}" stroke="#0C1B5C" stroke-width="2.5"/>`;
        s += `<text x="${x}" y="44" text-anchor="middle" font-size="17" font-weight="700" fill="${fill === '#B8683A' ? '#fff' : '#0C1B5C'}">${c}p</text>`;
        x += r + 10;
      }
      return [x, 76, s, 'Coins: ' + coins.map((c) => c + 'p').join(', '), 2.1];
    },
    clock({ h, m, count }) { // count: the minutes in 5s, up to the long hand
      let s = '<circle cx="100" cy="100" r="94" fill="#fff" stroke="#0C1B5C" stroke-width="8"/>';
      const p = (deg, r) => [100 + r * Math.sin((deg * Math.PI) / 180), 100 - r * Math.cos((deg * Math.PI) / 180)];
      for (let i = 0; i < 60; i++) { const [a, b] = p(i * 6, 88), [d, e] = p(i * 6, i % 5 ? 84 : 80); s += `<path d="M${a} ${b}L${d} ${e}" stroke="#0C1B5C" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
      for (let i = 1; i <= 12; i++) { const [a, b] = p(i * 30, 67); s += `<text x="${a}" y="${b + 7}" text-anchor="middle" font-size="20" fill="#0C1B5C">${i}</text>`; }
      const [hx, hy] = p((h % 12) * 30 + m / 2, 42), [mx, my] = p(m * 6, 74);
      s += `<path d="M100 100L${hx} ${hy}" stroke="#0C1B5C" stroke-width="9" stroke-linecap="round"/><path d="M100 100L${mx} ${my}" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#0C1B5C"/>`;
      if (count !== undefined) {
        for (let v = 5; count && v <= m; v += 5) { const [a, b] = p(v * 6, 112); s += `<text x="${a}" y="${b + 7}" text-anchor="middle" font-size="21" fill="var(--line)">${v}</text>`; }
        return [250, 250, `<g transform="translate(25 25)">${s}</g>`, 'An analogue clock', 1.1];
      }
      return [200, 200, s, 'An analogue clock', 1.3];
    },
    ...Explain.DRAW,
  };
  function picture(v) {
    const [w, h, inner, label, zoom = 1] = DRAW[v.type](v);
    return `<div class="visual ${w > h * 1.7 ? 'wide' : 'tall'} ${v.type}"><svg viewBox="0 0 ${w} ${h}" width="${w * zoom}" height="${h * zoom}" style="--w:${Math.round(w * zoom)}px;--r:${(w / h).toFixed(3)}" role="img" aria-label="${label}" font-family="var(--display)">${inner}</svg></div>`;
  }

  /* ---------- Today's train ---------- */
  const today = () => Memory.dayOf();
  const dailyAt = () => (save.daily.day === today() ? save.daily.at : 0); // questions already answered today
  const dailyDone = () => dailyAt() >= Memory.LENGTH && !save.daily.train; // train: the run itself, kept until it has arrived
  const cargo = () => Story.LOADS[today() % Story.LOADS.length];
  const calm = (m) => m === 'practice' || m === 'daily' || m === 'mine'; // no clock: a mistake waits for Next, with a tip
  const upper = (s) => s[0].toUpperCase() + s.slice(1);

  function dailyButton() {
    const at = dailyAt(), place = at && save.daily.place || STOPS[Math.floor(hereOf(save.year) / STAGES)].place, back = Memory.due(save.know, today(), save.year).length;
    const trainIcon = icon('<path d="M6 34V20h12v-8h10v8h8a6 6 0 0 1 6 6v8z"/><circle cx="14" cy="38" r="5"/><circle cx="34" cy="38" r="5"/>');
    if (dailyDone()) return `<div class="first arrived">${trainIcon}<span><strong>Today's train is in</strong>${upper(cargo())} got there safely. The next train leaves tomorrow.</span></div>`;
    return `<button type="button" data-mode="daily" class="first">${trainIcon}<span><strong>Today's train</strong>${at >= Memory.LENGTH ? 'Every question is done. Bring it in!' : at ? `Waiting at question ${at + 1} of ${Memory.LENGTH}. Carry on?` : `Take ${cargo()} to ${place}. ${Memory.LENGTH} questions, no clock.${back ? ` ${back === 1 ? 'One old mistake is' : back + ' old mistakes are'} ready for another go.` : ''}`}</span></button>`;
  }

  /* ---------- Ways to play ---------- */
  const icon = (d) => `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
  const checkKey = (y) => (y < 3 ? 'check' + y : 'check'); // from Year 4 on it is the same check
  const MODES = {
    mine: { name: 'Gem mine', about: 'Crack rocks open and fill your cabinet with stones.', best: () => { const n = Object.keys(save.gems).length; return n ? `${n} of ${Gems.GEMS.length} found` : ''; },
      icon: icon('<path d="M14 8h20l9 12-19 22L5 20z"/><path d="M5 20h38M14 8l5 12 5 22 5-22 5-12M19 20l5-12 5 12" fill="none" stroke="#17244F" stroke-width="2.2" stroke-linejoin="round"/>') },
    clear: { name: 'Clear the line', about: 'Blast the track clear. Three lamps, three mistakes.', best: (y) => save.best['clear' + y] && `Best ${save.best['clear' + y]} of 20`,
      icon: icon('<path d="M4 40h40" class="l"/><circle cx="33" cy="32" r="7"/><circle cx="22" cy="34" r="5"/><circle cx="29" cy="22" r="5"/><path d="M5 26h9M7 18l7 3M7 34h6" class="l"/>') },
    express: { name: 'Express', about: '60 seconds. Go as far as you can.', best: (y) => save.best['express' + y] && `Best ${fmt(save.best['express' + y])} miles`,
      icon: icon('<circle cx="24" cy="27" r="16" class="l"/><path d="M24 27V17M19 5h10M24 5v6" class="l"/>') },
    race: { name: 'Rival race', about: 'First to 15 against three computer trains.', best: (y) => save.best['race' + y] && `Won ${save.best['race' + y]}`,
      icon: icon('<path d="M10 44V6" class="l"/><path d="M10 7h28l-7 9 7 9H10z"/>') },
    last: { name: 'Last train', about: 'Right answers add time. Wrong ones take it away.', best: (y) => save.best['last' + y] && `Best ${save.best['last' + y]} right`,
      icon: icon('<path d="M31 6a19 19 0 1 0 11 27A16 16 0 0 1 31 6z"/>') },
    practice: { name: 'Practice', about: '10 questions, no clock, with a tip when you slip.', best: () => '',
      icon: icon('<path d="M8 40l3-11L33 7l8 8-22 22z"/>') },
    check: { name: 'Tables check', about: '25 times tables, 6 seconds each.', for: (y) => `Times tables ${['2, 5 and 10', '2, 5 and 10', '2, 3, 4, 5, 8 and 10'][y] || '2 to 12'}. 6 seconds each.`, best: (y) => save.best[checkKey(y)] && `Best ${save.best[checkKey(y)]} of 25`,
      icon: icon('<rect x="8" y="6" width="32" height="37" rx="4" class="l"/><path d="M16 25l6 7 11-14" class="l"/>') },
  };
  // One sign for each topic, in the order of questions.js
  const SIGNS = ['•••', '10', '+', '−', '0–20', '±', '20', '×', '+', '−', '5p', '½', '×', '÷', '100', '123', '3:00', '¼', '×', '×', '÷', '≈', '−1', '0.1', '×10', 'x²', '7', '×', '%', '0.5', '( )', '−n', '%', '½=', 'n', '2:3'];

  /* ---------- Home ---------- */
  const hereOf = (y) => save.here[y] ?? y * 6 * STAGES;
  const isOpen = (n) => !!save.open[STATIONS[n].id];
  const openOn = (y) => YEARS[y].stations.filter((s) => save.open[s.id]).length;
  const picked = (y = save.year) => (save.pick[y] || []).filter((n) => STATIONS[n] && STATIONS[n].year === y);

  function show(view, html) {
    body.dataset.view = view;
    main.innerHTML = html;
    hud.hidden = view !== 'play';
    $('toast').hidden = true; $('card').hidden = true;
    delete body.dataset.mode;
    const playing = bonus || run;
    if (view === 'play') body.dataset.mode = playing.mode;
    scene.setMode(view === 'play' ? ({ clear: 'clear', coal: 'coal', cart: 'cart', mine: 'mine', dig: 'mine' }[playing.mode] || 'run') : { story: 'story', landing: 'landing', gems: 'gems' }[view] || 'home');
    $('signal').hidden = true;
    window.scrollTo(0, 0);
  }

  /* ---------- Front page ---------- */
  let tour = 0;
  function landing() {
    run = null; tour = 0;
    const y = save.year;
    body.dataset.year = 0;
    scene.setPlace(0); scene.setPower(1); scene.atPlatform('Number Line', true);
    const list = (n) => YEARS[n].stations.map((s) => `<li>${s.name}</li>`).join('');
    show('landing', `
      <section class="hero"><h1>Number Line</h1><p>Fast maths for Years 1 to 6. Every right answer helps to wake up a sleeping railway.</p>
        <div class="row"><button type="button" class="go big" data-act="play">${y === null ? 'Play' : `Carry on in Year ${y + 1}`}</button><a class="plain" href="#how">How it works</a></div></section>
      <div class="sheet">
        <section class="how" id="how"><h2>How to play</h2>
          <ol><li><b>Choose your year and topics</b>Pick one topic, a few, or let the whole line come to you.</li>
            <li><b>Take today's train</b>24 questions, no clock. It brings back the ones you missed on other days.</li>
            <li><b>Answer quickly</b>Quick right answers make the questions harder. After a mistake you see the right answer, and that question comes back later.</li>
            <li><b>Open the stations</b>Finish a topic and its station lights up. The person who lives there comes out to thank you.</li></ol></section>
        <section class="feature"><img src="src/img/clear.jpg" width="1200" height="640" alt="A green steam train facing a heap of rocks on the track">
          <div><h2>${MODES.clear.name}</h2><p>Something is always on the track: rocks, logs, snow, a few stubborn goats. Choose the right answer and a blast of steam clears the way. A wrong or late answer puts out one of your three lamps.</p><p>Clear 20 blocks to finish the run.</p></div></section>
        <section class="feature turn"><img src="src/img/mine.jpg" width="1200" height="640" loading="lazy" alt="A lantern-lit cave where a red stone rises out of a rock that has just split open">
          <div><h2>${MODES.mine.name}</h2><p>Three rocks wait in the wall. A bigger one has a harder question and a rarer stone inside. Three right in a row bring out a shining one, and so does putting an old mistake right.</p><p>There are 12 to find. Each has its own place in your cabinet, where you can turn it round and look inside.</p></div></section>
        <section class="ways"><h2>Five more ways to play</h2><ul>${Object.entries(MODES).slice(2).map(([, m]) => `<li>${m.icon}<div><b>${m.name}</b>${m.about}</div></li>`).join('')}</ul>
        <p class="after"><b>Then a short game.</b> Get 5 or more right in any of them and you earn a ride on Wren's hand truck. Jump the logs and pick up coal for extra miles.</p></section>
        <section class="learn"><h2>What each year practises</h2><p>Topics follow the National Curriculum in England.</p>
          <div class="years">${YEARS.map((v, n) => `<button type="button" data-year="${n}"><b>Year ${n + 1}</b><span class="line">${LINES[n]}</span><ul>${list(n)}</ul></button>`).join('')}</div></section>
        <section class="feature turn"><img src="src/img/story.jpg" width="1200" height="640" loading="lazy" alt="A lit station with flags, and a person on the platform beside the train">
          <div><h2>36 stations, 36 people</h2><p>The railway closed years ago. Wren the signaller needs a driver who can bring it back. Each person you meet says a sentence or two aloud, and you can skip them at any time.</p></div></section>
        <section class="adults"><h2>For parents and teachers</h2><dl>
          <div><dt>No account and no adverts</dt><dd>Children do not give a name or an email address.</dd></div>
          <div><dt>Progress stays in this browser</dt><dd>Nothing is sent anywhere. Another device or browser starts from the beginning.</dd></div>
          <div><dt>The level adjusts</dt><dd>Two quick right answers move a topic up a stage. Two mistakes move it down.</dd></div>
          <div><dt>Not sure about the clock?</dt><dd>Today's train and Practice have no timer. They give a tip after each mistake.</dd></div>
          <div><dt>Classroom friendly</dt><dd>Sound can be switched off. Everything works with a keyboard, a mouse or touch.</dd></div>
          <div><dt>Ready for the Year 4 check</dt><dd>From Year 4 the tables check has 25 questions with 6 seconds each, the same as the national one. Younger children get only the tables they have met.</dd></div></dl>
          <div class="row"><button type="button" class="go big" data-act="play">${y === null ? 'Play' : 'Carry on'}</button><button type="button" class="plain" data-act="report">See what they know</button></div></section>
      </div>`);
    scene.setSpeed(38);
  }

  function home() {
    run = null;
    $('milesTotal').textContent = fmt(save.miles);
    if (save.year === null) {
      scene.setPlace(2); scene.setPower(0.3); scene.atPlatform('Number Line', false, 'wren');
      delete body.dataset.year;
      show('home', `<section class="picker panel"><h2>Which year are you in?</h2><div>${YEARS.map((v, i) => `<button type="button" data-year="${i}"><b>Year ${i + 1}</b><span>Age ${i + 5} to ${i + 6}</span></button>`).join('')}</div></section>`);
      return;
    }
    const y = save.year, here = Math.floor(hereOf(y) / STAGES);
    body.dataset.year = y;
    const open = openOn(y);
    scene.setPlace(y); scene.setPower(open / 6); scene.atPlatform(STOPS[here].place, isOpen(here));
    show('home', `
      <div class="home">
        <section class="board solo" aria-label="Today's train">${dailyButton()}</section>
        <section class="panel topics" aria-label="Topics">
          <div class="tabs">${YEARS.map((_, i) => `<button type="button" data-year="${i}" data-short="${i + 1}" aria-label="Year ${i + 1}" aria-pressed="${i === y}">Year ${i + 1}</button>`).join('')}</div>
          <div class="line-name"><h2>What do you want to practise?</h2><p>${LINES[y]}: ${open} of 6 stations open</p></div>
          <div class="tiles">
            ${YEARS[y].stations.map((s, i) => { const n = y * 6 + i, stamp = save.stamps[s.id];
              return `<button type="button" class="tile" data-topic="${n}" ${isOpen(n) ? 'data-done' : ''}><i aria-hidden="true">${SIGNS[n]}</i><span><b>${s.name}</b><small>${STOPS[n].place}${isOpen(n) ? ', open' : stamp ? `, practice ${stamp}/10` : ''}</small></span></button>`; }).join('')}
          </div>
          <div class="chosen"><p id="chosen"></p><button type="button" class="plain" id="showMe"></button><button type="button" class="linkish" data-act="all">Use the whole line</button><button type="button" class="linkish" data-act="report">For grown-ups</button></div>
        </section>
        <section class="board" aria-label="Ways to play"><h2>How do you want to play?</h2>
          ${dailyButton()}
          ${Object.entries(MODES).map(([id, m]) => `<button type="button" data-mode="${id}">${m.icon}<span><strong>${m.name} <em>${m.best(y) || ''}</em></strong>${m.for ? m.for(y) : m.about}</span></button>`).join('')}
        </section>
      </div>`);
    paintTopics();
  }

  let newest = null; // the topic chosen last
  function paintTopics() {
    const p = picked(), example = p.includes(newest) ? newest : p.length ? p[p.length - 1] : Math.floor(hereOf(save.year) / STAGES);
    $('showMe').hidden = !Explain.lesson(example); $('showMe').dataset.lesson = example; $('showMe').textContent = `Show me: ${STATIONS[example].name}`;
    main.querySelectorAll('[data-topic]').forEach((b) => b.setAttribute('aria-pressed', p.includes(+b.dataset.topic)));
    const names = p.map((n) => STATIONS[n].name);
    $('chosen').textContent = !p.length ? 'The whole line, one topic after another. Tap a topic to choose your own.'
      : names.length === 1 ? `Only ${names[0]}. Tap more to mix them.` : names.length < 4 ? `A mix: ${names.join(', ')}.` : `A mix of ${names.length} topics.`;
    main.querySelector('[data-act=all]').hidden = !p.length;
  }

  main.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.year !== undefined && ['home', 'landing'].includes(body.dataset.view)) {
      const y = save.year = +b.dataset.year;
      store();
      if (!save.met) { save.met = true; store(); story(y, Story.intro.map((beat) => ({ beat })), home); return; }
      home();
      main.querySelector(`.tabs [data-year="${y}"]`).focus({ preventScroll: true });
    } else if (b.dataset.topic) {
      const n = newest = +b.dataset.topic, y = save.year, p = picked();
      save.pick[y] = p.includes(n) ? p.filter((x) => x !== n) : [...p, n].sort((a, c) => a - c);
      store(); paintTopics(); note(p.includes(n) ? 392 : 587);
    } else if (b.dataset.act === 'all') { save.pick[save.year] = []; store(); paintTopics(); main.querySelector('[data-topic]').focus({ preventScroll: true }); }
    else if (b.dataset.lesson) showMe(+b.dataset.lesson);
    else if (b.dataset.act === 'coal') startBonus();
    else if (b.dataset.act === 'gems') gems();
    else if (b.dataset.gem) exhibit(b.dataset.gem);
    else if (b.dataset.act === 'fact') tellFact((told + 1) % Gems.known(save.gems[shown].n));
    else if (b.dataset.act === 'play') { home(); main.focus({ preventScroll: true }); }
    else if (b.dataset.act === 'report') report();
    else if (b.dataset.again !== undefined) start(run.mode, run.topics);
    else if (b.dataset.mode === 'mine' && body.dataset.view === 'home') gems();
    else if (b.dataset.mode) start(b.dataset.mode);
    else if (b.dataset.station) start('practice', [+b.dataset.station]);
    else if (b.dataset.act === 'next') tell.next();
    else if (b.dataset.act === 'skip') tell.end();
    else if (b.dataset.act === 'hear') tell.hear();
    else if (b.dataset.act === 'home') { home(); main.focus({ preventScroll: true }); }
  });

  /* ---------- Story moments ---------- */
  let tell = null;
  // steps: [{ beat: [who, job, words], n }]. With a station number n, the train calls there and its lights come on.
  function story(year, steps, done) {
    let i = -1, at = null;
    const began = performance.now();
    body.dataset.year = year;
    show('story', '<section class="tale"><p class="who" id="who"></p><p class="words" id="words"></p><div class="row"><button type="button" class="go" data-act="next">Next</button><button type="button" class="plain" data-act="hear">Read it to me</button><button type="button" class="linkish" data-act="skip">Skip</button></div></section>');
    tell = {
      next() {
        if (i === 0 && performance.now() - began < 500) return; // a last Enter from the run
        if (++i >= steps.length) return tell.end();
        const { beat: [who, job, words], n } = steps[i];
        if (n !== undefined && n !== at) {
          at = n;
          const y = STATIONS[n].year;
          body.dataset.year = y;
          scene.setPlace(y); scene.setPower(openOn(y) / 6); scene.atPlatform(STOPS[n].place, false);
          scene.openStation(); sounds.station();
        } else if (n === undefined && at !== null) {
          scene.atPlatform(STOPS[at].place, true, 'wren');
        } else if (i === 0) { scene.setPlace(year); scene.setPower(openOn(year) / 6); scene.atPlatform(STOPS[Math.floor(hereOf(year) / STAGES)].place, false, 'wren'); }
        $('who').innerHTML = `<b>${who}</b> ${job}`;
        $('words').textContent = words;
        main.querySelector('[data-act=next]').textContent = i === steps.length - 1 ? 'Carry on' : 'Next';
        main.querySelector('[data-act=skip]').hidden = i === steps.length - 1;
        main.querySelector('[data-act=next]').focus({ preventScroll: true });
        if (save.sound) tell.hear(n === undefined ? 250 : 1100); // let the station chime finish first
        else { Voice.stop(); $('live').textContent = `${who}: ${words}`; }
        if (save.sound && steps[i + 1]) Voice.prepare(steps[i + 1].beat[0], steps[i + 1].beat[2]);
      },
      hear(wait = 0) {
        const { beat: [who, , words] } = steps[i];
        scene.setTalking(false);
        Voice.say(who, Story.DEEP.has(who), words, { wait, talking: (on) => scene.setTalking(on) });
      },
      end() { Voice.stop(); scene.setTalking(false); tell = null; done(); },
    };
    tell.next();
  }

  // What to show after a run that opened stations: at most two people, then Wren if a line is complete.
  function moments(opened) {
    const steps = opened.slice(-2).map((n) => ({ n, beat: [STOPS[n].who, `${STOPS[n].job}, ${STOPS[n].place}`, STOPS[n].line] }));
    const complete = [...new Set(opened.map((n) => STATIONS[n].year))].filter((y) => openOn(y) === 6);
    for (const y of complete) { // straight after the last person on that line
      const after = steps.findLastIndex((x) => x.n !== undefined && STATIONS[x.n].year === y);
      steps.splice(after < 0 ? steps.length : after + 1, 0, { beat: Story.lineOpen(y) });
    }
    if (complete.length && STATIONS.every((s) => save.open[s.id])) steps.push({ beat: Story.allOpen });
    return steps;
  }

  /* ---------- A run ---------- */
  let run = null;
  const RACE_TO = 15;

  const BLOCKS = 20, DIGS = 10; // rocks in a visit to the mine without a clock
  const mining = (m) => m === 'mine' || m === 'dig';
  const LAMP = '<svg viewBox="0 0 28 40" aria-hidden="true"><path d="M9 7a5 5 0 0 1 10 0" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6 9h16l2 6H4zM5 33h18v5H5z" fill="currentColor"/><rect class="glow" x="6" y="15" width="16" height="18" rx="3"/></svg>';

  // Everything Today's train needs to go on after leaving, reloading or closing the page.
  function keepDaily(answered) {
    const r = run, { rung, up, miss } = r.ladder;
    save.daily = { day: r.day, year: r.year, at: r.asked - !answered, right: r.right, miles: r.miles, opened: r.opened, place: r.place, here: hereOf(r.year), ladder: { rung, up, miss },
      misses: r.misses.map(({ full, key, station }) => ({ full, key, station })), train: r.daily.state(answered) };
    store();
  }

  // topics: station numbers to mix, or none to climb the whole line.
  function start(mode, topics = picked()) {
    if (mode === 'daily') { if (dailyDone()) return home(); topics = []; }
    const y = topics.length ? STATIONS[topics[0]].year : save.year;
    if (mode === 'practice' && !topics.length) topics = YEARS[y].stations.map((_, i) => y * 6 + i);
    sounds.horn();
    run = {
      mode, topics, course: topics.length && mode !== 'check' && !mining(mode) ? createCourse(topics) : null, lamps: 3, limit: 0, phase: 'signal', t: 0, light: -1, paused: false, year: y,
      left: { express: 60, last: 20, check: 6, dig: 90 }[mode] || 0,
      ladder: createLadder(hereOf(y)), dealer: createDealer(),
      q: null, typed: '', since: 0, streak: 0, right: 0, asked: 0, times: [], misses: [], miles: 0, mph: 0, top: 0, opened: [],
      list: mode === 'check' ? tablesCheck(y) : null, results: [],
      rivals: mode === 'race' ? [['Dash', 0.85, '#E0246E'], ['Rusty', 1.08, '#B85300'], ['Dawdle', 1.4, '#12924F']].map(([name, slow, colour]) => ({ name, colour, at: 0, every: Math.max(1.6, save.pace + 0.5) * slow * (0.92 + Math.random() * 0.16) })) : null,
    };
    if (mining(mode)) { // chosen topics, or this line's stations up to where the child is now
      const here = Math.floor(hereOf(y) / STAGES), from = topics.length ? topics : Array.from({ length: here - y * 6 + 1 }, (_, i) => y * 6 + i);
      run.mine = Gems.createMine({ topics: from, even: !!topics.length, have: save.gems, make: (n, stage) => make(STATIONS[n], stage), related: mode === 'mine' ? Memory.related : undefined });
      run.found = [];
    }
    if (mode === 'daily') {
      const d = save.daily.day === today() ? save.daily : {}, same = d.train && d.year === y;
      if (same && d.here === hereOf(y)) Object.assign(run.ladder, d.ladder); // unless another game has moved the child on since
      run.daily = Memory.createDaily(save.know, { day: today(), year: y, ladder: run.ladder, from: dailyAt(), saved: same ? d.train : null });
      run.day = today(); run.place = d.place || STOPS[Math.floor(hereOf(y) / STAGES)].place; run.load = cargo();
      run.asked = dailyAt(); run.right = d.right || 0; run.misses = d.misses || []; run.miles = d.miles || 0; run.opened = d.opened || [];
    }
    body.dataset.year = y;
    scene.setPlace(y); scene.setPower(openOn(y) / 6);
    { const n = topics.length ? topics[0] : Math.floor(run.ladder.rung / STAGES); if (mode === 'check') scene.atPlatform('Tables Check', true); else scene.atPlatform(STOPS[n].place, isOpen(n)); }
    show('play', `
      ${run.rivals ? `<div class="race" aria-hidden="true"><div class="me"><b>You</b><span><i id="me" style="--c:var(--line)"></i></span></div>${run.rivals.map((v, i) => `<div>${v.name}<span><i id="rival${i}" style="--c:${v.colour}"></i></span></div>`).join('')}</div>`
        : ''}
      <section class="play">${mode === 'race' || mode === 'practice' || mode === 'mine' ? '' : mode === 'daily' ? '<div class="gauge legs"><i id="gauge"></i></div>' : '<div class="gauge"><i id="gauge"></i></div>'}<div class="where" id="where"></div><div class="ask" id="ask"><div class="sum">Get ready</div><div class="note"></div></div><div id="pad"></div></section>`);
    $('hudMainLabel').textContent = { express: 'seconds', last: 'seconds', check: 'seconds', race: 'to go', practice: 'to go', mine: 'to go', dig: 'seconds', daily: 'to go', clear: 'cleared' }[mode];
    $('lamps').hidden = mode !== 'clear'; $('lamps').innerHTML = LAMP.repeat(3);
    $('hudSpeed').parentElement.hidden = $('hudScore').parentElement.hidden = mode === 'clear';
    if (mining(mode)) $('hudSpeed').parentElement.hidden = true;
    $('hudScoreLabel').textContent = mode === 'check' ? 'of 25' : mining(mode) ? 'stones' : 'right';
    $('signal').hidden = false; $('signal').dataset.on = '';
    where(); pad(); updateHud();
    if (mode === 'clear') scene.block();
    if (run.mine) scene.rocks(run.mine.slots);
    main.focus({ preventScroll: true });
  }

  function where() {
    const el = $('where');
    if (run.mode === 'check') { el.innerHTML = `<b>Year ${run.year + 1}</b> Tables check`; return; }
    if (run.mine) { el.innerHTML = run.q ? `<b>${Gems.SIZES[run.slot]} rock</b> ${STATIONS[run.q.station].name}` : ''; if (run.q) body.dataset.year = STATIONS[run.q.station].year; return; }
    if (run.daily && run.q) {
      const s = STATIONS[run.q.station]; body.dataset.year = s.year;
      el.innerHTML = `<b>${{ back: 'Back again', again: 'Another go', related: 'Turn it round', new: 'Next on the line', mix: 'A mix' }[run.q.kind]}</b> ${run.q.kind === 'related' ? 'The same numbers, another question' : s.name}`;
      return;
    }
    const n = run.course ? (run.q ? run.q.station : run.topics[0]) : Math.floor(run.ladder.rung / STAGES), s = STATIONS[n];
    body.dataset.year = s.year;
    const stage = run.course ? run.course.stage(n) : run.ladder.rung % STAGES;
    el.innerHTML = `<b>Year ${s.year + 1}</b> ${s.name}` + (run.mode === 'practice' ? '' : `<ol role="img" aria-label="Stage ${stage + 1} of 3">${[0, 1, 2].map((i) => `<li class="${i <= stage ? 'on' : ''}"></li>`).join('')}</ol>`);
  }

  function pad() {
    const el = $('pad'), c = run.q ? run.q.options || run.q.choices : run.mode === 'clear' ? ['', '', '', ''] : null;
    if (c) { el.innerHTML = `<div class="pad choices" data-n="${c.length}">${c.map((x, i) => `<button type="button" data-choice="${i}">${run.mode === 'clear' ? `<kbd aria-hidden="true">${i + 1}</kbd>` : ''}${rich(x)}</button>`).join('')}</div>`; return; }
    // The digits, 0 and Go never move. The fourth column holds Delete and, for topics that need one, a minus, a point or a colon.
    // It goes by topic and not by question: a minus that came and went would give the answer away.
    const extra = keysNow();
    if (el.querySelector('.rub') && el.dataset.extra === extra) return;
    el.dataset.extra = extra;
    el.innerHTML = `<div class="pad">${['7', '8', '9'].map(key).join('')}<button type="button" class="rub" data-key="Backspace" style="grid-area:1/4/${extra ? 3 : 4}/5">Delete</button>${extra ? key(extra, 'style="grid-area:3/4/4/5"') : ''}${['4', '5', '6', '1', '2', '3', '0'].map((k) => key(k)).join('')}<button type="button" class="enter" data-key="Enter" style="grid-column:span 3">Go</button></div>`;
    function key(k, more) { const say = { '−': 'minus', '.': 'decimal point', ':': 'colon' }[k]; return `<button type="button" data-key="${k}"${say ? ` aria-label="${say}"` : ''} ${typeof more === 'string' ? more : ''}>${k}</button>`; }
  }
  const keysNow = () => (run.q && STATIONS[run.q.station] && STATIONS[run.q.station].keys) || '';

  // In the mine the child chooses: a bigger rock is a harder question with a rarer stone.
  function choosing() {
    if (run.mode === 'mine' ? run.asked >= DIGS : run.left <= 0) return finish();
    run.phase = 'pick'; run.t = 0; run.q = null; run.typed = '';
    scene.rocks(run.mine.slots); scene.choose(-1);
    main.querySelector('.play').classList.add('picking'); $('ask').innerHTML = '';
    $('where').innerHTML = '<span>Which rock?</span>';
    $('pad').innerHTML = `<div class="rocks">${run.mine.slots.map((s, i) => `<button type="button" data-rock="${i}" style="--gem:${s.gem.colour}"><kbd aria-hidden="true">${i + 1}</kbd><span class="sr">${Gems.SIZES[i]} rock: </span>${s.q.visual ? picture(s.q.visual) : `<b class="${s.q.text.length > 17 ? 'long' : s.q.text.length > 11 ? 'mid' : ''}">${rich(s.q.text.replace(/ = □$/, ''), '<i class="gap"></i>')}</b>`}<span class="inside"><i class="dot"></i>${s.gem.name}${save.gems[s.gem.id] ? '' : ' <em>New</em>'}</span></button>`).join('')}</div>`;
    $('live').textContent = `${run.card ? showCard(run.card) : ''}Which rock? Press 1, 2 or 3.`;
    updateHud();
  }
  // What the last stone has to tell, shown over the cave until the next rock is chosen. It never has to be closed.
  function showCard({ id, bright }) {
    const g = Gems.byId(id), n = save.gems[id].n, known = Gems.known(n), fact = g.facts[known > Gems.known(n - 1) ? known - 1 : n % known], el = $('card');
    el.hidden = false; el.style.setProperty('--gem', g.colour);
    el.querySelector('b').textContent = g.name; el.querySelector('span').textContent = fact;
    drawGem(el.querySelector('canvas'), g, bright);
    return `${g.name}. ${fact} `;
  }
  function choose(i) {
    if (!run || run.phase !== 'pick' || run.paused) return;
    $('card').hidden = true; run.card = null;
    run.slot = i; run.q = run.mine.slots[i].q; run.asked++;
    scene.choose(i); sounds.pick(); main.querySelector('.play').classList.remove('picking'); $('pad').innerHTML = '';
    run.typed = ''; run.since = 0; run.phase = 'ask';
    pad(); ask(); where(); updateHud();
    $('live').textContent = (run.q.visual ? main.querySelector('.visual svg').getAttribute('aria-label') + '. ' : '') + spoken(run.q.text);
  }
  const spoken = (text) => text.replace('□', 'what').replace(/[{}]/g, '').replace('−', 'minus');

  function nextQuestion() {
    const m = run.mode;
    if (run.mine) return choosing();
    if (m === 'check') { if (run.asked >= 25) return finish(); run.q = run.list[run.asked]; }
    else if (m === 'daily') {
      if (run.asked >= Memory.LENGTH) return finish();
      run.q = run.daily.next();
      const leg = run.daily.leg(run.asked);
      if (run.leg !== undefined && leg !== run.leg) stopAt(leg);
      run.leg = leg;
    } else if (m === 'practice') {
      if (run.asked >= 10) return finish();
      const stage = Math.min(2, Math.floor(run.asked / 4));
      const prev = run.q && run.q.key;
      const n = run.topics[run.asked % run.topics.length];
      for (let i = 0; i < 9; i++) { run.q = make(STATIONS[n], stage); if (run.q.key !== prev) break; }
    } else run.q = run.course ? run.course.next() : run.dealer.next(run.ladder.rung);
    if (m === 'clear') { // slow at first, quicker as the run goes on
      run.q = { ...run.q, options: options(run.q) };
      run.limit = 2 + STATIONS[run.q.station].pace * 2.2 * Math.max(0.6, 1 - run.asked * 0.022);
      scene.block();
    }
    run.asked++;
    if (run.daily) keepDaily(false);
    run.typed = ''; run.since = 0; run.phase = 'ask';
    if (m === 'check') run.left = 6;
    pad(); ask('', run.q.showTip ? `<span class="tip">${rich(run.q.tip)}</span>` : '');
    if (run.course || run.daily) where();
    const q = run.q;
    $('live').textContent = (q.visual ? main.querySelector('.visual svg').getAttribute('aria-label') + '. ' : '') + spoken(q.text);
  }

  function ask(state = '', noteHtml = '', visual = run.q.visual) {
    const q = run.q, el = $('ask');
    const shown = q.choices || q.options ? (run.typed || '') : run.typed.replace('-', '−');
    const plain = q.text.replace(/[{}]/g, '');
    el.className = 'ask ' + state;
    el.innerHTML = (visual ? picture(visual) : '') +
      `<div class="sum ${plain.length > 15 || q.visual ? 'long' : plain.length > 12 ? 'mid' : ''}">${rich(q.text, `<span class="slot">${rich(shown)}</span>`)}</div><div class="note ${state.startsWith('is-wrong') ? 'bad' : ''}">${noteHtml}</div>`;
  }

  function press(k) {
    if (!run || run.paused) return;
    if (run.phase === 'wrong') { if (k === 'Enter' && run.t > 0.5) nextQuestion(); return; }
    if (run.phase !== 'ask' || run.q.choices || run.q.options) return;
    if (k === 'Enter') return submit(run.typed);
    if (k === 'Backspace') run.typed = run.typed.slice(0, -1);
    else if (k === '-' || k === '−') { if (keysNow() === '−') run.typed = run.typed.startsWith('-') ? run.typed.slice(1) : '-' + run.typed; }
    else if (k === '.' || k === ':') { if (keysNow() === k && !run.typed.includes(k)) run.typed += k; }
    else if (run.typed.length < (run.q.time ? 5 : 7)) run.typed += k;
    const slot = main.querySelector('.slot');
    if (slot) slot.textContent = run.typed.replace('-', '−');
  }

  function submit(given, timedOut) {
    if (!run || run.phase !== 'ask' || run.paused) return;
    if (!timedOut && !run.q.choices && !/\d/.test(given)) return;
    if (!timedOut && unfinished(run.q, given)) { const say = 'Write the minutes too, with two digits.'; main.querySelector('.note').innerHTML = `<span class="tip">${say}</span>`; $('live').textContent = say; return; }
    const q = run.q, ok = isRight(q, given), secs = run.since;
    run.typed = given;
    const old = run.mine && save.know.facts[Memory.keyOf(q)], putRight = !!run.mine && ok && (!!q.repeat && !q.related || !!old && old.due <= today()); // missed before, right now
    // In the mine the question can be read before a rock is chosen, so the time says nothing.
    Memory.record(save.know, { question: q, ok, secs, pace: q.station === null ? 5 : STATIONS[q.station].pace, day: today(), sure: !q.options && !run.mine });
    store();

    if (run.mode === 'check') { // no marking until the end, as in the real check
      run.results.push({ q, ok });
      if (ok) { run.right++; run.times.push(secs); } else run.misses.push(q);
      setSpeed(70); run.phase = 'gap'; run.t = 0;
      ask('', run.asked < 25 ? 'Next one coming up' : 'That was the last one');
      updateHud();
      return;
    }

    const pace = STATIONS[q.station].pace, quick = secs <= pace;
    const course = run.mode === 'practice' || run.mine ? null : run.course;
    const moved = run.mode === 'practice' || run.mine || course || run.daily && q.kind !== 'new' ? 0 : run.ladder.answer(ok, secs, pace);
    const finished = course && course.answer(q.station, ok, secs, pace);
    if (ok) {
      run.right++; run.streak++; run.times.push(secs); if (run.daily) run.daily.putRight(q);
      if (!calm(run.mode) && !run.mine) save.pace = save.pace * 0.9 + Math.min(15, secs) * 0.1;
      setSpeed(Math.max(30, run.mph) + (quick ? 14 : 7));
      run.miles += Math.round(run.mph / (calm(run.mode) ? 20 : 8));
      if (run.mode === 'last') run.left = Math.min(30, run.left + Math.max(1.2, 3.4 - run.right * 0.06));
      if (run.mode === 'clear') { sounds.blast(run.streak); scene.blast(run.asked < BLOCKS); } else if (!run.mine) sounds.right(run.streak);
      run.phase = 'right'; run.t = 0;
      if (run.mine) {
        const g = run.mine.took(run.slot, Gems.shines(run.streak, putRight)), had = save.gems[g.id] || { n: 0, bright: false };
        save.gems[g.id] = { n: had.n + 1, bright: had.bright || g.bright }; store();
        run.found.push(g); run.card = g; run.miles += g.miles - Math.round(run.mph / (calm(run.mode) ? 20 : 8)); // a stone is worth its own miles, whatever the speed
        scene.strike(g.bright); sounds.clank(); setTimeout(() => sounds.gem(run ? run.slot : 0, g.bright), 130);
        const name = Gems.byId(g.id).name;
        ask('is-right', `<span class="found">${putRight ? 'You put it right! ' : ''}${g.isNew ? `New stone: ${name}!` : g.bright ? `A shining ${name.toLowerCase()}!` : name}</span>`);
        $('live').textContent = `${putRight ? 'You put it right!' : 'Right.'} ${g.bright ? 'A shining ' : ''}${name}.`;
      } else ask('is-right');
    } else {
      run.streak = 0; run.misses.push(q); run.mine ? run.mine.missed(run.slot) : (run.daily || course || run.dealer).missed(q);
      setSpeed(Math.max(20, run.mph * 0.5)); if (run.mine) { scene.strike(null); sounds.clank(); } else scene.brake(); sounds.wrong();
      if (run.mode === 'clear') { run.lamps--; sounds.lamp(); }
      if (run.mode === 'last') run.left -= 3;
      run.phase = 'wrong'; run.t = 0;
      const why = calm(run.mode) && Explain.explain(q), see = why && why.see; // one picture at most: a question with its own keeps its place
      const tip = calm(run.mode) ? `${see && !q.visual ? picture(see) : ''}<span class="tip">${why ? unbroken(why.say) : rich(q.tip)}</span><div class="row"><button type="button" class="go" data-key="Enter">${run.mine ? 'Choose a rock' : 'Next question'}</button>${Explain.lesson(q.station) ? `<button type="button" class="plain" data-lesson="${q.station}">Show me</button>` : ''}</div>` : '';
      ask(why ? 'is-wrong why' : 'is-wrong', `<span class="full">${rich(q.full)}</span>` + (run.mine && !tip ? '<span class="tip">The stone is still in the rock.</span>' : '') + tip, q.visual && see || q.visual);
      $('live').textContent = (timedOut ? 'Too late. ' : 'Not quite. ') + (q.full + (why ? '. ' + why.say : '')).replace(/[{}]/g, '');
    }
    if (q.options) q.options.forEach((x, i) => { // show which one it was
      const b = main.querySelector(`[data-choice="${i}"]`);
      if (isRight(q, x)) b.classList.add('yes'); else if (x === given) b.classList.add('no'); else b.classList.add('dim');
    });
    if (moved) arrive(moved);
    if (finished && !isOpen(q.station)) { sounds.station(); if (run.mode !== 'clear') scene.passStation(STOPS[q.station].place, true); unlock(q.station); }
    if (run.mode !== 'practice' && run.ladder.finished) unlock(STATIONS.length - 1);
    if (run.daily) keepDaily(true);
    updateHud();
    if (run.mode === 'race' && run.right >= RACE_TO) finish();
  }

  function arrive(moved) {
    const rung = run.ladder.rung, s = STATIONS[Math.floor(rung / STAGES)];
    const crossed = Math.floor(rung / STAGES) !== Math.floor((rung - moved) / STAGES);
    const lineBefore = body.dataset.year;
    if (!run.daily) where();
    if (!crossed) return;
    if (moved > 0) { sounds.station(); if (run.mode !== 'clear') scene.passStation(STOPS[s.n - 1].place, true); unlock(s.n - 1); }
    if (String(s.year) !== lineBefore) { scene.goTo(s.year); scene.setPower(openOn(s.year) / 6); }
  }

  // Today's train calls at a station after each leg.
  function stopAt(leg) {
    sounds.station(); scene.passStation(STOPS[Math.floor(hereOf(run.year) / STAGES)].place, true);
    const t = $('toast'), left = run.daily.legs - leg;
    t.textContent = left === 1 ? 'Last leg!' : `${left} legs to go`; t.hidden = false;
    clearTimeout(unlock.timer); unlock.timer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  // Saved straight away, so leaving a run early never closes a station again.
  function unlock(n) {
    if (isOpen(n)) return;
    save.open[STATIONS[n].id] = true; run.opened.push(n); store();
    const t = $('toast');
    t.textContent = `${STOPS[n].place} is open!`; t.hidden = false;
    clearTimeout(unlock.timer); unlock.timer = setTimeout(() => { t.hidden = true; }, 2600);
    $('live').textContent = t.textContent;
  }

  function setSpeed(mph) { run.mph = Math.min(TOP_MPH, mph); run.top = Math.max(run.top, run.mph); if (run.mode !== 'clear' && !run.mine) scene.setSpeed(run.mph); }

  function updateHud() {
    const m = run.mode;
    const mainText = m === 'clear' ? run.right : m === 'mine' ? DIGS - run.asked + (run.phase === 'ask' ? 1 : 0) : m === 'race' ? Math.max(0, RACE_TO - run.right) : calm(m) ? (m === 'daily' ? Memory.LENGTH : 10) - Math.max(0, run.asked - (run.phase === 'ask' ? 1 : 0)) : Math.max(0, Math.ceil(run.left));
    set('hudMain', mainText); set('hudScore', m === 'check' ? Math.max(1, run.asked) : run.right); set('hudSpeed', Math.round(scene.speed));
    $('hudMain').parentElement.classList.toggle('low', (m === 'express' || m === 'last' || m === 'dig') && run.left <= 5 && run.phase !== 'signal');
    const g = $('gauge'), full = m === 'clear' ? (run.q ? 1 - run.since / run.limit : 1) : m === 'daily' ? Math.max(0, run.asked - (run.phase === 'ask' ? 1 : 0)) / Memory.LENGTH : run.left / { express: 60, last: 30, check: 6, dig: 90 }[m];
    if (g) { g.style.transform = `scaleX(${Math.max(0, Math.min(1, full))})`; g.classList.toggle('low', m === 'clear' && full < 0.3); }
    if (m === 'clear') { [...$('lamps').children].forEach((l, i) => l.classList.toggle('out', i >= run.lamps)); $('lamps').setAttribute('aria-label', `${run.lamps} of 3 lamps lit`); }
    if (run.rivals) { $('me').style.left = (100 * run.right) / RACE_TO + '%'; run.rivals.forEach((v, i) => { $('rival' + i).style.left = Math.min(100, (100 * v.at) / RACE_TO) + '%'; }); }
  }
  function set(id, v) { const el = $(id); if (el.textContent !== String(v)) el.textContent = v; }

  function tick(dt) {
    if (bonus) return bonusTick(dt);
    if (!run || run.paused || run.phase === 'done') return;
    run.t += dt;
    if (run.phase === 'signal') {
      const light = Math.min(2, Math.floor(run.t / 0.75));
      if (light !== run.light) { run.light = light; $('signal').dataset.on = light; sounds.light(light); if (light === 2 && !run.mine) scene.setSpeed(run.mode === 'clear' ? 45 : 30); }
      if (run.t > 1.9) { $('signal').hidden = true; setSpeed(30); nextQuestion(); }
      return;
    }
    // The clock waits while a correction is on screen, so there is time to read it.
    if (run.phase === 'ask') run.since += dt;
    if (run.phase === 'ask' || run.phase === 'pick' || (run.phase === 'right' && run.mode !== 'check' && !run.mine)) { // no time is lost while a stone comes out
      if (!['race', 'practice', 'daily', 'clear', 'mine'].includes(run.mode)) run.left -= dt;
    }
    if (run.rivals) for (const v of run.rivals) v.at = Math.min(RACE_TO, v.at + dt / v.every);

    if (run.mode === 'clear') {
      const over = run.lamps <= 0 || run.asked >= BLOCKS;
      if (run.phase === 'ask') { scene.approach(run.since / run.limit); if (run.since >= run.limit) submit('', true); }
      else if (run.phase === 'right' && run.t > (over ? 1.6 : 0.95)) { if (over) return finish(); nextQuestion(); }
      else if (run.phase === 'wrong' && run.t > 2.2) { if (run.lamps <= 0) return finish(); sounds.lamp(); scene.shove(!over); run.phase = 'right'; run.t = 0; }
    } else if (run.mode === 'check') {
      if (run.phase === 'ask' && run.left <= 0) submit(run.typed, true);
      else if (run.phase === 'gap' && run.t > (run.asked < 25 ? 3 : 1.5)) nextQuestion();
    } else {
      if ((run.mode === 'express' || run.mode === 'last' || run.mode === 'dig') && run.left <= 0 && run.phase !== 'wrong' && !(run.mine && run.phase === 'right')) return finish();
      if (run.phase === 'right' && run.t > (run.mode === 'mine' ? (run.found[run.found.length - 1].isNew ? 2.6 : 1.7) : run.mine ? 1.15 : calm(run.mode) ? 0.7 : 0.18)) nextQuestion();
      else if (run.phase === 'wrong' && !calm(run.mode) && run.t > 2) { if (run.left <= 0 && run.mode !== 'race') return finish(); nextQuestion(); }
    }
    if (run && run.phase !== 'done') updateHud();
  }

  /* ---------- A short game without maths, earned with 5 right answers ---------- */
  let bonus = null; // { mode: 'coal' or 'cart', game, paused, mph, over, streak, done }
  function startBonus() {
    if (!run || run.phase !== 'done' || run.coal !== undefined || !run.showResults) return;
    Voice.stop(); sounds.horn();
    const cart = !!run.mine, secs = CoalRun.earned(run.right);
    const game = cart ? Gems.createCart(secs, run.found.map((g) => g.id)) : CoalRun.create(secs);
    bonus = { mode: cart ? 'cart' : 'coal', game, paused: false, mph: 0, over: 0, streak: 0, done: run.showResults };
    show('play', cart ? '<section class="play"><button type="button" class="go steer" data-steer="-1" aria-label="Left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4L6 12l10 8z"/></svg></button><p>Move your finger or the mouse, or use the arrow keys</p><button type="button" class="go steer" data-steer="1" aria-label="Right"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l10 8-10 8z"/></svg></button></section>'
      : '<section class="play"><button type="button" class="go jump" data-jump>Jump</button><p>Tap anywhere, or press Space</p></section>');
    if (cart) scene.cart(game, Gems.GEMS); else scene.coal(game);
    $('hudMainLabel').textContent = 'seconds'; $('hudScoreLabel').textContent = cart ? 'stones' : 'coal'; $('lamps').hidden = true;
    $('hudSpeed').parentElement.hidden = true; $('hudScore').parentElement.hidden = false; $('hudMain').parentElement.classList.remove('low');
    $('live').textContent = cart ? 'Catch the stones. Use the left and right arrow keys.' : 'Coal run. Press Space to jump the logs.';
    bonusHud(); main.focus({ preventScroll: true });
  }
  const haul = (b) => (b.mode === 'cart' ? b.game.stones : b.game.coal);
  function bonusHud() { set('hudMain', Math.ceil(bonus.game.left)); set('hudScore', haul(bonus)); }
  function bonusTick(dt) {
    const b = bonus;
    if (b.paused) return;
    for (const e of b.game.tick(dt)) {
      if (e === 'jump') sounds.jump();
      else if (e === 'coal' || e === 'gem') sounds.coal(b.streak++);
      else { b.streak = 0; sounds.spill(); if (e === 'rock') scene.bump(); else scene.spill(); }
    }
    bonusHud();
    if (!b.game.over) return;
    if (!b.over) { sounds.finish(); const n = haul(b); $('toast').textContent = b.mode === 'cart' ? `${n} ${n === 1 ? 'stone' : 'stones'}!` : `${n} coal!`; $('toast').hidden = false; }
    if ((b.over += dt) > 1.4) endBonus();
  }
  function endBonus() { // also when leaving early: what was picked up so far is kept
    const { mode, game, done } = bonus, got = haul(bonus);
    bonus = null; run.coal = got; save.miles += got;
    if (mode === 'cart') for (const [id, n] of Object.entries(game.caught)) if (n) save.gems[id].n += n;
    run.coalBest = got > (save.best[mode] || 0);
    if (run.coalBest) save.best[mode] = got;
    store(); $('milesTotal').textContent = fmt(save.miles);
    done();
    main.style.pointerEvents = 'none'; setTimeout(() => { main.style.pointerEvents = ''; }, 600); // a last jump must not press a button
  }

  /* ---------- The gem mine: its entrance and the cabinet ---------- */
  let shown = null;
  function gems() {
    run = null; const y = save.year, n = Object.keys(save.gems).length, chosen = picked();
    body.dataset.year = y; scene.setPlace(y);
    show('gems', `<section class="results gems"><div class="case">
        <div class="stone" aria-live="polite"><h2 tabindex="-1" id="resultTitle"></h2><p id="stoneFact"></p></div>
        <div class="more"><button type="button" class="plain" id="factButton" data-act="fact" hidden></button><span id="factHint"></span></div>
        <div class="dig"><button type="button" class="go" data-mode="mine"><b>Take your time</b><span>${DIGS} rocks, no clock</span></button>
          <button type="button" class="go" data-mode="dig"><b>Beat the clock</b><span>90 seconds${save.best['dig' + y] ? `. Best ${save.best['dig' + y]}` : ''}</span></button>
          <p>${chosen.length ? `Questions from ${chosen.length === 1 ? STATIONS[chosen[0]].name : `your ${chosen.length} topics`}.` : `Questions from ${LINES[y]}.`} <button type="button" class="linkish" data-act="home">Back</button></p></div></div>
      <div class="shelf"><h3>Your cabinet <small>${n} of ${Gems.GEMS.length} found</small></h3><ul>${Gems.GEMS.map((g) => { const have = save.gems[g.id]; return `<li><button type="button" data-gem="${g.id}" class="${have ? have.bright ? 'shining' : '' : 'missing'}" style="--gem:${g.colour}"><canvas></canvas><b>${g.name}</b><small>${have ? `${fmt(have.n)} found` : `${Gems.SIZES[g.size]} rocks`}</small></button></li>`; }).join('')}</ul></div></section>`);
    main.querySelectorAll('[data-gem] canvas').forEach((c, i) => { const g = Gems.GEMS[i], have = save.gems[g.id]; drawGem(c, g, !!have && have.bright); }); // a missing one shows as a shadow
    const found = Gems.GEMS.filter((g) => save.gems[g.id]);
    exhibit((found[found.length - 1] || Gems.GEMS[11]).id);
    $('resultTitle').focus({ preventScroll: true });
  }
  function exhibit(id) {
    const g = Gems.byId(id), have = save.gems[id]; shown = id;
    scene.exhibit(g, have ? have.bright : null);
    $('resultTitle').textContent = g.name;
    if (have) tellFact(Gems.known(have.n) - 1); // the newest one first
    else { $('stoneFact').textContent = `Still in the rock. Look in ${Gems.SIZES[g.size].toLowerCase()} rocks.`; $('factButton').hidden = true; $('factHint').textContent = ''; }
    main.querySelectorAll('[data-gem]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.gem === id));
  }
  let told = 0;
  function tellFact(i) {
    const g = Gems.byId(shown), have = save.gems[shown], known = Gems.known(have.n), next = Gems.next(have.n); told = i;
    $('stoneFact').textContent = g.facts[i];
    $('factButton').hidden = known < 2; $('factButton').textContent = 'Another fact';
    $('factHint').textContent = next ? `Find ${next} more to open a new one.` : have.bright ? '' : 'Get three right in a row to find a shining one.';
  }
  { // turning the stone by hand
    const el = $('scene').parentElement; let from = null;
    el.addEventListener('pointerdown', (e) => { if (body.dataset.view !== 'gems' || e.target.closest('button')) return; from = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => { if (!from) return; scene.turnGem((e.clientX - from[0]) * 0.011, (e.clientY - from[1]) * 0.008, true); from = [e.clientX, e.clientY]; });
    for (const done of ['pointerup', 'pointercancel']) el.addEventListener(done, () => { if (from) scene.turnGem(0, 0, false); from = null; });
  }

  /* ---------- Results ---------- */
  function finish() {
    const r = run, y = r.year, m = r.mode;
    r.phase = 'done';
    const before = save.miles;
    if (m === 'check') r.miles = r.right * 5;
    if (r.rivals) { r.place = 1 + r.rivals.filter((v) => v.at >= RACE_TO).length; r.miles += [60, 30, 15, 0][r.place - 1]; }
    const won = m === 'clear' && r.lamps > 0;
    if (m === 'clear') r.miles = r.right * 6 + (won ? r.lamps * 20 : 0);
    if (m === 'daily') { r.miles += 100; save.daily = { day: r.day, at: r.asked, right: r.right }; }
    if (r.mine) r.miles = r.found.reduce((n, g) => n + g.miles, 0);
    save.miles += r.miles;
    const answered = m === 'daily' ? r.asked : r.right + r.misses.length;
    const bestKey = m === 'check' ? checkKey(y) : m + y;
    let record = false;
    const beat = (v) => { record = v > 0 && v > (save.best[bestKey] || 0); if (record) save.best[bestKey] = v; };
    if (m === 'express') beat(r.miles);
    if (m === 'last' || m === 'check' || m === 'clear' || m === 'dig') beat(r.right);
    if (m === 'race' && r.place === 1) save.best[bestKey] = (save.best[bestKey] || 0) + 1;
    const only = m === 'practice' && r.topics.length === 1 ? r.topics[0] : null;
    if (only !== null && r.right >= 8 && !isOpen(only)) {
      unlock(only);
      if (Math.floor(hereOf(y) / STAGES) === only && only % 6 < 5) save.here[y] = (only + 1) * STAGES;
    }
    if (only !== null) { const id = STATIONS[only].id; save.stamps[id] = Math.max(save.stamps[id] || 0, r.right); }
    if (!r.course && !r.mine && m !== 'check') {
      // Runs can wander on to other lines; the saved train stays on this year's line.
      const first = y * 6 * STAGES;
      save.here[y] = Math.max(first, Math.min(first + 6 * STAGES - 1, r.ladder.rung));
    }
    store();
    sounds.finish();
    $('milesTotal').textContent = fmt(save.miles);

    const avg = r.times.length ? r.times.reduce((a, b) => a + b, 0) / r.times.length : 0;
    const fresh = r.mine ? r.found.filter((g) => g.isNew).map((g) => Gems.byId(g.id).name) : [], shining = r.mine ? r.found.filter((g) => g.bright).length : 0;
    const title = r.mine ? `You found ${r.right} ${r.right === 1 ? 'stone' : 'stones'}`
      : m === 'clear' ? (won ? (r.lamps === 3 ? 'Line clear, every lamp lit!' : 'Line clear!') : `You cleared ${r.right} ${r.right === 1 ? 'block' : 'blocks'}`)
      : m === 'check' ? `${r.right} out of 25`
      : m === 'race' ? ['You won the race!', 'Second place', 'Third place', 'Fourth place'][r.place - 1]
      : m === 'practice' ? `${r.right} out of 10`
      : m === 'daily' ? `${upper(r.load)} arrived!`
      : m === 'last' ? `${r.right} right before time ran out` : `You travelled ${fmt(r.miles)} miles`;
    const coming = m === 'daily' ? Memory.due(save.know, today() + 1, y).length : 0;
    const lead = r.mine && fresh.length ? `New in your cabinet: ${fresh.length > 1 ? fresh.slice(0, -1).join(', ') + ' and ' : ''}${fresh[fresh.length - 1]}.`
      : record ? 'That is your best yet.'
      : r.mine ? (r.right ? 'Bigger rocks have harder questions and rarer stones.' : 'They are still in the rock. The small ones have the easiest questions.')
      : m === 'daily' ? `Safe at ${r.place}. ${coming ? `${coming === 1 ? 'One question' : coming + ' questions'} will come back tomorrow.` : 'The next train leaves tomorrow.'}`
      : m === 'check' ? (r.right === 25 ? 'Full marks.' : 'Look over the ones on the list, then try again.')
      : m === 'practice' ? (r.right >= 8 ? 'You know this. Now try it against the clock.' : rich(STATIONS[(r.misses[0] || r.q).station].tip))
      : r.opened.length ? `You opened ${r.opened.length === 1 ? STOPS[r.opened[0]].place : r.opened.length + ' stations'}.` : 'Two quick right answers in a row move you up a stage.';
    const facts = [['Right answers', `${r.right} of ${answered}`]];
    if (r.mine && r.right) facts.push(['Found shining', shining || 'None yet. Get three right in a row.']);
    if (avg && m !== 'daily' && !r.mine) facts.push(['Time for each right answer', `${avg.toFixed(1)} seconds`]);
    if (m === 'clear') facts.push(['Lamps still lit', `${r.lamps} of 3`]);
    if (m !== 'check' && !calm(m) && m !== 'clear' && !r.mine) facts.push(['Top speed', `${Math.round(r.top)} mph`]);
    if (m !== 'check' && m !== 'daily' && !r.course && !r.mine) facts.push(['Got as far as', STATIONS[Math.floor(r.ladder.rung / STAGES)].name]);
    if (m !== 'express') facts.push(['Miles earned', fmt(r.miles)]);
    const seen = new Set();
    const review = r.misses.filter((x) => !seen.has(x.key) && seen.add(x.key)).slice(0, 10);
    const weak = m !== 'check' && review.length ? STATIONS[review[0].station] : null;

    const steps = moments(r.opened);
    const results = r.showResults = () => { // shown again, with the coal added, after a coal run
    const newTrain = Scene.TRAINS.filter((t) => t.miles > before && t.miles <= save.miles).pop();
    const nextTrain = Scene.TRAINS.find((t) => t.miles > save.miles);
    const top = r.mine && r.found.length ? Gems.byId(r.found.reduce((a, b) => { const v = (g) => Gems.byId(g.id).size * 2 + g.bright; return v(b) > v(a) ? b : a; }).id) : null; // the rarest stone of the visit
    const rows = [...facts], ran = r.coal !== undefined, prize = ran ? 0 : CoalRun.earned(r.right);
    if (ran) rows.push([r.mine ? 'Caught in the cart' : 'Coal run', `${r.coal} extra ${r.coal === 1 ? 'mile' : 'miles'}`]);
    if (nextTrain) rows.push(['Next train', `${nextTrain.name}, ${fmt(nextTrain.miles - save.miles)} miles to go`]);
    scene.setPlace(y); scene.setPower(openOn(y) / 6);
    { const n = Math.floor(hereOf(y) / STAGES); scene.atPlatform(STOPS[n].place, isOpen(n)); }
    body.dataset.year = y;
    show('results', `<section class="results">
      <div><h2 tabindex="-1" id="resultTitle">${!ran ? title : r.mine ? `You caught ${r.coal} ${r.coal === 1 ? 'stone' : 'stones'}` : `You picked up ${r.coal} coal`}</h2><p class="lead">${!ran ? lead : r.mine ? r.coalBest ? 'Your best catch yet. They are all in your cabinet.' : `They are all in your cabinet. Your best catch is ${save.best.cart || 0}.` : r.coalBest ? 'Your best coal run yet.' : `Your best coal run is ${save.best.coal || 0}.`}</p>
        ${prize ? `<div class="treat"><div>${r.mine ? `<h3>The roof is coming loose!</h3><p>${prize} seconds. Catch the stones in the cart and dodge the rocks.</p>` : `<h3>You earned a coal run</h3><p>${prize} seconds. Jump the logs, pick up coal. Each piece is an extra mile.</p>`}</div><button type="button" class="go" data-act="coal">Play</button></div>` : ''}
        <dl class="facts">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
        <div class="row">${m === 'daily' ? '' : '<button type="button" class="go" data-again>Go again</button>'}
        ${r.mine ? '<button type="button" class="plain" data-act="gems">Your cabinet</button>' : weak && !calm(m) ? `<button type="button" class="plain" data-station="${weak.n}">Practise ${weak.name.toLowerCase()}</button>` : ''}
        <button type="button" class="${m === 'daily' ? 'go' : 'plain'}" data-act="home">${m === 'daily' ? 'Done for today' : r.mine ? 'Leave the mine' : 'Choose something else'}</button></div></div>
      <div class="review">
        ${r.mine && r.found.length ? `<h3>From the mine</h3><div class="bag">${r.found.map((g) => `<button type="button" data-found="${g.id}" aria-label="${Gems.byId(g.id).name}"><canvas ${g.bright ? 'class="shining"' : ''}></canvas></button>`).join('')}</div><div class="know" id="know" aria-live="polite"></div>` : ''}
        ${newTrain ? `<div class="unlock"><h3>New train: ${newTrain.name}</h3><p>${newTrain.about} It is waiting in the engine shed.</p><canvas id="prize"></canvas></div>` : ''}
        ${review.length ? `<h3>Look at these again</h3><ul>${review.map((x) => `<li>${rich(x.full)}</li>`).join('')}</ul>` : answered && r.right < answered ? '' : answered ? '<h3>No mistakes</h3><p>Every answer was right.</p>' : `<h3>No answers this time</h3><p>${m === 'clear' ? 'Tap an answer, or press 1 to 4.' : 'Type your answer, then press Go or the Enter key.'}</p>`}
      </div></section>`);
    if (newTrain) portrait($('prize'), newTrain);
    const stones = [...main.querySelectorAll('[data-found]')];
    const read = (i) => { // the stone comes up above, with all it has told so far
      const f = r.found[i], g = Gems.byId(f.id);
      scene.exhibit(g, f.bright); stones.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      $('know').innerHTML = `<b>${g.name}</b>${g.facts.slice(0, Gems.known(save.gems[g.id].n)).map((t) => `<p>${t}</p>`).join('')}${stones.length > 1 ? '<small>Tap another stone to read about it.</small>' : ''}`;
    };
    stones.forEach((b, i) => { drawGem(b.firstChild, Gems.byId(r.found[i].id), r.found[i].bright); b.addEventListener('click', () => read(i)); });
    if (top) { scene.setMode('gems'); read(Math.max(r.found.findIndex((g) => g.id === top.id && g.bright), r.found.findIndex((g) => g.id === top.id))); }
    $('live').textContent = `${$('resultTitle').textContent}. ${document.querySelector('.lead').textContent}${prize ? r.mine ? ' You can catch falling stones in the cart.' : ' You earned a coal run.' : ''}`;
    $('resultTitle').focus({ preventScroll: true });
    };
    if (steps.length) story(y, steps, results); else results();
  }

  /* ---------- For grown-ups ---------- */
  function report() {
    run = null;
    const y = save.year ?? 0, p = Memory.report(save.know, today(), y), WORDS = { new: 'Not met yet', started: 'Just started', tricky: 'Needs help', slow: 'Getting there', quick: 'Going well' };
    const mark = { new: '', tricky: '!', slow: '•', quick: '✓' }, nums = Array.from({ length: 11 }, (_, i) => i + 2);
    const date = (d, o) => new Date(d * 864e5).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
    const played = p.days.filter((d) => d.asked), asked = played.reduce((n, d) => n + d.asked, 0), most = Math.max(24, ...p.days.map((d) => d.asked));
    const title = !p.played ? 'Nothing to show yet' : p.table ? `Work on the ${p.table} times table` : p.skill ? `Work on: ${p.skill.name.toLowerCase()}` : p.home.length ? 'Nearly there' : 'Going well';
    const lead = !p.played ? 'Play for a day or two and this page fills up.' : p.table ? 'More mistakes come from it than from any other table.' : p.skill ? rich(p.skill.tip) : p.home.length ? 'All right lately. A few still need another go.' : 'No mistakes are waiting to come back.';
    body.dataset.year = y;
    show('results', `<section class="results grown"><div class="wide"><h2 tabindex="-1" id="resultTitle">${title}</h2><p class="lead">${lead}</p></div>
      ${p.played ? `<div>
        ${p.home.length ? `<h3>Ask these away from the screen</h3><ul class="asks">${p.home.map((h) => `<li>${h.text}<b>${fmt(h.answer)}</b></li>`).join('')}</ul>` : ''}
        <h3>Last two weeks</h3><p>${asked} ${asked === 1 ? 'question' : 'questions'} on ${played.length} ${played.length === 1 ? 'day' : 'days'}. ${p.tomorrow ? `${p.tomorrow} due to come back tomorrow.` : ''}</p>
        <ol class="days">${p.days.map((d) => `<li aria-label="${date(d.day, { weekday: 'long', day: 'numeric', month: 'long' })}: ${d.asked ? `${d.right} of ${d.asked} right` : 'did not play'}" title="${d.asked ? `${d.right} of ${d.asked} right` : 'Did not play'}"><i style="height:${Math.round((d.asked / most) * 100)}%"><u style="height:${d.asked ? Math.round((d.right / d.asked) * 100) : 0}%"></u></i><span>${date(d.day, { weekday: 'narrow' })}</span></li>`).join('')}</ol>
        <p class="fine">Tall bars mean more questions. The dark part is right first time.</p>
        <h3>Topics</h3><ul class="states">${p.topics.map((v) => `<li><span>${v.station.name}${v.station.year === y ? '' : ` <small>Year ${v.station.year + 1}</small>`}</span><b class="s-${v.state}">${WORDS[v.state]}</b></li>`).join('')}</ul></div>
      <div><h3>Times tables</h3><table class="grid"><thead><tr><td>×</td>${nums.map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${nums.map((a) => `<tr><th scope="row">${a}</th>${nums.map((b) => { const c = p.cell(a, b); return `<td class="s-${c}" title="${a} × ${b}: ${WORDS[c]}"><span aria-hidden="true">${mark[c]}</span><span class="sr">${WORDS[c]}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table>
        <ul class="key">${['quick', 'slow', 'tricky', 'new'].map((c) => `<li><i class="s-${c}">${mark[c]}</i>${{ quick: 'Quick and right on two different days', slow: 'Right, but not yet quick on two different days', tricky: 'Missed, and coming back', new: 'Not met yet' }[c]}</li>`).join('')}</ul>
        <p class="fine">A missed question comes back the next day, then after 2, 4, 8 and 16 days while it stays right. This page is kept in this browser only.</p></div>` : ''}
      <div class="row wide"><button type="button" class="go" data-act="home">Back to the game</button></div></section>`);
    scene.setPlace(y); scene.setSpeed(0);
    $('resultTitle').focus({ preventScroll: true });
  }

  /* ---------- Show me: a worked example, one step for each tap. Nothing here counts as an answer ---------- */
  function showMe(n) {
    const L = Explain.lesson(n), d = $('lesson'), r = live(); // r: a run that waits behind it
    if (!L || d.open || r && r.paused) return;
    if (r) r.paused = true;
    const end = L.steps.length - 1, wait = !r ? '' : r.daily ? " Today's train will wait for you." : r.mine ? ' Your stones stay in the cabinet.' : ' It starts a new set.';
    let at = 0, since = performance.now();
    d.innerHTML = `<h2 id="lessonTitle">Show me: ${STATIONS[n].name}</h2>
      <div class="worked"><div class="sum long">${rich(L.text, '<span class="slot"></span>')}</div><div class="see">${L.steps.map((x) => picture(x.see)).join('')}</div><ol>${L.steps.map((x) => `<li>${unbroken(x.say)}</li>`).join('')}</ol></div>
      <div class="row"><button type="button" class="go" data-step autofocus></button><button type="button" class="plain" data-other></button><p class="after"><b>Try it</b> is 10 questions with no clock.${wait}</p></div><p class="sr" role="status"></p>`;
    const go = d.querySelector('[data-step]'), other = d.querySelector('[data-other]');
    const paint = () => {
      d.querySelectorAll('li').forEach((li, i) => { li.className = i < at ? 'on' : i === at ? 'on now' : ''; });
      d.querySelectorAll('.see > *').forEach((v, i) => v.classList.toggle('on', i === at));
      d.querySelector('.after').classList.toggle('on', at === end);
      go.textContent = at < end ? 'Next step' : r ? 'Carry on' : 'Try it'; // the same spot never leaves a run by accident
      other.textContent = at === end && r ? 'Try it' : 'Close';
      if (at === end) d.querySelector('.slot').textContent = fmt(L.answer);
      d.querySelector('[role=status]').textContent = L.steps[at].say.replace(/[{}]/g, '');
    };
    const tryIt = () => { d.close(); start('practice', [n]); };
    go.addEventListener('click', () => {
      if (performance.now() - since < 300) return; // one tap, one step
      since = performance.now();
      if (at < end) { at++; paint(); } else if (r) d.close(); else tryIt();
    });
    other.addEventListener('click', () => { if (at === end && r) tryIt(); else d.close(); });
    paint(); d.showModal(); d.scrollTop = 0;
  }
  $('lesson').addEventListener('close', () => { const r = live(); if (r) { r.paused = false; main.focus({ preventScroll: true }); } });

  /* ---------- Shed, pause, sound ---------- */
  function openShed() {
    const d = $('shed');
    d.innerHTML = `<h2 id="shedTitle">Engine shed</h2><p>You have travelled ${fmt(save.miles)} miles. Go further to open up more trains.</p>
      <div class="trains">${Scene.TRAINS.map((t) => { const open = save.miles >= t.miles; return `<button type="button" data-train="${t.id}" aria-pressed="${t.id === save.train}" ${open ? '' : 'disabled'}><canvas></canvas><b>${open ? t.name : fmt(t.miles) + ' miles'}</b><span>${open ? t.about : fmt(t.miles - save.miles) + ' miles to go'}</span></button>`; }).join('')}</div>
      <div class="row"><button type="button" class="go" data-close>Done</button><button type="button" class="linkish" data-reset>Clear all progress</button></div>`;
    d.showModal(); d.scrollTop = 0;
    d.querySelectorAll('canvas').forEach((c, i) => portrait(c, Scene.TRAINS[i]));
  }
  $('shedButton').addEventListener('click', openShed);
  $('shed').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.train) {
      save.train = b.dataset.train; store(); scene.setTrain(save.train); sounds.horn();
      $('shed').querySelectorAll('[data-train]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    } else if ('close' in b.dataset) $('shed').close();
    else if ('reset' in b.dataset) {
      if (b.dataset.reset !== 'sure') { b.dataset.reset = 'sure'; b.textContent = 'Press again to clear miles, trains and best scores'; return; }
      save = { ...fresh(), sound: save.sound }; store(); scene.setTrain(save.train); $('shed').close(); home();
    }
  });

  function paintSound() { $('soundButton').textContent = save.sound ? 'Sound on' : 'Sound off'; $('soundButton').setAttribute('aria-pressed', save.sound); }
  $('soundButton').addEventListener('click', () => { save.sound = !save.sound; store(); paintSound(); note(523); });

  const live = () => bonus || (run && run.phase !== 'done' ? run : null); // whatever is being played right now
  function pause() {
    const r = live();
    if (!r || r.paused) return;
    r.paused = true; scene.setSpeed(0); main.style.visibility = 'hidden'; // no working it out while the clock is stopped
    $('paused').showModal();
  }
  $('pauseButton').addEventListener('click', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); Voice.stop(); scene.setTalking(false); } });
  $('resume').addEventListener('click', () => $('paused').close());
  $('leave').addEventListener('click', () => { if (bonus) { endBonus(); $('paused').close(); return; } run = null; $('paused').close(); home(); });
  $('paused').addEventListener('close', () => {
    main.style.visibility = '';
    const r = live();
    if (r) { r.paused = false; scene.setSpeed(r.mph); main.focus({ preventScroll: true }); }
  });

  /* ---------- Input ---------- */
  function tapped(b) {
    if (b.dataset.rock) choose(+b.dataset.rock);
    else if (b.dataset.key) press(b.dataset.key);
    else if (b.dataset.choice && run && run.q) submit((run.q.options || run.q.choices)[b.dataset.choice]);
  }
  main.addEventListener('pointerdown', (e) => { // faster than waiting for click
    const b = e.target.closest('[data-key], [data-choice], [data-rock]');
    if (!b || e.button) return;
    e.preventDefault(); tapped(b);
  });
  main.addEventListener('click', (e) => { // screen readers and switch devices send a click with no pointer
    const b = e.target.closest('[data-key], [data-choice], [data-rock]');
    if (b && e.detail === 0) tapped(b);
  });
  document.addEventListener('pointerdown', (e) => { // in the coal run the whole screen is the jump button
    if (!bonus || bonus.paused || e.button || e.target.closest('#pauseButton')) return;
    e.preventDefault(); if (bonus.mode === 'coal') return bonus.game.jump();
    const b = e.target.closest('[data-steer]'); if (b) { bonus.game.push = +b.dataset.steer; bonus.game.want = null; } else bonus.game.want = scene.aimX(e.clientX);
  });
  document.addEventListener('pointermove', (e) => { if (bonus && bonus.mode === 'cart' && !bonus.paused && !bonus.game.push) bonus.game.want = scene.aimX(e.clientX); });
  for (const up of ['pointerup', 'pointercancel']) document.addEventListener(up, () => { if (bonus && bonus.mode === 'cart') bonus.game.push = 0; });
  const STEER = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1 };
  document.addEventListener('keyup', (e) => { if (bonus && bonus.mode === 'cart' && STEER[e.key] === bonus.game.push) bonus.game.push = 0; });
  main.addEventListener('click', (e) => { if (bonus && e.detail === 0 && e.target.closest('[data-jump]')) bonus.game.jump(); const s = e.target.closest('[data-steer]'); if (bonus && s && e.detail === 0) bonus.game.want = bonus.game.x + 3 * s.dataset.steer; });
  document.addEventListener('keydown', (e) => {
    if (bonus) {
      if (bonus.paused || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { e.preventDefault(); return pause(); }
      if (bonus.mode === 'cart') { if (STEER[e.key]) { e.preventDefault(); bonus.game.push = STEER[e.key]; bonus.game.want = null; } return; }
      if (![' ', 'Enter', 'ArrowUp'].includes(e.key) || document.activeElement.id === 'pauseButton') return;
      e.preventDefault(); if (!e.repeat) bonus.game.jump();
      return;
    }
    if (!run || run.paused || run.phase === 'done' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') { e.preventDefault(); return pause(); }
    const onButton = document.activeElement.closest && document.activeElement.closest('button');
    if (onButton && (e.key === 'Enter' || e.key === ' ') && onButton.id === 'pauseButton') return;
    if (run.phase === 'pick') { if (/^[123]$/.test(e.key) && !e.repeat) { e.preventDefault(); choose(e.key - 1); } return; }
    if (run.q && run.q.options) {
      const c = run.q.options, i = /^[1-9]$/.test(e.key) ? e.key - 1 : -1;
      if (run.phase === 'ask' && c[i] !== undefined) { e.preventDefault(); submit(c[i]); }
      return;
    }
    if (run.q && run.q.choices && run.phase === 'ask') {
      const c = run.q.choices, i = c.includes(e.key) ? c.indexOf(e.key) : c.findIndex((x) => /^[YN]/.test(x) && x[0].toLowerCase() === e.key.toLowerCase());
      if (i >= 0) { e.preventDefault(); submit(c[i]); }
      return;
    }
    const k = run.q && run.q.time && /^[:;.,]$/.test(e.key) ? ':' : e.key === ',' ? '.' : e.key;
    if (!/^(\d|Enter|Backspace|-|\.|:)$/.test(k)) return;
    if (onButton && k === 'Enter' && onButton.dataset.key !== 'Enter') return; // let a focused key be pressed
    e.preventDefault();
    if (e.repeat && k !== 'Backspace') return;
    press(k);
    const b = main.querySelector(`[data-key="${k === '-' ? '−' : k}"]`);
    if (b) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 90); }
  });

  /* ---------- Go ---------- */
  let last = performance.now();
  requestAnimationFrame(function loop(now) {
    const dt = Math.min(0.25, Math.max(0, (now - last) / 1000)); last = now;
    tick(dt);
    if (body.dataset.view === 'landing' && (tour += dt) > 11) { tour = 0; scene.passStation(STOPS[Math.floor(Math.random() * 6)].place, true); }
    scene.frame(Math.min(dt, 0.05)); scene.pacing(dt * 1000);
    requestAnimationFrame(loop);
  });
  scene.setTrain(save.train);
  paintSound();
  $('aboutButton').addEventListener('click', landing);
  landing();
  if (/[?&]debug\b/.test(location.search)) { window.__run = () => run; window.__coal = () => bonus && bonus.game; window.__scene = scene; }
})();
