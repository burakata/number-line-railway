/* The ways to play: their names, words, icons, best scores and fixed numbers. */
(function (Game) {
  'use strict';

  const { fmt } = Questions;
  const { state, today } = Game;

  const cargo = () => Story.LOADS[today() % Story.LOADS.length];
  const calm = (m) => m === 'practice' || m === 'daily' || m === 'mine'; // no clock: a mistake waits for Next, with a tip

  const RACE_TO = 15;

  const BLOCKS = 20, DIGS = 10; // rocks in a visit to the mine without a clock
  const mining = (m) => m === 'mine' || m === 'dig';

  const icon = (d) => `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
  const checkKey = (y) => (y < 3 ? 'check' + y : 'check'); // from Year 4 on it is the same check
  const MODES = {
    mine: { name: 'Gem mine' },
    clear: { name: 'Clear the line', about: 'Blast the track clear. Three lamps, three mistakes.', best: (y) => state.save.best['clear' + y] && `Best ${state.save.best['clear' + y]} of 20`,
      icon: icon('<path d="M4 40h40" class="l"/><circle cx="33" cy="32" r="7"/><circle cx="22" cy="34" r="5"/><circle cx="29" cy="22" r="5"/><path d="M5 26h9M7 18l7 3M7 34h6" class="l"/>') },
    express: { name: 'Express', about: '60 seconds. Go as far as you can.', best: (y) => state.save.best['express' + y] && `Best ${fmt(state.save.best['express' + y])} miles`,
      icon: icon('<circle cx="24" cy="27" r="16" class="l"/><path d="M24 27V17M19 5h10M24 5v6" class="l"/>') },
    race: { name: 'Rival race', about: 'First to 15 against three computer trains.', best: (y) => state.save.best['race' + y] && `Won ${state.save.best['race' + y]}`,
      icon: icon('<path d="M10 44V6" class="l"/><path d="M10 7h28l-7 9 7 9H10z"/>') },
    last: { name: 'Last train', about: 'Right answers add time. Wrong ones take it away.', best: (y) => state.save.best['last' + y] && `Best ${state.save.best['last' + y]} right`,
      icon: icon('<path d="M31 6a19 19 0 1 0 11 27A16 16 0 0 1 31 6z"/>') },
    practice: { name: 'Practice', about: '10 questions, no clock, with a tip when you slip.',
      icon: icon('<path d="M8 40l3-11L33 7l8 8-22 22z"/>') },
    check: { name: 'Tables check', about: '25 times tables, 6 seconds each.', for: (y) => `Times tables ${['2, 5 and 10', '2, 5 and 10', '2, 3, 4, 5, 8 and 10'][y] || '2 to 12'}. 6 seconds each.`, best: (y) => state.save.best[checkKey(y)] && `Best ${state.save.best[checkKey(y)]} of 25`,
      icon: icon('<rect x="8" y="6" width="32" height="37" rx="4" class="l"/><path d="M16 25l6 7 11-14" class="l"/>') },
  };

  Object.assign(Game, { cargo, calm, RACE_TO, BLOCKS, DIGS, mining, checkKey, MODES });
})(window.Game);
