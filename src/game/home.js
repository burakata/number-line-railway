/* Choosing what to play: the year, then the map of that year's line (src/map.js) with Today's train under it. */
(function (Game) {
  'use strict';

  const { YEARS, STATIONS, STAGES, fmt } = Questions;
  const { LINES, STOPS } = Story;
  const {
    state, upper, body, portrait, $, scene, show, main, dailyAt, hereOf, today, dailyDone, picked, isOpen,
    store, freshen, openOn, note, rich, picture, cargo, MODES, yardPoster,
  } = Game;

  function dailyButton() {
    const at = dailyAt(), place = at && state.save.daily.place || STOPS[Math.floor(hereOf(state.save.year) / STAGES)].place, back = Memory.due(state.save.know, today(), state.save.year).length;
    const train = `<img class="long" src="${trainPicture()}" alt=""><img class="short" src="${trainPicture(0)}" alt="">`;
    if (dailyDone()) return `<div class="today in"><strong>Today's train is in</strong><span>${upper(cargo())} got there safely. The next train leaves tomorrow.</span>${train}</div>`;
    return `<button type="button" data-mode="daily" class="today"><strong>Today's train</strong><span>${at >= Memory.LENGTH ? 'Every question is done. Bring it in!' : at ? `Waiting at question ${at + 1} of ${Memory.LENGTH}. Carry on?` : `Take ${cargo()} to ${place}. ${Memory.LENGTH} questions, no clock.${back ? ` ${back === 1 ? 'One old mistake is' : back + ' old mistakes are'} ready for another go.` : ''}`}</span>${train}</button>`;
  }

  // The child's own train as a picture, cut close to its edges. Without carriages it is the engine on the map.
  const pictures = {};
  function trainPicture(cars) {
    const name = state.save.train + cars;
    if (pictures[name]) return pictures[name];
    const from = document.createElement('canvas'), to = document.createElement('canvas');
    from.style.cssText = `position:absolute;visibility:hidden;width:${cars === 0 ? 300 : 800}px;height:145px`; body.append(from);
    portrait(from, Scene.TRAINS.find((t) => t.id === state.save.train), cars); from.remove();
    const { width: w, height: h } = from, dots = from.getContext('2d').getImageData(0, 0, w, h).data;
    let [l, t, r, b] = [w, h, 0, 0];
    for (let i = 3; i < dots.length; i += 4) if (dots[i] > 40) { const x = (i >> 2) % w, y = Math.floor((i >> 2) / w); l = Math.min(l, x); r = Math.max(r, x + 1); t = Math.min(t, y); b = Math.max(b, y + 1); }
    to.width = r - l; to.height = b - t; to.getContext('2d').drawImage(from, -l, -t);
    return (pictures[name] = to.toDataURL());
  }

  function home(focus) { // focus: the button to come back to
    state.run = null;
    if ((freshen() || {}).gone) return Game.play(); // removed in another window
    $('milesTotal').textContent = fmt(state.save.miles);
    if (state.save.year === null) {
      scene.setPlace(2); scene.setPower(0.3); scene.atPlatform('Number Line', false, 'wren');
      delete body.dataset.year;
      show('home', `<section class="picker panel"><h2>Which year are you in?</h2><div>${YEARS.map((v, i) => `<button type="button" data-year="${i}"><b>Year ${i + 1}</b><span>Age ${i + 5} to ${i + 6}</span></button>`).join('')}</div></section>`);
    } else chooser();
    (focus && main.querySelector(focus) || main).focus({ preventScroll: true });
  }

  // The map of this year's line (map.js), open at one of its views
  const railway = LineMap.create({
    look() {
      const y = state.save.year, n = Object.keys(state.save.gems).length;
      return { year: y, name: LINES[y], lines: LINES, at: Math.floor(hereOf(y) / STAGES) - y * 6, picks: picked(), engine: trainPicture(0), gems: n ? `${n} of ${Gems.GEMS.length} found` : `${Gems.GEMS.length} to find`,
        stops: STATIONS.filter((s) => s.year === y).map(({ n, id, name }) => ({ n, name, place: STOPS[n].place, who: STOPS[n].who, words: STOPS[n].line, lit: isOpen(n), help: Memory.topicState(state.save.know.topics[id]) === 'tricky', best: state.save.stamps[id], lesson: !!Explain.lesson(n) })) };
    },
    games: ['clear', 'express', 'race', 'last', 'check'].map((id) => ({ id, ...MODES[id] })),
    today: dailyButton,
    choose(list) { note(list.length < picked().length ? 392 : 587); state.save.pick[state.save.year] = list; store(); },
    toMine: (back) => Game.gems(back),
    rich, picture, yard: yardPoster, say: (text) => { $('live').textContent = text; },
  });
  function chooser(view, what) {
    const y = state.save.year, here = Math.floor(hereOf(y) / STAGES);
    body.dataset.year = y;
    scene.setPlace(y); scene.setPower(openOn(y) / 6); scene.atPlatform(STOPS[here].place, isOpen(here));
    show('home', '<div class="railway"></div>');
    railway.open(main.firstChild, view, what);
  }

  Object.assign(Game, { trainPicture, home, railway, chooser });
})(window.Game);
