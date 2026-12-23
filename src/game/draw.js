/* Turns the text of a question into HTML, and draws its picture. */
(function (Game) {
  'use strict';

  const { fmt } = Questions;

  function rich(text, slot = '') {
    return text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\{([^/}]+)\/([^}]+)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>')
      .replace('□', slot);
  }

  // For explanations: lines break between sentences where they can, and never inside a sum.
  const unbroken = (text) => rich(text).replace(/ ([×÷+−=]) /g, '\u00a0$1\u00a0').split(/(?<=[.?]) /).map((x) => `<i>${x}</i>`).join(' ');

  const DRAW = {
    dots({ n }) {
      const rows = Math.ceil(n / 5);
      let s = '';
      for (let i = 0; i < rows * 5; i++) {
        const x = 26 + (i % 5) * 46, y = 26 + Math.floor(i / 5) * 46;
        s += `<circle cx="${x}" cy="${y}" r="18" fill="${i < n ? 'var(--line)' : '#fff'}" stroke="${i < n ? 'var(--line)' : '#C3CFEA'}" stroke-width="3"/>`;
      }
      return [236, rows * 46 + 6, s, 'Dots to count'];
    },
    line({ min, max, step, label, at }) {
      const x = (v) => 30 + ((v - min) / (max - min)) * 540;
      let s = '<path d="M14 70H586" stroke="#0C1B5C" stroke-width="7" stroke-linecap="round"/>';
      for (let v = min; v <= max; v += step) {
        const big = v % label === 0;
        s += `<path d="M${x(v)} ${big ? 52 : 59}V${big ? 88 : 81}" stroke="#0C1B5C" stroke-width="4"/>`;
        if (big) s += `<text x="${x(v)}" y="118" text-anchor="middle" font-size="26" fill="#0C1B5C">${fmt(v)}</text>`;
      }
      s += `<path d="M${x(at)} 50l-15-26h10V4h10v20h10z" fill="var(--line)"/>`;
      return [600, 126, s, 'A number line with an arrow'];
    },
    coins({ coins }) {
      const look = { 1: [21, '#B8683A'], 2: [26, '#B8683A'], 5: [20, '#A9B2C6'], 10: [25, '#A9B2C6'], 20: [24, '#A9B2C6'], 50: [31, '#A9B2C6'] };
      let x = 8, s = '';
      for (const c of coins) {
        const [r, fill] = look[c]; x += r;
        if (c === 20 || c === 50) {
          const pts = Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7; return `${x + r * Math.cos(a)},${38 + r * Math.sin(a)}`; }).join(' ');
          s += `<polygon points="${pts}" fill="${fill}" stroke="#0C1B5C" stroke-width="2.5" stroke-linejoin="round"/>`;
        } else s += `<circle cx="${x}" cy="38" r="${r}" fill="${fill}" stroke="#0C1B5C" stroke-width="2.5"/>`;
        s += `<text x="${x}" y="44" text-anchor="middle" font-size="17" font-weight="700" fill="${fill === '#B8683A' ? '#fff' : '#0C1B5C'}">${c}p</text>`;
        x += r + 10;
      }
      return [x, 76, s, 'Coins: ' + coins.map((c) => c + 'p').join(', '), 2.1];
    },
    clock({ h, m, count }) { // count: the minutes in 5s, up to the long hand
      let s = '<circle cx="100" cy="100" r="94" fill="#fff" stroke="#0C1B5C" stroke-width="8"/>';
      const p = (deg, r) => [100 + r * Math.sin((deg * Math.PI) / 180), 100 - r * Math.cos((deg * Math.PI) / 180)];
      for (let i = 0; i < 60; i++) { const [a, b] = p(i * 6, 88), [d, e] = p(i * 6, i % 5 ? 84 : 80); s += `<path d="M${a} ${b}L${d} ${e}" stroke="#0C1B5C" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
      for (let i = 1; i <= 12; i++) { const [a, b] = p(i * 30, 67); s += `<text x="${a}" y="${b + 7}" text-anchor="middle" font-size="20" fill="#0C1B5C">${i}</text>`; }
      const [hx, hy] = p((h % 12) * 30 + m / 2, 42), [mx, my] = p(m * 6, 74);
      s += `<path d="M100 100L${hx} ${hy}" stroke="#0C1B5C" stroke-width="9" stroke-linecap="round"/><path d="M100 100L${mx} ${my}" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#0C1B5C"/>`;
      if (count !== undefined) {
        for (let v = 5; count && v <= m; v += 5) { const [a, b] = p(v * 6, 112); s += `<text x="${a}" y="${b + 7}" text-anchor="middle" font-size="21" fill="var(--line)">${v}</text>`; }
        return [250, 250, `<g transform="translate(25 25)">${s}</g>`, 'An analogue clock', 1.1];
      }
      return [200, 200, s, 'An analogue clock', 1.3];
    },
    ...Explain.DRAW,
  };
  function picture(v) {
    const [w, h, inner, label, zoom = 1] = DRAW[v.type](v);
    return `<div class="visual ${w > h * 1.7 ? 'wide' : 'tall'} ${v.type}"><svg viewBox="0 0 ${w} ${h}" width="${w * zoom}" height="${h * zoom}" style="--w:${Math.round(w * zoom)}px;--r:${(w / h).toFixed(3)}" role="img" aria-label="${label}" font-family="var(--display)">${inner}</svg></div>`;
  }

  Object.assign(Game, { rich, unbroken, picture });
})(window.Game);
