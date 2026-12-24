/* The eight player pictures: a cream and yellow thing on an enamel disc. Shape and name tell them apart, the colour only helps. */
(function (Game) {
  'use strict';

  const C = '#F9F5EA', Y = '#F4C430', K = '#17244F';
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${Y}" stroke="${K}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="1.8" fill="${K}"/>`;
  const ART = {
    engine: ['#2A6E4A', `<path d="M14 44V19h16v9h16a7 7 0 0 1 7 7v9z" fill="${C}"/><path d="M11 15h22v5H11z" fill="${Y}"/><path d="M18 24h8v8h-8z" fill="${K}"/><path d="M42 28v-9h-3v-5h13v5h-3v9z" fill="${Y}"/><path d="M12 42h43v4H12z" fill="${K}"/>${wheel(21, 47, 6.5)}${wheel(35, 48, 5)}${wheel(47, 48, 5)}`],
    lantern: ['#245FA6', `<path d="M23 18a9 9 0 0 1 18 0" fill="none" stroke="${C}" stroke-width="3.5"/><path d="M20 18h24l3 7H17z" fill="${C}"/><path d="M20 25h24v20H20z" fill="${Y}"/><path d="M32 29c5 6 5 8 5 10a5 5 0 0 1-10 0c0-2 0-4 5-10z" fill="#fff"/><path d="M20 25v20M44 25v20" stroke="${K}" stroke-width="3"/><path d="M16 45h32v7H16z" fill="${C}"/>`],
    signal: ['#B8382E', `<path d="M22 10h5v44h-5z" fill="${C}"/><path d="M17 50h15v5H17z" fill="${C}"/><path d="M24 15l28-5 2 10-28 5z" fill="${Y}"/><path d="M44 11.600l3.500-.6 2 10-3.500.6z" fill="${K}"/><circle cx="24.500" cy="20" r="5" fill="${K}"/><path d="M22 7l2.500-4 2.500 4v4h-5z" fill="${C}"/><path d="M27 33h8v11h-8z" fill="${K}"/><circle cx="31" cy="38.500" r="2.800" fill="${Y}"/>`],
    whistle: ['#67439B', `<path d="M10 21h31v11H10z" fill="${C}"/><circle cx="39" cy="35" r="14" fill="${C}"/><circle cx="39" cy="35" r="6" fill="${Y}" stroke="${K}" stroke-width="2.500"/><path d="M23 21h8l-3 7h-5z" fill="${K}"/><path d="M49 23a5 5 0 1 1 3 6" fill="none" stroke="${Y}" stroke-width="3"/><path d="M12 13l4 4M22 10v5" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>`],
    bell: ['#A3560F', `<path d="M29 9h6v7h-6z" fill="${C}"/><path d="M32 13c10 0 13 8 13 17 0 7 2 10 6 13H13c4-3 6-6 6-13 0-9 3-17 13-17z" fill="${Y}"/><path d="M11 42h42v5H11z" fill="${C}"/><circle cx="32" cy="51" r="5" fill="${C}"/><path d="M25 22c-2 3-2 7-2 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`],
    ticket: ['#A63063', `<g transform="rotate(-16 32 32)"><path d="M9 20h46v8a4 4 0 0 0 0 8v8H9v-8a4 4 0 0 0 0-8z" fill="${C}"/><path d="M22 20v24" stroke="${K}" stroke-width="2.500" stroke-dasharray="3 3"/><path d="M28 27h20M28 33h20M28 39h12" stroke="${K}" stroke-width="3"/><circle cx="15.500" cy="32" r="3.200" fill="${Y}" stroke="${K}" stroke-width="2"/></g>`],
    tunnel: ['#17244F', `<path d="M10 52V33a22 22 0 0 1 44 0v19z" fill="${C}"/><path d="M32 11v8M17 18l5 6M47 18l-5 6M10 34h8M46 34h8" stroke="${K}" stroke-width="2.500"/><path d="M18 52V33a14 14 0 0 1 28 0v19z" fill="${K}"/><path d="M29.500 32L25 52M34.500 32L39 52M27 37h10M25 43h14M23 49h18" fill="none" stroke="${Y}" stroke-width="2.600"/>`],
    clock: ['#0F6F7A', `<path d="M29 48h6v8h-6zM22 54h20v4H22z" fill="${C}"/><circle cx="32" cy="29" r="20" fill="${Y}"/><circle cx="32" cy="29" r="16" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M32 19v10l7 5" fill="none" stroke="${K}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`],
  };
  const badge = (id) => `<svg class="badge" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${C}"/><circle cx="32" cy="32" r="30.500" fill="${K}"/><circle cx="32" cy="32" r="28.500" fill="${ART[id][0]}"/><g transform="translate(4.500 4.500) scale(.86)">${ART[id][1]}</g></svg>`;
  const nameOf = (id) => Save.PICTURES.find((p) => p.id === id).name;

  Object.assign(Game, { badge, nameOf });
})(window.Game);
