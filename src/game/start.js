/* Starts the game. Loaded last. */
(function (Game) {
  'use strict';

  const { scene, state, $, warm, body, drift, landing, trainPicture, tick, paintSound, paintDriver, visit } = Game;

  let last = performance.now();
  requestAnimationFrame(function loop(now) {
    const dt = Math.min(0.25, Math.max(0, (now - last) / 1000)); last = now;
    tick(dt);
    drift(dt);
    if (body.dataset.view !== 'yard') { scene.frame(Math.min(dt, 0.05)); scene.pacing(dt * 1000); } // the yard covers the railway
    requestAnimationFrame(loop);
  });
  scene.setTrain(state.save.train);
  paintSound(); paintDriver();
  $('aboutButton').addEventListener('click', landing);
  landing();
  if (warm) setTimeout(() => { // so that the map opens at once
    const early = () => body.dataset.view === 'landing';
    if (early()) warm(Scene.TRAINS[0]).then(() => { if (early()) { trainPicture(); trainPicture(0); } });
  }, 900);
  if (/[?&]debug\b/.test(location.search)) { window.__run = () => state.run; window.__coal = () => state.bonus && state.bonus.game; window.__scene = scene; window.__yard = visit; }
})(window.Game);
