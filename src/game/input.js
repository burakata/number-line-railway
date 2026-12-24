/* Every tap and key: buttons on the pages, answers, the short games. */
(function (Game) {
  'use strict';

  const {
    main, body, state, scene, $, store, landing, story, telling, home, chooser, start, choose, press, submit,
    startBonus, gems, exhibit, anotherFact, report, showMe, play, drivers, pause, yard,
  } = Game;

  main.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.year !== undefined && ['home', 'landing'].includes(body.dataset.view)) {
      const go = () => {
        const y = state.save.year = +b.dataset.year;
        store();
        if (!state.save.met) { state.save.met = true; store(); story(y, Story.intro.map((beat) => ({ beat })), home); return; }
        home('.year');
      };
      if (body.dataset.view === 'landing') play(go); else go(); // a year on the front page is for the player who is chosen next
    }
    else if (b.dataset.lesson) showMe(+b.dataset.lesson, b.closest('.note') && state.run.q);
    else if (b.dataset.act === 'coal') startBonus();
    else if (b.dataset.act === 'gems') gems();
    else if (b.dataset.act === 'yard') yard();
    else if (b.dataset.gem) exhibit(b.dataset.gem);
    else if (b.dataset.act === 'fact') anotherFact();
    else if (b.dataset.act === 'play') play();
    else if (b.dataset.act === 'drivers') drivers();
    else if (b.dataset.act === 'report') report();
    else if (b.dataset.act === 'front') landing();
    else if (b.dataset.act === 'mix') chooser('mix', 'mine');
    else if (b.dataset.again !== undefined) start(state.run.mode, state.run.topics);
    else if (b.dataset.mode === 'mine' && body.dataset.view === 'home') gems();
    else if (b.dataset.mode) start(b.dataset.mode);
    else if (b.dataset.station) start('practice', [+b.dataset.station]);
    else if (b.dataset.act === 'next') telling().next();
    else if (b.dataset.act === 'skip') telling().end();
    else if (b.dataset.act === 'hear') telling().hear();
    else if (b.dataset.act === 'home') home({ gems: '[data-mode=mine]', yard: '[data-act=yard]' }[body.dataset.view]);
  });

  function tapped(b) {
    if (b.dataset.rock) choose(+b.dataset.rock);
    else if (b.dataset.key) press(b.dataset.key);
    else if (b.dataset.choice && state.run && state.run.q) submit((state.run.q.options || state.run.q.choices)[b.dataset.choice]);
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
    if (!state.bonus || state.bonus.paused || e.button || e.target.closest('#pauseButton')) return;
    e.preventDefault(); if (state.bonus.mode === 'coal') return state.bonus.game.jump();
    const b = e.target.closest('[data-steer]'); if (b) { state.bonus.game.push = +b.dataset.steer; state.bonus.game.want = null; } else state.bonus.game.want = scene.aimX(e.clientX);
  });
  document.addEventListener('pointermove', (e) => { if (state.bonus && state.bonus.mode === 'cart' && !state.bonus.paused && !state.bonus.game.push) state.bonus.game.want = scene.aimX(e.clientX); });
  for (const up of ['pointerup', 'pointercancel']) document.addEventListener(up, () => { if (state.bonus && state.bonus.mode === 'cart') state.bonus.game.push = 0; });
  const STEER = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1 };
  document.addEventListener('keyup', (e) => { if (state.bonus && state.bonus.mode === 'cart' && STEER[e.key] === state.bonus.game.push) state.bonus.game.push = 0; });
  main.addEventListener('click', (e) => { if (state.bonus && e.detail === 0 && e.target.closest('[data-jump]')) state.bonus.game.jump(); const s = e.target.closest('[data-steer]'); if (state.bonus && s && e.detail === 0) state.bonus.game.want = state.bonus.game.x + 3 * s.dataset.steer; });
  document.addEventListener('keydown', (e) => {
    if (state.bonus) {
      if (state.bonus.paused || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { e.preventDefault(); return pause(); }
      if (state.bonus.mode === 'cart') { if (STEER[e.key]) { e.preventDefault(); state.bonus.game.push = STEER[e.key]; state.bonus.game.want = null; } return; }
      if (![' ', 'Enter', 'ArrowUp'].includes(e.key) || document.activeElement.id === 'pauseButton') return;
      e.preventDefault(); if (!e.repeat) state.bonus.game.jump();
      return;
    }
    if (e.key === 'Escape' && body.dataset.view === 'gems' && !$('shed').open) return home('[data-mode=mine]');
    if (!state.run || state.run.paused || state.run.phase === 'done' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape') { e.preventDefault(); return pause(); }
    const onButton = document.activeElement.closest && document.activeElement.closest('button');
    if (onButton && (e.key === 'Enter' || e.key === ' ') && onButton.id === 'pauseButton') return;
    if (state.run.phase === 'pick') { if (/^[123]$/.test(e.key) && !e.repeat) { e.preventDefault(); choose(e.key - 1); } return; }
    if (state.run.q && state.run.q.options) {
      const c = state.run.q.options, i = /^[1-9]$/.test(e.key) ? e.key - 1 : -1;
      if (state.run.phase === 'ask' && c[i] !== undefined) { e.preventDefault(); submit(c[i]); }
      return;
    }
    if (state.run.q && state.run.q.choices && state.run.phase === 'ask') {
      const c = state.run.q.choices, i = c.includes(e.key) ? c.indexOf(e.key) : c.findIndex((x) => /^[YN]/.test(x) && x[0].toLowerCase() === e.key.toLowerCase());
      if (i >= 0) { e.preventDefault(); submit(c[i]); }
      return;
    }
    const k = state.run.q && state.run.q.time && /^[:;.,]$/.test(e.key) ? ':' : e.key === ',' ? '.' : e.key;
    if (!/^(\d|Enter|Backspace|-|\.|:)$/.test(k)) return;
    if (onButton && k === 'Enter' && onButton.dataset.key !== 'Enter') return; // let a focused key be pressed
    e.preventDefault();
    if (e.repeat && k !== 'Backspace') return;
    press(k);
    const b = main.querySelector(`[data-key="${k === '-' ? '−' : k}"]`);
    if (b) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 90); }
  });
})(window.Game);
