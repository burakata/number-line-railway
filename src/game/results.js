/* The end of a set: counts it, saves it and shows the results page. */
(function (Game) {
  'use strict';

  const { STATIONS, STAGES, fmt } = Questions;
  const { STOPS } = Story;
  const {
    state, $, upper, scene, body, show, portrait, main, drawGem, isOpen, hereOf, store, today, openOn, sounds,
    rich, RACE_TO, checkKey, calm, moments, story, unlock,
  } = Game;

  function finish() {
    const r = state.run, y = r.year, m = r.mode;
    r.phase = 'done';
    const before = state.save.miles;
    if (m === 'check') r.miles = r.right * 5;
    if (r.rivals) { r.place = 1 + r.rivals.filter((v) => v.at >= RACE_TO).length; r.miles += [60, 30, 15, 0][r.place - 1]; }
    const won = m === 'clear' && r.lamps > 0;
    if (m === 'clear') r.miles = r.right * 6 + (won ? r.lamps * 20 : 0);
    if (m === 'daily') { r.miles += 100; state.save.daily = { day: r.day, at: r.asked, right: r.right }; }
    if (r.mine) r.miles = r.found.reduce((n, g) => n + g.miles, 0);
    state.save.miles += r.miles;
    const answered = m === 'daily' ? r.asked : r.right + r.misses.length;
    const bestKey = m === 'check' ? checkKey(y) : m + y;
    let record = false;
    const beat = (v) => { record = v > 0 && v > (state.save.best[bestKey] || 0); if (record) state.save.best[bestKey] = v; };
    if (m === 'express') beat(r.miles);
    if (m === 'last' || m === 'check' || m === 'clear' || m === 'dig') beat(r.right);
    if (m === 'race' && r.place === 1) state.save.best[bestKey] = (state.save.best[bestKey] || 0) + 1;
    const only = m === 'practice' && r.topics.length === 1 ? r.topics[0] : null;
    if (only !== null && r.right >= 8 && !isOpen(only)) {
      unlock(only);
      if (Math.floor(hereOf(y) / STAGES) === only && only % 6 < 5) state.save.here[y] = (only + 1) * STAGES;
    }
    if (only !== null) { const id = STATIONS[only].id; state.save.stamps[id] = Math.max(state.save.stamps[id] || 0, r.right); }
    if (!r.course && !r.mine && m !== 'check') {
      // Runs can wander on to other lines; the saved train stays on this year's line.
      const first = y * 6 * STAGES;
      state.save.here[y] = Math.max(first, Math.min(first + 6 * STAGES - 1, r.ladder.rung));
    }
    store();
    sounds.finish();
    $('milesTotal').textContent = fmt(state.save.miles);

    const avg = r.times.length ? r.times.reduce((a, b) => a + b, 0) / r.times.length : 0;
    const fresh = r.mine ? r.found.filter((g) => g.isNew).map((g) => Gems.byId(g.id).name) : [], shining = r.mine ? r.found.filter((g) => g.bright).length : 0;
    const title = r.mine ? `You found ${r.right} ${r.right === 1 ? 'stone' : 'stones'}`
      : m === 'clear' ? (won ? (r.lamps === 3 ? 'Line clear, every lamp lit!' : 'Line clear!') : `You cleared ${r.right} ${r.right === 1 ? 'block' : 'blocks'}`)
      : m === 'check' ? `${r.right} out of 25`
      : m === 'race' ? ['You won the race!', 'Second place', 'Third place', 'Fourth place'][r.place - 1]
      : m === 'practice' ? `${r.right} out of 10`
      : m === 'daily' ? `${upper(r.load)} arrived!`
      : m === 'last' ? `${r.right} right before time ran out` : `You travelled ${fmt(r.miles)} miles`;
    const coming = m === 'daily' ? Memory.due(state.save.know, today() + 1, y).length : 0;
    const lead = r.mine && fresh.length ? `New in your cabinet: ${fresh.length > 1 ? fresh.slice(0, -1).join(', ') + ' and ' : ''}${fresh[fresh.length - 1]}.`
      : record ? 'That is your best yet.'
      : r.mine ? (r.right ? 'Bigger rocks have harder questions and rarer stones.' : 'They are still in the rock. The small ones have the easiest questions.')
      : m === 'daily' ? `Safe at ${r.place}. ${coming ? `${coming === 1 ? 'One question' : coming + ' questions'} will come back tomorrow.` : 'The next train leaves tomorrow.'}`
      : m === 'check' ? (r.right === 25 ? 'Full marks.' : 'Look over the ones on the list, then try again.')
      : m === 'practice' ? (r.right >= 8 ? `${r.opened.length ? `You lit up ${STOPS[only].place}!` : 'You know this.'} Now try it against the clock.` : rich(STATIONS[(r.misses[0] || r.q).station].tip))
      : r.opened.length ? `You opened ${r.opened.length === 1 ? STOPS[r.opened[0]].place : r.opened.length + ' stations'}.` : 'Two quick right answers in a row move you up a stage.';
    const facts = [['Right answers', `${r.right} of ${answered}`]];
    if (r.mine && r.right) facts.push(['Found shining', shining || 'None yet. Get three right in a row.']);
    if (avg && m !== 'daily' && !r.mine) facts.push(['Time for each right answer', `${avg.toFixed(1)} seconds`]);
    if (m === 'clear') facts.push(['Lamps still lit', `${r.lamps} of 3`]);
    if (m !== 'check' && !calm(m) && m !== 'clear' && !r.mine) facts.push(['Top speed', `${Math.round(r.top)} mph`]);
    if (m !== 'check' && m !== 'daily' && !r.course && !r.mine) facts.push(['Got as far as', STATIONS[Math.floor(r.ladder.rung / STAGES)].name]);
    if (only !== null && !isOpen(only)) facts.push([`To light ${STOPS[only].place}`, '8 out of 10']);
    if (m !== 'express') facts.push(['Miles earned', fmt(r.miles)]);
    const seen = new Set();
    const review = r.misses.filter((x) => !seen.has(x.key) && seen.add(x.key)).slice(0, 10);
    const weak = m !== 'check' && review.length ? STATIONS[review[0].station] : null;

    const steps = moments(r.opened);
    const results = r.showResults = () => { // shown again, with the coal added, after a coal run
    const newTrain = Scene.TRAINS.filter((t) => t.miles > before && t.miles <= state.save.miles).pop();
    const nextTrain = Scene.TRAINS.find((t) => t.miles > state.save.miles);
    const top = r.mine && r.found.length ? Gems.byId(r.found.reduce((a, b) => { const v = (g) => Gems.byId(g.id).size * 2 + g.bright; return v(b) > v(a) ? b : a; }).id) : null; // the rarest stone of the visit
    const rows = [...facts], ran = r.coal !== undefined, prize = ran ? 0 : CoalRun.earned(r.right);
    if (ran) rows.push([r.mine ? 'Caught in the cart' : 'Coal run', `${r.coal} extra ${r.coal === 1 ? 'mile' : 'miles'}`]);
    if (nextTrain) rows.push(['Next train', `${nextTrain.name}, ${fmt(nextTrain.miles - state.save.miles)} miles to go`]);
    scene.setPlace(y); scene.setPower(openOn(y) / 6);
    { const n = Math.floor(hereOf(y) / STAGES); scene.atPlatform(STOPS[n].place, isOpen(n)); }
    body.dataset.year = y;
    show('results', `<section class="results">
      <div><h2 tabindex="-1" id="resultTitle">${!ran ? title : r.mine ? `You caught ${r.coal} ${r.coal === 1 ? 'stone' : 'stones'}` : `You picked up ${r.coal} coal`}</h2><p class="lead">${!ran ? lead : r.mine ? r.coalBest ? 'Your best catch yet. They are all in your cabinet.' : `They are all in your cabinet. Your best catch is ${state.save.best.cart || 0}.` : r.coalBest ? 'Your best coal run yet.' : `Your best coal run is ${state.save.best.coal || 0}.`}</p>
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
      $('know').innerHTML = `<b>${g.name}</b>${g.facts.slice(0, Gems.known(state.save.gems[g.id].n)).map((t) => `<p>${t}</p>`).join('')}${stones.length > 1 ? '<small>Tap another stone to read about it.</small>' : ''}`;
    };
    stones.forEach((b, i) => { drawGem(b.firstChild, Gems.byId(r.found[i].id), r.found[i].bright); b.addEventListener('click', () => read(i)); });
    if (top) { scene.setMode('gems'); read(Math.max(r.found.findIndex((g) => g.id === top.id && g.bright), r.found.findIndex((g) => g.id === top.id))); }
    $('live').textContent = `${$('resultTitle').textContent}. ${document.querySelector('.lead').textContent}${prize ? r.mine ? ' You can catch falling stones in the cart.' : ' You earned a coal run.' : ''}`;
    $('resultTitle').focus({ preventScroll: true });
    };
    if (steps.length) story(y, steps, results); else results();
  }

  Object.assign(Game, { finish });
})(window.Game);
