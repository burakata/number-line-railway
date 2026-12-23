/* The engine shed, the pause and the sound button. */
(function (Game) {
  'use strict';

  const { fmt } = Questions;
  const { $, state, portrait, scene, live, main, store, book, nameOf, sounds, note, home, railway, endBonus } = Game;

  function openShed() {
    const d = $('shed');
    d.innerHTML = `<h2 id="shedTitle">Engine shed</h2><p>You have travelled ${fmt(state.save.miles)} miles. Go further to open up more trains.</p>
      <div class="trains">${Scene.TRAINS.map((t) => { const open = state.save.miles >= t.miles; return `<button type="button" data-train="${t.id}" aria-pressed="${t.id === state.save.train}" ${open ? '' : 'disabled'}><canvas></canvas><b>${open ? t.name : fmt(t.miles) + ' miles'}</b><span>${open ? t.about : fmt(t.miles - state.save.miles) + ' miles to go'}</span></button>`; }).join('')}</div>
      <div class="row"><button type="button" class="go" data-close>Done</button><button type="button" class="linkish" data-reset>Clear all progress</button></div>`;
    d.showModal(); d.scrollTop = 0;
    d.querySelectorAll('canvas').forEach((c, i) => portrait(c, Scene.TRAINS[i]));
  }
  $('shedButton').addEventListener('click', openShed);
  $('shed').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.train) {
      state.save.train = b.dataset.train; store(); scene.setTrain(state.save.train); sounds.horn();
      $('shed').querySelectorAll('[data-train]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    } else if ('close' in b.dataset) $('shed').close();
    else if ('reset' in b.dataset) {
      if (b.dataset.reset !== 'sure') { b.dataset.reset = 'sure'; b.textContent = `Press again to clear ${Game.many() ? `everything ${nameOf(book.now)} has done` : 'miles, trains and best scores'}`; return; }
      Game.take({ ...Save.fresh(), sound: state.save.sound }); store(); $('shed').close(); home(); // only this player's
    }
  });

  $('shed').addEventListener('close', () => railway.again()); // the chosen engine stands on the map

  function paintSound() { $('soundButton').textContent = state.save.sound ? 'Sound on' : 'Sound off'; $('soundButton').setAttribute('aria-pressed', state.save.sound); }
  $('soundButton').addEventListener('click', () => { state.save.sound = !state.save.sound; store(); paintSound(); note(523); });

  function pause() {
    const r = live();
    if (!r || r.paused) return;
    r.paused = true; scene.setSpeed(0); main.style.visibility = 'hidden'; // no working it out while the clock is stopped
    $('paused').showModal();
  }
  $('pauseButton').addEventListener('click', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); Voice.stop(); scene.setTalking(false); } });
  $('resume').addEventListener('click', () => $('paused').close());
  $('leave').addEventListener('click', () => { if (state.bonus) { endBonus(); $('paused').close(); return; } state.run = null; $('paused').close(); home(); });
  $('paused').addEventListener('close', () => {
    main.style.visibility = '';
    const r = live();
    if (r) { r.paused = false; scene.setSpeed(r.mph); main.focus({ preventScroll: true }); }
  });

  Object.assign(Game, { pause, paintSound });
})(window.Game);
