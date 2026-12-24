/* The choosing page: the map of one line, and under it whatever a child can do next.
   look() gives it the child's real progress each time it draws. Buttons that start something carry data-mode,
   data-station, data-lesson, data-year or data-act, which src/game/input.js listens for. The rest only move about this page. */
(function (root) {
  'use strict';

  // One sign and one example question for each station, in the order of questions.js
  const SIGNS = ['•••', '10', '+', '−', '0–20', '±', '20', '×', '+', '−', '5p', '½', '×', '÷', '100', '123', '3:00', '¼', '×', '×', '÷', '≈', '−1', '0.1', '×10', 'x²', '7', '×', '%', '0.5', '( )', '−n', '%', '½=', 'n', '2:3'];
  const ASK = [
    { type: 'dots', n: 9 }, '7 + □ = 10', '5 + 3 = □', '8 − 4 = □', { type: 'line', min: 0, max: 20, step: 1, label: 10, at: 14 }, '9 + 4 = □',
    '11 + □ = 20', '8 × 2 = □', '34 + 30 = □', '68 − 30 = □', { type: 'coins', coins: [20, 5, 2] }, '{1/4} of 40 = □',
    '4 × 8 = □', '32 ÷ 8 = □', '80 + □ = 100', '544 + 20 = □', { type: 'clock', h: 4, m: 10 }, '{1/5} of 45 = □',
    '8 × 9 = □', '7 × 12 = □', '72 ÷ 8 = □', '901 to the nearest 10 is □', '1 − 8 = □', '{6/10} = □ as a decimal',
    '2.8 × 10 = □', '4² = □', 'Is 26 a prime number?', '31 × 4 = □', '50% of 194 = □', '1.2 + 1.3 = □',
    '5 + 9 × 9 = □', '4 − 9 = □', '25% of 92 = □', '{4/5} = □ as a decimal', '3n = 18,  n = □', '5 : 10 = 45 : □',
  ];
  const SLIPS = ['5 + 3 = □', '8 × 2 = □', '4 × 8 = □', '8 × 9 = □', '4² = □', '3n = 18']; // on the Practice poster

  // Each line has its own bends (how far down each station stands) and its own small landmarks, which stand on the track at 0,0
  const DIPS = [[0, 0, 26, 26, 0, 0], [26, 26, 0, 0, 0, 26], [26, 26, 0, 0, 26, 26], [0, 0, 0, 26, 26, 0], [26, 0, 0, 26, 0, 0], [0, 26, 26, 0, 0, 26]];
  const pine = (x, h) => `<path d="M${x} ${-h}l${h * .3} ${h * .42}h-${h * .13}l${h * .22} ${h * .4}h-${h * .28}V0h-${h * .22}v-${h * .18}h-${h * .28}l${h * .22}-${h * .4}h-${h * .13}z"/>`;
  const house = (x, w, h) => `<path d="M${x} 0v${-h}l${w / 2}-${w * .42} ${w / 2} ${w * .42}V0z"/>`;
  const SIGHTS = [
    '<circle cx="-14" cy="-20" r="13"/><path d="M-16-10h4V0h-4z"/><circle cx="12" cy="-15" r="9"/><path d="M10-8h4V0h-4z"/>',
    '<path d="M-24-8q6-7 12 0t12 0 12 0 12 0V0h-48z"/><path d="M-4-14v-22l16 22z"/><path d="M-6-14v-16l-11 16z"/>',
    pine(-20, 32) + pine(2, 42) + pine(23, 27),
    house(-30, 18, 14) + house(-9, 22, 22) + house(15, 16, 12),
    '<path d="M-34 0l20-34 11 17 9-12 26 29z"/>',
    '<path d="M-26 0v-24h14V0zM-9 0v-40h16V0zM10 0v-30h15V0z"/>',
  ];
  const FLAG = '<svg viewBox="0 0 15 17" aria-hidden="true"><path d="M2 1v15" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M3 1.5h11l-3 4 3 4H3z" fill="currentColor"/></svg>';
  const BACK = '<button type="button" class="back" data-back><svg viewBox="0 0 12 16" aria-hidden="true"><path d="M9 2L3 8l6 6"/></svg>Back</button>';
  const SLOT = '<span class="slot" role="img" aria-label="what"></span>';

  // What the ticked stations are for
  const MIXES = {
    practice: { title: 'Practice', about: '10 questions, no clock. You get a tip when you slip.' },
    games: { title: 'Choose stations', about: 'Your fast games will use only these.' },
    mine: { title: 'Choose stations', about: 'The rocks in the mine will use only these.' },
  };

  const YARD = [1, 2, 3]; // the Goods Yard is for Years 2 to 4, where sums are written in columns

  // yard: the picture on the Goods Yard's poster
  function create({ look, games, today, choose, toMine, rich, picture, yard, say }) {
    let page = null, map, desk, L, view = 'choices', then = 'practice', at = null; // at: the station that is open below the map
    const find = (s) => page.querySelector(s), stop = (n) => L.stops.find((s) => s.n === n);
    const names = () => L.picks.map((n) => stop(n).name);

    function open(el, start = 'choices', what = 'practice') {
      page = el; then = what;
      page.innerHTML = '<section class="map sign" aria-labelledby="lineName"></section><section class="desk" id="desk" aria-label="What to do"></section><p class="foot"><button type="button" class="front" data-act="front">Front page</button><button type="button" data-act="report">Grown-ups</button></p>';
      [map, desk] = page.children;
      page.addEventListener('click', tapped);
      go(start, start === 'choices');
    }
    function go(to, quiet) {
      view = document.body.dataset.desk = to; L = look();
      paintMap(); desk.innerHTML = VIEWS[to](); drawTrack();
      if (quiet) return;
      const h = desk.querySelector('h2'), low = desk.getBoundingClientRect().bottom;
      if (h) h.focus({ preventScroll: true });
      if (low > innerHeight + 8) desk.scrollIntoView({ block: 'end' });
    }
    function back() { // one step, to the button that led here
      if (view === 'mix' && then === 'mine') return toMine(true);
      const was = view;
      go(was === 'mix' && then === 'games' ? 'games' : 'choices', true);
      find(was === 'station' ? `[data-stop="${at}"]` : was === 'mix' ? `[data-mix="${then}"]` : `[data-open="${was}"]`).focus({ preventScroll: true });
    }

    /* ---------- The map ---------- */
    function paintMap() {
      const ticking = view === 'mix', lit = L.stops.filter((s) => s.lit).length;
      map.className = `map sign${ticking ? ' ticking' : ''}`;
      map.innerHTML = `<div class="head"><div class="names"><h1 id="lineName">${L.name}</h1><p>${ticking ? 'Tap stations to mix them.' : `${!lit ? 'No lights yet. Tap a station' : `${lit === 6 ? 'All 6' : `${lit} of 6`} stations lit. Tap one`}<span class="extra"> to practise it</span>.`}</p></div>
          <button type="button" class="year" data-open="years" aria-label="Year ${L.year + 1}. Change year">Year ${L.year + 1}<svg viewBox="0 0 14 10" aria-hidden="true"><path d="M2 2l5 5 5-5"/></svg></button></div>
        <div class="way"><svg class="track" aria-hidden="true"></svg><ol class="stops">${L.stops.map((s, i) => `<li style="--dip:${DIPS[L.year][i]}"><button type="button" class="stop ${s.lit ? 'lit' : ''}" data-stop="${s.n}" ${ticking ? `aria-pressed="${L.picks.includes(s.n)}"` : `aria-expanded="${view === 'station' && at === s.n}" aria-controls="desk"`}>
            <span class="disc" aria-hidden="true">${SIGNS[s.n]}</span><span class="label"><b>${s.name}</b><small>${s.place}</small><span class="sr">, ${s.lit ? 'lit' : 'dark'}${i === L.at ? ', your train is here' : ''}. </span>${s.help ? `<span class="flag">${FLAG}Needs practice</span>` : ''}</span><i class="tick"></i></button>${i === L.at ? `<img class="engine" src="${L.engine}" alt="">` : ''}</li>`).join('')}</ol></div>`;
      resized.disconnect(); resized.observe(map);
    }
    const resized = new ResizeObserver(() => { if (page.isConnected) drawTrack(); }); // also when the fonts arrive

    // The line runs through the middle of every sign, wherever the layout has put them.
    function drawTrack() {
      const box = map.querySelector('.stops').getBoundingClientRect();
      if (!box.width) return; // a phone puts the map away for the fast games
      const P = [...map.querySelectorAll('.disc')].map((d) => { const r = d.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
      const down = Math.abs(P[1][0] - P[0][0]) < 40, Q = P.map((p) => (down ? [p[1], p[0]] : p)); // on phones the line runs down the page
      const xy = (a, b) => (down ? [b, a] : [a, b]).map((v) => v.toFixed(1)).join(' ');
      const between = (a, b) => { // straight, a 45 degree bend, straight
        const d = b[1] - a[1], m = (a[0] + b[0]) / 2, h = Math.abs(d) / 2, r = 7, s = Math.sign(d);
        if (h < 1) return `L${xy(...b)}`;
        return `L${xy(m - h - r, a[1])}Q${xy(m - h, a[1])} ${xy(m - h + r * .7, a[1] + s * r * .7)}L${xy(m + h - r * .7, b[1] - s * r * .7)}Q${xy(m + h, b[1])} ${xy(m + h + r, b[1])}L${xy(...b)}`;
      };
      const run = (list) => list.slice(1).reduce((d, p, i) => d + between(list[i], p), `M${xy(...list[0])}`);
      const all = L.stops.every((s) => s.lit), upto = all ? 5 : L.at, ends = [[down ? Q[0][0] : -20, Q[0][1]], [down ? Q[5][0] : box.width + 20, Q[5][1]]];
      const laid = run([ends[0], ...Q.slice(0, upto + 1), ...(all ? [ends[1]] : [])]), ahead = all ? '' : run([...Q.slice(upto), ends[1]]);
      const sights = down ? '' : [0, 1, 2, 3, 4].map((i) => { // on the flat, and not where the engine stands
        const [a, b] = [Q[i], Q[i + 1]];
        return Math.abs(a[1] - b[1]) > 1 || i + 1 === L.at || i === 0 && L.at === 0 ? '' : `<g transform="translate(${(a[0] + b[0]) / 2} ${a[1] - 5})">${SIGHTS[L.year]}</g>`;
      }).join('');
      map.querySelector('.track').innerHTML = `<g class="sights">${sights}</g><path class="bed" d="${ahead}"/><path class="ahead" d="${ahead}"/><path class="laid" d="${laid}"/>`;
      const sign = map.querySelector('.stop[aria-expanded="true"] .disc');
      if (sign) desk.style.setProperty('--at', `${sign.getBoundingClientRect().left + sign.offsetWidth / 2 - desk.getBoundingClientRect().left}px`);
    }

    /* ---------- Under the map ---------- */
    const VIEWS = {
      choices: () => `<div class="menu${YARD.includes(L.year) ? ' four' : ''}">${today()}<div class="posters">
        <button type="button" class="poster rubies" data-mode="mine"><span class="art"></span><strong>Gem mine</strong><span class="sub">${L.gems}</span></button>
        <button type="button" class="poster calm" data-mix="practice"><span class="art" aria-hidden="true"><span class="slip">${rich(SLIPS[L.year], SLOT)}</span></span><strong>Practice</strong><span class="sub">No clock</span></button>${YARD.includes(L.year) ? `
        <button type="button" class="poster goods-yard" data-act="yard"><span class="art">${yard}</span><strong>Goods Yard</strong><span class="sub">Big sums</span></button>` : ''}
        <button type="button" class="poster fast" data-open="games"><span class="art"><span class="watch">${games[1].icon}</span></span><strong>Fast games</strong><span class="sub">With a clock</span></button></div></div>`,

      station() {
        const s = stop(at), here = L.stops[L.at] === s, best = s.best ? `Best so far: ${s.best} out of 10. ` : '', ask = ASK[at];
        const state = s.help ? `<span class="flag">${FLAG}Needs practice</span><br>${best}${s.lit ? 'Have another go.' : 'Get 8 to light it.'}`
          : s.lit ? `${s.who} says: “${s.words}”`
          : `${here ? `Your train is here.${best ? '' : ` ${s.who} is waiting for the lights.`}` : 'Still dark. You can try it now.'} ${best ? `${best}Get 8 to light it.` : 'Get 8 out of 10 right to light it.'}`;
        return `<div class="station sign"><div class="about"><h2 tabindex="-1">${s.name}</h2><p class="place">${s.place}</p><p class="state">${state}</p></div>
          <div class="like"><p>Questions like this</p>${ask.type ? picture(ask) : `<div class="q ${ask.length > 17 ? 'long' : ''}">${rich(ask, SLOT)}</div>`}</div>
          <div class="act">${BACK}<button type="button" class="go" data-station="${at}">Practise<span>10 questions, no clock</span></button>${s.lesson ? `<button type="button" class="plain" data-lesson="${at}">Show me<span>A short example</span></button>` : ''}</div></div>`;
      },

      games: () => `<div class="board"><div class="bar"><h2 tabindex="-1">Fast games</h2><p><span>${!L.picks.length ? 'Questions from the whole line.' : `Questions from ${L.picks.length < 3 ? names().join(' and ') : `your ${L.picks.length} stations`}.`}</span> <button type="button" class="from" data-mix="games">Choose stations</button></p>${BACK}</div>
        <ul class="games">${games.map((g) => `<li><button type="button" data-mode="${g.id}">${g.icon}<strong>${g.name}</strong><span class="what">${g.for ? g.for(L.year) : g.about}</span><span class="best">${g.best(L.year) || ''}</span></button></li>`).join('')}</ul></div>`,

      mix() {
        const n = L.picks.length, calm = then === 'practice', { title, about } = MIXES[then];
        return `<div class="mix sign"><div><h2 tabindex="-1">${title}</h2><p>${about}</p><p class="chosen">${!n ? `Tick stations on the map, or ${calm ? 'take all 6' : 'use the whole line'}.` : n < 4 ? names().join(', ') : `${n} stations ticked`}</p></div>
          <div class="act">${BACK}<button type="button" class="go" ${calm ? 'data-mode="practice"' : 'data-use'}>${calm ? 'Practise' : 'Use'} ${!n && !calm ? 'the whole line' : !n || n === 6 ? 'all 6' : n === 1 ? 'this one' : `these ${n}`}</button><button type="button" class="untick" data-none ${n ? '' : 'hidden'}>Untick all</button></div></div>`;
      },

      years: () => `<div class="yearlist sign"><div class="bar"><h2 tabindex="-1">Which year<span class="extra"> are you in</span>?</h2>${BACK}</div><ul>${L.lines.map((name, i) => `<li><button type="button" data-year="${i}" ${i === L.year ? 'aria-current="true"' : ''}><b>Year ${i + 1}</b><span>${name}</span></button></li>`).join('')}</ul></div>`,
    };

    function tick(list, button) {
      choose(list); go('mix', true); say(desk.querySelector('.chosen').textContent);
      find(button).focus({ preventScroll: true });
    }
    function tapped(e) {
      const b = e.target.closest('button'), d = b ? b.dataset : {}, n = +d.stop;
      if (d.stop && view === 'mix') tick(L.picks.includes(n) ? L.picks.filter((x) => x !== n) : [...L.picks, n].sort((a, c) => a - c), `[data-stop="${n}"]`);
      else if (d.stop) { if (view === 'station' && at === n) back(); else { at = n; go('station'); } }
      else if ('none' in d) tick([], '.mix .go');
      else if ('use' in d) { if (then === 'mine') toMine(); else go('games'); }
      else if (d.mix) { then = d.mix; go('mix'); }
      else if (d.open) { if (view === d.open) back(); else go(d.open); }
      else if ('back' in d) back();
    }
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || view === 'choices' || !page || !page.isConnected || document.querySelector('dialog[open]')) return;
      e.stopImmediatePropagation(); back(); // one step only: input.js listens for Escape in the mine
    });

    // again: draw the same view once more, after something outside it has changed
    return { open, again: () => { if (page && page.isConnected) go(view, true); } };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { SIGNS, ASK, SLIPS };
  else root.LineMap = { create };
})(typeof window !== 'undefined' ? window : globalThis);
