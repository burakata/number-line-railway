/* What stands on the screen while playing: the question, the keys, the topic, the numbers at the top and the card about a stone. */
(function (Game) {
  'use strict';

  const { STATIONS, STAGES } = Questions;
  const { $, state, body, drawGem, set, scene, rich, picture, DIGS, RACE_TO, calm } = Game;

  const LAMP = '<svg viewBox="0 0 28 40" aria-hidden="true"><path d="M9 7a5 5 0 0 1 10 0" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6 9h16l2 6H4zM5 33h18v5H5z" fill="currentColor"/><rect class="glow" x="6" y="15" width="16" height="18" rx="3"/></svg>';

  function where() {
    const el = $('where');
    if (state.run.mode === 'check') { el.innerHTML = `<b>Year ${state.run.year + 1}</b> Tables check`; return; }
    if (state.run.mine) { el.innerHTML = state.run.q ? `<b>${state.run.mine.slots[state.run.slot].cracked ? 'Cracked' : Gems.SIZES[state.run.slot]} rock</b> ${STATIONS[state.run.q.station].name}` : ''; if (state.run.q) body.dataset.year = STATIONS[state.run.q.station].year; return; }
    if (state.run.daily && state.run.q) {
      const s = STATIONS[state.run.q.station]; body.dataset.year = s.year;
      el.innerHTML = `<b>${{ back: 'Back again', again: 'Another go', related: 'Turn it round', new: 'Next on the line', mix: 'A mix' }[state.run.q.kind]}</b> ${state.run.q.kind === 'related' ? 'The same numbers, another question' : s.name}`;
      return;
    }
    const n = state.run.course ? (state.run.q ? state.run.q.station : state.run.topics[0]) : Math.floor(state.run.ladder.rung / STAGES), s = STATIONS[n];
    body.dataset.year = s.year;
    const stage = state.run.course ? state.run.course.stage(n) : state.run.ladder.rung % STAGES;
    el.innerHTML = `<b>Year ${s.year + 1}</b> ${s.name}` + (state.run.mode === 'practice' ? '' : `<ol role="img" aria-label="Stage ${stage + 1} of 3">${[0, 1, 2].map((i) => `<li class="${i <= stage ? 'on' : ''}"></li>`).join('')}</ol>`);
  }

  function pad() {
    const el = $('pad'), c = state.run.q ? state.run.q.options || state.run.q.choices : state.run.mode === 'clear' ? ['', '', '', ''] : null;
    if (c) { el.innerHTML = `<div class="pad choices" data-n="${c.length}">${c.map((x, i) => `<button type="button" data-choice="${i}">${state.run.mode === 'clear' ? `<kbd aria-hidden="true">${i + 1}</kbd>` : ''}${rich(x)}</button>`).join('')}</div>`; return; }
    // The digits, 0 and Go never move. The fourth column holds Delete and, for topics that need one, a minus, a point or a colon.
    // It goes by topic and not by question: a minus that came and went would give the answer away.
    const extra = keysNow();
    if (el.querySelector('.rub') && el.dataset.extra === extra) return;
    el.dataset.extra = extra;
    el.innerHTML = `<div class="pad">${['7', '8', '9'].map(key).join('')}<button type="button" class="rub" data-key="Backspace" style="grid-area:1/4/${extra ? 3 : 4}/5">Delete</button>${extra ? key(extra, 'style="grid-area:3/4/4/5"') : ''}${['4', '5', '6', '1', '2', '3', '0'].map((k) => key(k)).join('')}<button type="button" class="enter" data-key="Enter" style="grid-column:span 3">Go</button></div>`;
    function key(k, more) { const say = { '−': 'minus', '.': 'decimal point', ':': 'colon' }[k]; return `<button type="button" data-key="${k}"${say ? ` aria-label="${say}"` : ''} ${typeof more === 'string' ? more : ''}>${k}</button>`; }
  }
  const keysNow = () => (state.run.q && STATIONS[state.run.q.station] && STATIONS[state.run.q.station].keys) || '';

  // What the last stone has to tell, shown over the cave until the next rock is chosen. It never has to be closed.
  function showCard({ id, bright }) {
    const g = Gems.byId(id), n = state.save.gems[id].n, known = Gems.known(n), fact = g.facts[known > Gems.known(n - 1) ? known - 1 : n % known], el = $('card');
    el.hidden = false; el.style.setProperty('--gem', g.colour);
    el.querySelector('b').textContent = g.name; el.querySelector('span').textContent = fact;
    drawGem(el.querySelector('canvas'), g, bright);
    return `${g.name}. ${fact} `;
  }

  // One rock to choose from: its stone and how hard its question is. The question itself is not told yet.
  const PICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20L15 8"/><path d="M7 4c6 0 11 4 13 11"/></svg>';
  function rock({ gem, cracked }, i) {
    const tag = cracked ? 'Cracked rock' : state.save.gems[gem.id] ? '' : 'New stone';
    const says = cracked ? 'One you missed before. Put it right and the stone will shine.' : ['Easier question', 'Harder question', 'Hardest question'][i];
    return `<button type="button" data-rock="${i}"${cracked ? ' class="cracked"' : ''} style="--gem:${gem.colour}" aria-label="${Gems.SIZES[i]} rock: ${gem.name}. ${tag && `${tag}. `}${says}"><kbd>${i + 1}</kbd>${tag && `<span class="tag">${tag}</span>`}<canvas></canvas><b>${gem.name}</b><span class="hard">${cracked ? '' : `<span class="picks" data-n="${i + 1}">${PICK.repeat(3)}</span>`}${says}</span></button>`;
  }

  const spoken = (text) => text.replace('□p', '□ p').replace('□', 'what').replace(/[{}]/g, '').replace(/− ?/g, 'minus ');

  function ask(look = '', noteHtml = '', visual = state.run.q.visual) {
    const q = state.run.q, el = $('ask');
    const shown = q.choices || q.options ? (state.run.typed || '') : state.run.typed.replace('-', '−');
    const plain = q.text.replace(/[{}]/g, '');
    el.className = 'ask ' + look;
    el.innerHTML = (visual ? picture(visual) : '') +
      `<div class="sum ${plain.length > 15 || q.visual ? 'long' : plain.length > 12 ? 'mid' : ''}">${rich(q.text, `<span class="slot">${rich(shown)}</span>`)}</div><div class="note ${look.startsWith('is-wrong') ? 'bad' : ''}">${noteHtml}</div>`;
  }

  function updateHud() {
    const m = state.run.mode;
    const mainText = m === 'clear' ? state.run.right : m === 'mine' ? DIGS - state.run.asked + (state.run.phase === 'ask' ? 1 : 0) : m === 'race' ? Math.max(0, RACE_TO - state.run.right) : calm(m) ? (m === 'daily' ? Memory.LENGTH : 10) - Math.max(0, state.run.asked - (state.run.phase === 'ask' ? 1 : 0)) : Math.max(0, Math.ceil(state.run.left));
    set('hudMain', mainText); set('hudScore', m === 'check' ? Math.max(1, state.run.asked) : state.run.right); if (state.run.mine) set('hudScoreLabel', state.run.right === 1 ? 'stone' : 'stones'); set('hudSpeed', Math.round(scene.speed));
    $('hudMain').parentElement.classList.toggle('low', (m === 'express' || m === 'last' || m === 'dig') && state.run.left <= 5 && state.run.phase !== 'signal');
    const g = $('gauge'), full = m === 'clear' ? (state.run.q ? 1 - state.run.since / state.run.limit : 1) : m === 'daily' ? Math.max(0, state.run.asked - (state.run.phase === 'ask' ? 1 : 0)) / Memory.LENGTH : state.run.left / { express: 60, last: 30, check: 6, dig: 90 }[m];
    if (g) { g.style.transform = `scaleX(${Math.max(0, Math.min(1, full))})`; g.classList.toggle('low', m === 'clear' && full < 0.3); }
    if (m === 'clear') { [...$('lamps').children].forEach((l, i) => l.classList.toggle('out', i >= state.run.lamps)); $('lamps').setAttribute('aria-label', `${state.run.lamps} of 3 lamps lit`); }
    if (state.run.rivals) { $('me').style.left = (100 * state.run.right) / RACE_TO + '%'; state.run.rivals.forEach((v, i) => { $('rival' + i).style.left = Math.min(100, (100 * v.at) / RACE_TO) + '%'; }); }
  }

  Object.assign(Game, { LAMP, where, pad, keysNow, showCard, rock, spoken, ask, updateHud });
})(window.Game);
