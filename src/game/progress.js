/* The child's progress, kept in this browser, and the questions most often asked of it. */
(function (Game) {
  'use strict';

  const { YEARS, STATIONS, STAGES } = Questions;
  const { state } = Game;

  const KEY = 'number-line-v1';
  const fresh = () => ({ year: null, here: {}, open: {}, met: false, stamps: {}, miles: 0, train: 'pip', best: {}, pick: {}, pace: 5, sound: true, know: Memory.fresh(), daily: { day: 0, at: 0, right: 0 }, gems: {} }); // gems: { ruby: { n: how many, bright: found shining } }
  function load() {
    try {
      const s = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY)) };
      if (s.reached) { // saves from before stations could be opened
        for (const n of Object.values(s.reached)) for (let i = n - (n % 6 || 6); i < n; i++) s.open[STATIONS[i].id] = true;
        delete s.reached;
      }
      return s;
    } catch { return fresh(); }
  }
  state.save = load();
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(state.save)); } catch { /* private mode: play on without saving */ } };
  const today = () => Memory.dayOf();
  const dailyAt = () => (state.save.daily.day === today() ? state.save.daily.at : 0); // questions already answered today
  const dailyDone = () => dailyAt() >= Memory.LENGTH && !state.save.daily.train; // train: the run itself, kept until it has arrived

  const hereOf = (y) => state.save.here[y] ?? y * 6 * STAGES;
  const isOpen = (n) => !!state.save.open[STATIONS[n].id];
  const openOn = (y) => YEARS[y].stations.filter((s) => state.save.open[s.id]).length;
  const picked = (y = state.save.year) => (state.save.pick[y] || []).filter((n) => STATIONS[n] && STATIONS[n].year === y);

  Object.assign(Game, { fresh, store, today, dailyAt, dailyDone, hereOf, isOpen, openOn, picked });
})(window.Game);
