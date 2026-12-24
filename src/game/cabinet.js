/* The entrance of the gem mine, and the cabinet with the stones found so far. */
(function (Game) {
  'use strict';

  const { STATIONS, fmt } = Questions;
  const { LINES } = Story;
  const { state, body, scene, show, main, drawGem, $, picked, DIGS, freshen } = Game;

  let shown = null;
  function gems(back) { // back: from choosing stations, to the button that led there
    state.run = null; freshen(); const y = state.save.year, n = Object.keys(state.save.gems).length, chosen = picked();
    body.dataset.year = y; scene.setPlace(y);
    show('gems', `<section class="results gems"><div class="case">
        <div class="stone" aria-live="polite"><h2 tabindex="-1" id="resultTitle"></h2><p id="stoneFact"></p></div>
        <div class="more"><button type="button" class="plain" id="factButton" data-act="fact" hidden></button><span id="factHint"></span></div>
        <div class="dig"><button type="button" class="go" data-mode="mine"><b>Take your time</b><span>${DIGS} rocks, no clock</span></button>
          <button type="button" class="go" data-mode="dig"><b>Beat the clock</b><span>90 seconds${state.save.best['dig' + y] ? `. Best ${state.save.best['dig' + y]}` : ''}</span></button>
          <p>${chosen.length ? `Questions from ${chosen.length === 1 ? STATIONS[chosen[0]].name : `your ${chosen.length} stations`}.` : `Questions from ${LINES[y]}.`} <button type="button" class="linkish" data-act="mix">Change</button> <button type="button" class="linkish" data-act="home">Back</button></p></div></div>
      <div class="shelf"><h3>Your cabinet <small>${n} of ${Gems.GEMS.length} found</small></h3><ul>${Gems.GEMS.map((g) => { const have = state.save.gems[g.id]; return `<li><button type="button" data-gem="${g.id}" class="${have ? have.bright ? 'shining' : '' : 'missing'}" style="--gem:${g.colour}"><canvas></canvas><b>${g.name}</b><small>${have ? `${fmt(have.n)} found` : `${Gems.SIZES[g.size]} rocks`}</small></button></li>`; }).join('')}</ul></div></section>`);
    main.querySelectorAll('[data-gem] canvas').forEach((c, i) => { const g = Gems.GEMS[i], have = state.save.gems[g.id]; drawGem(c, g, !!have && have.bright); }); // a missing one shows as a shadow
    const found = Gems.GEMS.filter((g) => state.save.gems[g.id]);
    exhibit((found[found.length - 1] || Gems.GEMS[11]).id);
    (back ? main.querySelector('[data-act=mix]') : $('resultTitle')).focus({ preventScroll: true });
  }
  function exhibit(id) {
    const g = Gems.byId(id), have = state.save.gems[id]; shown = id;
    scene.exhibit(g, have ? have.bright : null);
    $('resultTitle').textContent = g.name;
    if (have) tellFact(Gems.known(have.n) - 1); // the newest one first
    else { $('stoneFact').textContent = `Still in the rock. Look in ${Gems.SIZES[g.size].toLowerCase()} rocks.`; $('factButton').hidden = true; $('factHint').textContent = ''; }
    main.querySelectorAll('[data-gem]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.gem === id));
  }
  let told = 0;
  function tellFact(i) {
    const g = Gems.byId(shown), have = state.save.gems[shown], known = Gems.known(have.n), next = Gems.next(have.n); told = i;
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
  const anotherFact = () => tellFact((told + 1) % Gems.known(state.save.gems[shown].n));

  Object.assign(Game, { gems, exhibit, anotherFact });
})(window.Game);
