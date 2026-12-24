/* Who is playing: the choice of a player, a new player, the picture at the top and the warning when saving fails. */
(function (Game) {
  'use strict';

  const { fmt } = Questions;
  const { state, $, main, body, scene, show, book, badge, nameOf, paintSound, home, live, apart, freshen, railway, landing, gems } = Game;

  const many = () => book.players().length > 1;
  let after = home; // what comes once a player has been chosen

  function paintDriver() {
    $('driverButton').innerHTML = `${badge(book.now)}<span class="name">${nameOf(book.now)}</span><span class="sr">. Change player</span>`;
    $('milesTotal').textContent = fmt(state.save.miles);
  }

  // Everything on the page that belongs to one player. The save itself has to be the one in state.save, wherever it came from.
  function take(save) {
    state.save = save; state.run = null;
    if (apart()) { state.trouble = null; alarm(); } // settled: this is a save that has a place
    dress();
  }
  function dress() { scene.setTrain(state.save.train); paintSound(); paintDriver(); }

  function stage(view, html) {
    state.run = null;
    body.dataset.year = state.save.year ?? 0;
    scene.setPlace(state.save.year ?? 2); scene.setPower(1); scene.atPlatform('Number Line', true);
    show(view, html);
    main.querySelector('h2').focus({ preventScroll: true });
  }

  function drivers(then = home) {
    after = then;
    const list = book.players(), miles = (n) => `${fmt(n)} ${n === 1 ? 'mile' : 'miles'}`;
    stage('drivers', `<section class="drivers sign"><h2 tabindex="-1">Who is driving today?</h2>
      <ul>${list.map((p) => `<li><button type="button" data-drive="${p.picture}">${badge(p.picture)}<b>${p.name}</b><span>${p.sum.blank ? 'Ready to start' : miles(p.sum.miles)}</span>${p.now && list.length > 1 ? '<span class="last">Played last</span>' : ''}</button></li>`).join('')}
      ${list.length < Save.MOST ? '<li><button type="button" data-newcomer><span class="plus" aria-hidden="true">+</span><b>New player</b></button></li>' : ''}</ul></section>
      <p class="below"><button type="button" data-act="report">Grown-ups</button></p>`);
  }

  // The eight pictures. from: the picture that is given up for another one, or nothing for a new player.
  function pictures(from) {
    const free = new Set(book.free().map((p) => p.id));
    stage('pictures', `<section class="drivers sign"><h2 tabindex="-1">${from ? `New picture: ${nameOf(from)}` : 'Choose your picture'}</h2>
      <ul>${Save.PICTURES.map((p) => `<li><button type="button" data-picture="${p.id}" aria-pressed="false" ${free.has(p.id) ? '' : 'disabled'}>${badge(p.id)}<b>${p.name}</b>${free.has(p.id) ? '' : '<span>Taken</span>'}</button></li>`).join('')}</ul>
      <div class="row"><button type="button" class="go" data-settle="${from || ''}" disabled>${from ? 'Change it' : 'Start'}</button><button type="button" class="plain" ${from ? 'data-act="report"' : 'data-act="drivers"'}>Back</button></div></section>`);
  }

  // more: what a new player takes over from the page, so that a silent room stays silent
  function drive(id, more) {
    if (apart()) return trouble();
    const got = book.choose(id);
    if (!got.ok) return drivers(after); // removed in another window
    take({ ...got.save, ...more }); after();
    $('live').textContent = `${nameOf(id)} is driving.`;
  }

  function settle(from) {
    const id = main.querySelector('[data-picture][aria-pressed="true"]').dataset.picture;
    if (from) { const got = book.change(from, id); paintDriver(); return Game.report(got.ok ? `<b>${nameOf(from)} is now ${nameOf(id)}.</b>` : got.say, !got.ok); }
    const got = book.add(id);
    if (!got.ok) { state.trouble = got; alarm(); return drivers(after); }
    drive(id, { sound: state.save.sound });
  }

  // The front page's Play. With more than one player it asks who it is, every time, because it is where the next child starts.
  const play = (then = home) => (many() ? drivers(then) : then());

  /* ---------- When progress cannot be saved ---------- */
  function alarm() { $('alarm').hidden = !state.trouble; }
  function trouble() {
    const d = $('box'), r = live(), { why, say } = state.trouble;
    // This player in another window. The heading takes the focus, so that an Enter meant for an answer presses nothing.
    if (apart()) d.innerHTML = `<h2 id="boxTitle" tabindex="-1" autofocus>${why === 'both' ? 'The game is open in two windows' : 'This player is not here any more'}</h2><p>${say}</p><p><b>What you do here is not being saved.</b> To keep it, save a copy. A grown-up can put it back later.</p>
      <div class="row"><button type="button" class="go" data-copy="${book.now}">Save a copy</button><button type="button" class="plain" data-newest>${why === 'both' ? 'Use the other one' : 'Leave this game'}</button><button type="button" class="linkish" data-close>Close</button></div><div class="answer"></div>`;
    else d.innerHTML = `<h2 id="boxTitle">Progress is not being saved</h2><p>${say}</p><p><b>Save a copy now.</b> It holds everything up to this moment, also what could not be saved here. The game keeps trying after every answer.</p>
      <div class="row"><button type="button" class="go" data-copy="" autofocus>Save a copy</button><button type="button" class="plain" data-close>Close</button></div><div class="answer"></div>`;
    if (r) r.paused = true;
    if (!d.open) d.showModal();
  }
  function newest() { // only when asked: what was played here is dropped, and the game goes on from what the browser holds
    const got = book.newer() || book.load();
    take(got.save); $('box').close();
    if (got.gone) play(); else home();
  }
  $('box').addEventListener('close', () => { const r = live(); if (r) { r.paused = false; main.focus({ preventScroll: true }); } });
  $('box').addEventListener('click', (e) => { if (e.target.closest('[data-newest]')) newest(); });

  /* Another window has saved something. With nothing in play the page on the screen takes it up. The page for grown-ups is left
     as it is, so that it does not jump while somebody reads it: it is up to date when it is opened again. */
  function catchUp() {
    if (state.run) return;
    const was = state.save, got = freshen(), now = state.save, view = body.dataset.view;
    if (!got) return;
    if (view === 'landing') { if (got.gone || was.year !== now.year) landing(); }
    else if (view === 'home' || view === 'gems') {
      if (got.gone) play(); else if (now.year === null || view === 'home' && was.year !== now.year) home();
      else if (view === 'home') railway.again(); else if (JSON.stringify(was.gems) !== JSON.stringify(now.gems)) gems();
    } else if (got.gone && view === 'yard') play(); // a sum finished now would be somebody else's
    else if (got.gone && view === 'drivers') drivers(after);
    else if (got.gone && view === 'results') Game.report();
  }
  window.addEventListener('storage', catchUp);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) catchUp(); }); // a sleeping window may not have been told

  main.addEventListener('click', (e) => {
    const b = e.target.closest('button'), d = b ? b.dataset : {};
    if (d.drive) drive(d.drive);
    else if ('newcomer' in d) pictures();
    else if (d.picture) { main.querySelectorAll('[data-picture]').forEach((x) => x.setAttribute('aria-pressed', x === b)); main.querySelector('[data-settle]').disabled = false; }
    else if ('settle' in d) settle(d.settle);
  });
  $('driverButton').addEventListener('click', () => drivers());
  $('alarm').addEventListener('click', (e) => { if (e.target.closest('button')) trouble(); });

  Object.assign(Game, { many, take, dress, trouble, catchUp, paintDriver, drivers, pictures, play, alarm });
})(window.Game);
