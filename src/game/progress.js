/* The child's progress, kept in this browser, and the questions most often asked of it. */
(function (Game) {
  'use strict';

  const { YEARS, STATIONS, STAGES } = Questions;
  const { state } = Game;

  // Who plays and where it is kept: src/save.js. Every part changes state.save and then calls store().
  const book = Save.open(() => localStorage);
  state.save = book.load().save;
  function store() {
    const got = book.store(state.save), was = state.trouble;
    state.trouble = got.ok ? null : got; // the game goes on without saving, and says so
    if (!!was !== !got.ok) Game.alarm();
  }

  const today = () => Memory.dayOf();
  const dailyAt = () => (state.save.daily.day === today() ? state.save.daily.at : 0); // questions already answered today
  const dailyDone = () => dailyAt() >= Memory.LENGTH && !state.save.daily.train; // train: the run itself, kept until it has arrived

  const hereOf = (y) => state.save.here[y] ?? y * 6 * STAGES;
  const isOpen = (n) => !!state.save.open[STATIONS[n].id];
  const openOn = (y) => YEARS[y].stations.filter((s) => state.save.open[s.id]).length;
  const picked = (y = state.save.year) => (state.save.pick[y] || []).filter((n) => STATIONS[n] && STATIONS[n].year === y);

  Object.assign(Game, { book, store, today, dailyAt, dailyDone, hereOf, isOpen, openOn, picked });
})(window.Game);
