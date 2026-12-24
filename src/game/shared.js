/* What every part of the game uses: the page's own places, the railway scene and the state that changes while playing.
   The game is a row of plain scripts, so that index.html still opens with a double click. Each one adds its functions to Game.
   A part takes what earlier parts made by name at its top, and calls later ones through Game when it needs them. */
window.Game = {};
(function (Game) {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const state = {
    save: null, // the child's progress (progress.js)
    trouble: null, // why progress could not be saved, or null (progress.js)
    run: null, // the set being played (run.js)
    bonus: null, // the short game after it (bonus.js): { mode: 'coal' or 'cart', game, paused, mph, over, streak, done }
  };
  const main = $('main'), body = document.body, hud = document.querySelector('.hud');

  const { scene, portrait, drawGem, warm } = openScene();

  // The model railway needs WebGL. Without it, or with ?flat in the address, use the drawn one.
  function openScene() {
    if (window.Scene3D && !/[?&]flat\b/.test(location.search)) {
      try { return { scene: Scene3D.create($('scene'), Scene.TRAINS), portrait: Scene3D.portrait, drawGem: Scene3D.gem, warm: Scene3D.warm }; } catch (e) {
        console.warn('3D scene unavailable, using the flat one.', e);
        const again = $('scene').cloneNode(); $('scene').replaceWith(again); // a canvas keeps its first kind of context
      }
    }
    body.classList.add('flat');
    return { scene: Scene.create($('scene')), portrait: Scene.portrait, drawGem: Scene.gem };
  }

  const upper = (s) => s[0].toUpperCase() + s.slice(1);

  function show(view, html) {
    body.dataset.view = view;
    main.innerHTML = html;
    hud.hidden = view !== 'play';
    $('toast').hidden = true; $('card').hidden = true;
    delete body.dataset.mode; delete body.dataset.desk;
    const playing = state.bonus || state.run;
    if (view === 'play') body.dataset.mode = playing.mode;
    scene.setMode(view === 'play' ? ({ clear: 'clear', coal: 'coal', cart: 'cart', mine: 'mine', dig: 'mine' }[playing.mode] || 'run') : { story: 'story', landing: 'landing', gems: 'gems' }[view] || 'home');
    $('signal').hidden = true;
    window.scrollTo(0, 0);
  }

  function set(id, v) { const el = $(id); if (el.textContent !== String(v)) el.textContent = v; }

  const live = () => state.bonus || (state.run && state.run.phase !== 'done' ? state.run : null); // whatever is being played right now

  Object.assign(Game, { state, $, main, body, hud, scene, portrait, drawGem, warm, upper, show, set, live });
})(window.Game);
