/* The child's progress, kept in this browser, and the questions most often asked of it. */
(function (Game) {
  'use strict';

  const { YEARS, STATIONS, STAGES } = Questions;
  const { state } = Game;

  // Who plays and where it is kept: src/save.js. Every part changes state.save and then calls store().
  const book = Save.open(() => localStorage);
  state.save = book.load().save;
  function store() {
    const who = book.now, got = book.store(state.save), was = state.trouble;
    state.trouble = got.ok ? null : got; // the game goes on without saving, and says so
    if (!!was !== !got.ok) Game.alarm();
    if (got.take) { Object.assign(state.save, got.take); Game.dress(); } else if (book.now !== who) Game.paintDriver();
    if (got.newer) setTimeout(Game.catchUp); // once the tap that led here has been dealt with
    if (apart() && (!was || was.why !== got.why)) Game.trouble();
  }

  /* ---------- The same player in another window ---------- */
  // There is play here that has no place to go: the player has played on elsewhere, or is no longer here. A grown-up or the child has to choose.
  const apart = () => !!state.trouble && ['both', 'gone'].includes(state.trouble.why);
  // Before a page or a set begins: takes up what another window has saved. Never while something is being played, or not yet saved.
  function freshen() {
    const got = !Game.live() && !state.trouble && book.newer();
    if (got) Game.take(got.save);
    return got || null;
  }

  const today = () => Memory.dayOf();
  const dailyAt = () => (state.save.daily.day === today() ? state.save.daily.at : 0); // questions already answered today
  const dailyDone = () => dailyAt() >= Memory.LENGTH && !state.save.daily.train; // train: the run itself, kept until it has arrived

  const hereOf = (y) => state.save.here[y] ?? y * 6 * STAGES;
  const isOpen = (n) => !!state.save.open[STATIONS[n].id];
  const openOn = (y) => YEARS[y].stations.filter((s) => state.save.open[s.id]).length;
  const picked = (y = state.save.year) => (state.save.pick[y] || []).filter((n) => STATIONS[n] && STATIONS[n].year === y);

  Object.assign(Game, { book, store, apart, freshen, today, dailyAt, dailyDone, hereOf, isOpen, openOn, picked });
})(window.Game);
