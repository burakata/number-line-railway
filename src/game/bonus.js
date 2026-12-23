/* A short game without maths, earned with 5 right answers: the coal run, or the cart in the mine. */
(function (Game) {
  'use strict';

  const { fmt } = Questions;
  const { state, show, scene, $, main, set, store, sounds } = Game;

  function startBonus() {
    if (!state.run || state.run.phase !== 'done' || state.run.coal !== undefined || !state.run.showResults) return;
    Voice.stop(); sounds.horn();
    const cart = !!state.run.mine, secs = CoalRun.earned(state.run.right);
    const game = cart ? Gems.createCart(secs, state.run.found.map((g) => g.id)) : CoalRun.create(secs);
    state.bonus = { mode: cart ? 'cart' : 'coal', game, paused: false, mph: 0, over: 0, streak: 0, done: state.run.showResults };
    show('play', cart ? '<section class="play"><button type="button" class="go steer" data-steer="-1" aria-label="Left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4L6 12l10 8z"/></svg></button><p>Move your finger or the mouse, or use the arrow keys</p><button type="button" class="go steer" data-steer="1" aria-label="Right"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l10 8-10 8z"/></svg></button></section>'
      : '<section class="play"><button type="button" class="go jump" data-jump>Jump</button><p>Tap anywhere, or press Space</p></section>');
    if (cart) scene.cart(game, Gems.GEMS); else scene.coal(game);
    $('hudMainLabel').textContent = 'seconds'; $('hudScoreLabel').textContent = cart ? 'stones' : 'coal'; $('lamps').hidden = true;
    $('hudSpeed').parentElement.hidden = true; $('hudScore').parentElement.hidden = false; $('hudMain').parentElement.classList.remove('low');
    $('live').textContent = cart ? 'Catch the stones. Use the left and right arrow keys.' : 'Coal run. Press Space to jump the logs.';
    bonusHud(); main.focus({ preventScroll: true });
  }
  const haul = (b) => (b.mode === 'cart' ? b.game.stones : b.game.coal);
  function bonusHud() { set('hudMain', Math.ceil(state.bonus.game.left)); set('hudScore', haul(state.bonus)); }
  function bonusTick(dt) {
    const b = state.bonus;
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
    const { mode, game, done } = state.bonus, got = haul(state.bonus);
    state.bonus = null; state.run.coal = got; state.save.miles += got;
    if (mode === 'cart') for (const [id, n] of Object.entries(game.caught)) if (n) state.save.gems[id].n += n;
    state.run.coalBest = got > (state.save.best[mode] || 0);
    if (state.run.coalBest) state.save.best[mode] = got;
    store(); $('milesTotal').textContent = fmt(state.save.miles);
    done();
    main.style.pointerEvents = 'none'; setTimeout(() => { main.style.pointerEvents = ''; }, 600); // a last jump must not press a button
  }

  Object.assign(Game, { startBonus, bonusTick, endBonus });
})(window.Game);
