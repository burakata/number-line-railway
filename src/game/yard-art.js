/* The pictures of the Goods Yard: a crate, a pallet of ten crates, a wagon of ten pallets, and how they stand together. */
(function (Game) {
  'use strict';

  const INK = '#17244F', BLUE = '#245FA6', YELLOW = '#F4C430', WOOD = '#9A6A3A';

  const box = (x, y, w, h, fill, line = 1.4, r = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${line}"/>`;
  // fill: one colour, or a list with the colour of each of the ten inside. One of those can be a list itself: ten pallets of ten.
  const ten = (fill) => (Array.isArray(fill) ? fill : Array(10).fill(fill)).map((f) => (Array.isArray(f) ? f[0] : f));
  const crate = (fill) => `${box(1, 1, 18, 18, fill, 1.8, 2.5)}<path d="M4 6.5h12M4 13.5h12" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>`;
  const pallet = (fill) => ten(fill).map((f, i) => box(1 + (i % 5) * 8, 1 + Math.floor(i / 5) * 8, 8, 8, f, 1.2, 1)).join('')
    + `<path d="M0 18.7h42" stroke="${WOOD}" stroke-width="3"/><path d="M3 20v4M21 20v4M39 20v4" stroke="${WOOD}" stroke-width="5"/>`;
  const wagon = (fill) => ten(fill).map((f, i) => {
    const x = 3 + (i % 5) * 15.2, y = 1 + Math.floor(i / 5) * 11;
    return `${box(x, y, 14, 9.5, f, 1.2, 1)}<path d="M${x + 2.8} ${y}v9.5m2.8-9.5v9.5m2.8-9.5v9.5m2.8-9.5v9.5M${x} ${y + 4.7}h14" stroke="${INK}" stroke-width=".6"/>`;
  }).join('') + `<rect x="0" y="23" width="80" height="15" rx="2" fill="${INK}"/><text x="40" y="35" text-anchor="middle" font-size="13" fill="#fff">100</text>`
    + [13, 25, 55, 67].map((x) => `<circle cx="${x}" cy="41" r="5" fill="${INK}" stroke="#fff" stroke-width="1.4"/>`).join('');

  // In the order of Yard.ITEMS. ways: how ten of them (or all, for wagons) may stand, in columns and rows.
  const ART = [
    { w: 20, h: 20, gap: 2, split: 10, draw: crate, ways: [[5, 2]] },
    { w: 42, h: 24, gap: 4, split: 14, draw: pallet, ways: [[2, 5], [5, 2], [1, 10]] },
    { w: 80, h: 47, gap: 7, split: 0, draw: wagon, ways: [[1, 9], [2, 5], [3, 3], [4, 3], [5, 2], [9, 1]] },
  ];

  // The biggest way to stand `room` things in W by H. Crates and pallets stand in tens, so that ten together look like the next thing up.
  function stand(kind, room, W, H, most) {
    const { w, h, gap, split, ways } = ART[kind], tens = kind < 2, wide = (n) => n * (w + gap) - gap, high = (n) => n * (h + gap) - gap;
    let best = null;
    for (const [cols, rows] of ways) for (const beside of tens && room > 10 ? [false, true] : [false]) { // beside: the second ten next to the first, not under it
      if (cols * rows < (tens ? Math.min(room, 10) : room)) continue;
      const first = tens ? Math.min(room, 10) : room, W1 = wide(Math.min(cols, first)), H1 = high(Math.ceil(first / cols)), left = room - first;
      const vw = beside ? W1 * 2 + split : W1, vh = left && !beside ? H1 + split + high(Math.ceil(left / cols)) : H1, k = Math.min(W / vw, H / vh, most);
      if (best && k <= best.k + 0.001) continue;
      best = { k, vw, vh, at: (i) => {
        const second = tens && i > 9, j = second ? i - 10 : i;
        return [(j % cols) * (w + gap) + (second && beside ? W1 + split : 0), Math.floor(j / cols) * (h + gap) + (second && !beside ? H1 + split : 0)];
      } };
    }
    return best;
  }

  // fills: the colour of each thing. room: leave space for so many. floor: mark so many places on the ground.
  function load(kind, fills, W, H, { room = fills.length, floor = 0, most = 2.4 } = {}) {
    const { w, h, draw } = ART[kind], p = stand(kind, Math.max(room, 1), Math.max(W, 1), Math.max(H, 1), most);
    let s = '';
    for (let i = fills.length; i < floor; i++) { const [x, y] = p.at(i); s += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="3" class="floor"/>`; }
    fills.forEach((f, i) => { const [x, y] = p.at(i); s += `<g transform="translate(${x} ${y})">${draw(f)}</g>`; });
    return `<svg width="${p.vw * p.k}" height="${p.vh * p.k}" viewBox="0 0 ${p.vw} ${p.vh}" aria-hidden="true" focusable="false">${s}</svg>`;
  }
  // One of them, as small as a word
  const mini = (kind) => { const { w, h, draw } = ART[kind]; return `<svg class="mini" viewBox="0 0 ${w} ${h}" style="aspect-ratio:${w}/${h}" aria-hidden="true">${draw(BLUE)}</svg>`; };
  // A blue and a yellow pallet, on the poster of the choosing page
  const yardPoster = `<svg viewBox="0 0 42 52" aria-hidden="true">${pallet(BLUE)}<g transform="translate(0 27)">${pallet(YELLOW)}</g></svg>`;

  const yardArt = { BLUE, YELLOW, load, mini };
  Object.assign(Game, { yardArt, yardPoster });
})(window.Game);
