/* The moving railway drawn on canvas. The scene is 240 units tall whatever its
   real size, so everything below is measured in those units. */
(function () {
  'use strict';

  const H = 240, RAIL = 206;

  const TRAINS = [
    { id: 'pip', name: 'Pip', kind: 'steam', miles: 0, body: '#12924F', dark: '#0A5C31', trim: '#FFD21F', cars: 2, about: 'A little tank engine that always turns up.' },
    { id: 'buttercup', name: 'Buttercup', kind: 'diesel', miles: 300, body: '#FFC400', dark: '#1B2A6B', trim: '#FFFFFF', cars: 2, about: 'A yard diesel with a very loud horn.' },
    { id: 'bluebell', name: 'Bluebell', kind: 'steam', miles: 900, body: '#1D5FD1', dark: '#0C2F78', trim: '#FF5A45', cars: 3, about: 'Polished every Sunday.' },
    { id: 'poppy', name: 'Poppy', kind: 'electric', miles: 2000, body: '#E23B30', dark: '#8E1911', trim: '#FFD21F', cars: 3, about: 'Stops everywhere, never late.' },
    { id: 'comet', name: 'Comet', kind: 'express', miles: 3500, body: '#0F8FA8', dark: '#083F63', trim: '#FFD21F', cars: 4, about: 'Built for the long straight bits.' },
    { id: 'nightowl', name: 'Night Owl', kind: 'steam', miles: 5500, body: '#3B2A78', dark: '#1D1344', trim: '#FFB23E', cars: 4, about: 'Carries the post while you sleep.' },
    { id: 'arrow', name: 'Silver Arrow', kind: 'bullet', miles: 8000, body: '#F2F6FF', dark: '#6F83B5', trim: '#E0246E', cars: 5, about: 'Gone before you hear it.' },
    { id: 'zero', name: 'Zero', kind: 'maglev', miles: 12000, body: '#18235E', dark: '#0A1038', trim: '#35F0D0', cars: 5, about: 'No wheels. It floats.' },
  ];

  // One place for each year group. sky: top and horizon.
  const PLACES = [
    { sky: ['#5BB8F5', '#D8F1FF'], far: '#9CCFA6', mid: '#5FB26B', near: '#2F8C48', shape: 'hills', things: 'trees', sun: '#FFF3B0' },
    { sky: ['#3FA9EE', '#FFE9BF'], far: '#2E86C9', mid: '#E9C97B', near: '#C99A48', shape: 'sea', things: 'huts', sun: '#FFFFFF' },
    { sky: ['#6FC3C9', '#E7F5DA'], far: '#5E9C93', mid: '#2F7560', near: '#1C5444', shape: 'hills', things: 'pines', sun: '#FFFBE0' },
    { sky: ['#4F7FD9', '#FFD0A8'], far: '#8C90C9', mid: '#6C5A9A', near: '#4B3D78', shape: 'town', things: 'houses', sun: '#FFE08A' },
    { sky: ['#4A2F8F', '#FF9E7A'], far: '#7A4F9E', mid: '#4C3480', near: '#2F2160', shape: 'peaks', things: 'pines', sun: '#FFD36B' },
    { sky: ['#0B1445', '#3C4FA8'], far: '#1D2B70', mid: '#141F58', near: '#0B1340', shape: 'city', things: 'lamps', sun: '#F4F2DC', night: true },
  ];

  const hash = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  function round(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  function disc(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

  function wheel(c, x, r, turn, colour) {
    c.fillStyle = '#1A1F3A'; disc(c, x, -r, r);
    c.fillStyle = colour; disc(c, x, -r, r * 0.62);
    c.strokeStyle = '#1A1F3A'; c.lineWidth = 1.4;
    for (let i = 0; i < 3; i++) {
      const a = turn / r + (i * Math.PI) / 3;
      c.beginPath();
      c.moveTo(x - Math.cos(a) * r * 0.7, -r - Math.sin(a) * r * 0.7);
      c.lineTo(x + Math.cos(a) * r * 0.7, -r + Math.sin(a) * r * 0.7);
      c.stroke();
    }
  }

  const glass = (night) => (night ? '#FFE9A0' : '#CFEBFF');

  function carriage(c, t, w, turn, night) {
    const flat = t.kind === 'maglev', h = 34, y = flat ? -40 : -44;
    c.fillStyle = '#1A1F3A'; c.fillRect(w - 1, -16, 8, 3);
    c.fillStyle = t.body; round(c, 0, y, w, h, [6, 6, 2, 2]);
    c.fillStyle = t.dark; round(c, 2, y - 3, w - 4, 6, 3);
    c.fillStyle = t.trim; c.fillRect(0, y + h - 11, w, 3);
    c.fillStyle = glass(night);
    for (let x = 8; x < w - 12; x += 17) round(c, x, y + 8, 11, 11, 2);
    if (!flat) for (const x of [13, w - 13]) wheel(c, x, 6, turn, '#8B93B5');
  }

  // Draws with the front of the train at x = 0, facing right, rails at y = 0.
  function engine(c, t, turn, night) {
    const win = glass(night);
    if (t.kind === 'steam') {
      c.fillStyle = t.dark; c.fillRect(-88, -20, 86, 7);
      c.fillStyle = t.body; round(c, -58, -46, 50, 28, [4, 13, 13, 4]);
      c.fillStyle = t.dark; round(c, -14, -46, 8, 28, [2, 10, 10, 2]);
      c.fillStyle = t.trim; c.fillRect(-44, -46, 3, 28); c.fillRect(-28, -46, 3, 28);
      c.fillStyle = t.trim; round(c, -41, -53, 11, 9, [6, 6, 0, 0]);
      c.fillStyle = t.dark; c.fillRect(-23, -60, 9, 16); round(c, -26, -64, 15, 6, 2);
      c.fillStyle = t.body; c.fillRect(-88, -58, 31, 40);
      c.fillStyle = t.dark; round(c, -92, -64, 39, 7, [5, 5, 1, 1]);
      c.fillStyle = win; round(c, -81, -52, 17, 14, 2);
      c.fillStyle = '#D42A22'; c.fillRect(-4, -20, 5, 9);
      for (const x of [-73, -50, -28]) wheel(c, x, 10, turn, t.trim);
      wheel(c, -10, 6, turn, t.trim);
      const a = turn / 10;
      c.strokeStyle = '#E8ECFA'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-73 + Math.cos(a) * 5, -10 + Math.sin(a) * 5); c.lineTo(-28 + Math.cos(a) * 5, -10 + Math.sin(a) * 5); c.stroke();
      return 92;
    }
    if (t.kind === 'diesel') {
      c.fillStyle = t.dark; c.fillRect(-86, -19, 87, 7);
      c.fillStyle = t.body; round(c, -58, -42, 54, 24, [3, 6, 0, 0]);
      c.fillStyle = t.dark; for (let i = 0; i < 5; i++) c.fillRect(-46 + i * 7, -37, 3, 12);
      c.fillRect(-20, -52, 6, 11);
      c.fillStyle = t.body; c.fillRect(-86, -58, 30, 40);
      c.fillStyle = t.dark; round(c, -90, -63, 38, 7, 3);
      c.fillStyle = win; round(c, -80, -52, 18, 14, 2);
      c.save(); c.beginPath(); c.rect(-5, -40, 6, 22); c.clip();
      for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? t.body : t.dark; c.fillRect(-6, -42 + i * 5, 8, 5); }
      c.restore();
      for (const x of [-72, -46, -18]) wheel(c, x, 9, turn, '#8B93B5');
      return 90;
    }
    const nose = { electric: 9, express: 42, bullet: 72, maglev: 80 }[t.kind];
    const top = t.kind === 'maglev' ? -42 : -47, base = t.kind === 'maglev' ? -5 : -10;
    const shape = () => {
      c.beginPath(); c.moveTo(-112, base); c.lineTo(-112, top + 4); c.quadraticCurveTo(-112, top, -108, top);
      c.lineTo(-nose, top);
      if (t.kind === 'express') { c.lineTo(-5, base - 13); c.quadraticCurveTo(0, base - 9, 0, base); }
      else if (t.kind === 'electric') { c.quadraticCurveTo(0, top, 0, base - 14); c.lineTo(0, base); }
      else { c.bezierCurveTo(-nose * 0.5, top, -nose * 0.22, base - 13, -1, base - 6); c.lineTo(-1, base); }
      c.closePath();
    };
    c.fillStyle = t.body; shape(); c.fill();
    c.save(); shape(); c.clip();
    c.fillStyle = t.dark; c.fillRect(-112, base - 5, 112, 5);
    c.fillStyle = t.trim; c.fillRect(-112, base - 11, 112, 3);
    if (t.kind === 'electric' || t.kind === 'express') { c.fillStyle = '#FFD21F'; c.fillRect(t.kind === 'express' ? -20 : -7, top, 30, 60); }
    c.fillStyle = t.kind === 'bullet' ? '#22305F' : win;
    if (t.kind === 'electric') round(c, -24, top + 7, 14, 13, 3);
    else { c.beginPath(); c.moveTo(-nose - 6, top + 4); c.lineTo(-nose * 0.86, top + 4); c.lineTo(-nose * 0.5, top + 15); c.lineTo(-nose - 6, top + 15); c.fill(); }
    c.fillStyle = win; for (let x = -106; x < -nose - 20; x += 17) round(c, x, top + 8, 11, 11, 2);
    c.restore();
    if (t.kind === 'maglev') { c.fillStyle = t.trim; c.globalAlpha = 0.75; round(c, -110, -4, 106, 3, 2); c.globalAlpha = 1; }
    else for (const x of [-97, -80, -40, -23]) wheel(c, x, 6, turn, '#8B93B5');
    if (t.kind === 'electric' || t.kind === 'express') {
      c.strokeStyle = '#1A1F3A'; c.lineWidth = 2; c.beginPath(); c.moveTo(-88, top); c.lineTo(-78, top - 9); c.lineTo(-88, top - 17); c.stroke();
    }
    return 113;
  }

  function train(c, t, turn, night, cars = t.cars) {
    const len = engine(c, t, turn, night);
    for (let i = 0; i < cars; i++) {
      c.save(); c.translate(-len - 7 - 81 * (i + 1) + 5, 0); carriage(c, t, 76, turn, night); c.restore();
    }
  }

  function create(canvas) {
    const c = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const S = { mph: 0, shown: 0, place: 0, next: null, tunnel: null, train: TRAINS[0], x: 0, puffs: [], stops: [], shake: 0, time: 0, clear: 0 };
    let W = 400, k = 1;

    function size() {
      const box = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (!box.width || !box.height) return;
      const w = Math.round(box.width * dpr), h = Math.round(box.height * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      k = h / H; W = w / k;
    }

    function ridge(depth, base, colour, shape) {
      const x0 = S.x * depth;
      c.fillStyle = colour;
      if (shape === 'town' || shape === 'city') {
        const step = shape === 'city' ? 26 : 38;
        for (let i = Math.floor(x0 / step) - 1; i * step - x0 < W + step; i++) {
          const h = (shape === 'city' ? 34 : 16) + hash(i) * (shape === 'city' ? 78 : 26), x = i * step - x0;
          c.fillRect(x, base - h, step + 0.6, h + 60);
          if (shape === 'town') { c.beginPath(); c.moveTo(x - 2, base - h); c.lineTo(x + step / 2, base - h - 13); c.lineTo(x + step + 2, base - h); c.fill(); }
          else {
            c.fillStyle = '#FFD97A';
            for (let j = 0; j < 9; j++) if (hash(i * 31 + j) > 0.5) c.fillRect(x + 5 + (j % 3) * 7, base - h + 8 + Math.floor(j / 3) * 11, 3, 4);
            c.fillStyle = colour;
          }
        }
        return;
      }
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W + 8; x += 8) {
        const p = (x + x0) / 100;
        let y;
        if (shape === 'peaks') { const f = p * 0.9, i = Math.floor(f), u = f - i; y = base - 12 - (52 + hash(i) * 30) * (1 - Math.abs(u * 2 - 1)); }
        else y = base - 16 - Math.sin(p * 1.3) * 11 - Math.sin(p * 0.57 + 2) * 13;
        c.lineTo(x, y);
      }
      c.lineTo(W + 8, H); c.fill();
    }

    function things(place) {
      const step = place.things === 'lamps' ? 210 : place.things === 'houses' ? 120 : 74, x0 = S.x * 0.62;
      for (let i = Math.floor(x0 / step) - 1; i * step - x0 < W + step; i++) {
        const x = i * step - x0 + hash(i) * 40, z = 0.8 + hash(i + 9) * 0.6, y = 192;
        if (place.things === 'trees') {
          c.fillStyle = '#6A4A2B'; c.fillRect(x - 2, y - 18 * z, 4, 20 * z);
          c.fillStyle = '#23803D'; disc(c, x, y - 27 * z, 14 * z); c.fillStyle = '#39A256'; disc(c, x - 3, y - 31 * z, 9 * z);
        } else if (place.things === 'pines') {
          c.fillStyle = place.near; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(x - (13 - j * 3) * z, y - j * 11 * z); c.lineTo(x, y - (22 + j * 11) * z); c.lineTo(x + (13 - j * 3) * z, y - j * 11 * z); c.fill(); }
        } else if (place.things === 'huts') {
          const col = ['#E23B30', '#1D5FD1', '#FFFFFF', '#12924F'][Math.floor(hash(i + 4) * 4)];
          c.fillStyle = col; c.fillRect(x - 11, y - 20, 22, 22); c.fillStyle = '#22305F'; c.beginPath(); c.moveTo(x - 14, y - 20); c.lineTo(x, y - 33); c.lineTo(x + 14, y - 20); c.fill();
          c.fillRect(x - 4, y - 13, 8, 15);
        } else if (place.things === 'houses') {
          c.fillStyle = '#B4563F'; c.fillRect(x - 20, y - 28 * z, 40, 30 * z); c.fillStyle = '#3A2C5E'; c.beginPath(); c.moveTo(x - 24, y - 28 * z); c.lineTo(x, y - 46 * z); c.lineTo(x + 24, y - 28 * z); c.fill();
          c.fillStyle = '#FFE08A'; c.fillRect(x - 13, y - 20 * z, 8, 8); c.fillRect(x + 5, y - 20 * z, 8, 8);
        } else {
          c.fillStyle = '#4C5CA8'; c.fillRect(x, y - 52, 3, 54); c.fillStyle = '#FFE9A0'; disc(c, x + 1.5, y - 54, 5); c.globalAlpha = 0.16; disc(c, x + 1.5, y - 54, 20); c.globalAlpha = 1;
        }
      }
    }

    function platform(stop) {
      const x = stop.x - S.x, w = stop.w;
      if (x > W + 20 || x + w < -20) return;
      c.fillStyle = '#C9D0E4'; c.fillRect(x, 186, w, 18); c.fillStyle = '#FFD21F'; c.fillRect(x, 186, w, 3);
      c.fillStyle = '#8791B4'; c.fillRect(x, 197, w, 7);
      if (!stop.name) return;
      c.font = '400 13px "Lato", "Hammersmith One", "Trebuchet MS", sans-serif';
      const tw = c.measureText(stop.name).width + 26;
      for (let sx = x + 60; sx + tw < x + w; sx += Math.max(300, tw + 160)) {
        c.fillStyle = '#5B658C'; c.fillRect(sx + 9, 116, 3, 70); c.fillRect(sx + tw - 12, 116, 3, 70);
        c.fillStyle = '#FFFFFF'; round(c, sx, 98, tw, 24, 3);
        c.fillStyle = '#0C1B5C'; c.textBaseline = 'middle'; c.fillText(stop.name, sx + 13, 111);
      }
    }

    function coalRun() { // Wren's truck, drawn from the rules in coal.js. One of its units is 11 of ours.
      const g = S.coal, U = 11, x0 = Math.max(40, W * 0.18);
      for (const it of g.items) {
        const x = x0 + (it.x - g.x) * U; if (it.gone || x < -20 || x > W + 20) continue;
        if (it.what === 'coal') { c.fillStyle = '#FFD95E'; disc(c, x, RAIL - it.y * U, 6.6); c.fillStyle = '#30333F'; disc(c, x, RAIL - it.y * U, 4.8); }
        else if (it.hit < 1) { c.globalAlpha = 1 - it.hit; c.fillStyle = '#7A5A40'; disc(c, x + it.hit * 90, RAIL - 6 - it.hit * 20, 6.5); c.fillStyle = '#F0D3A3'; disc(c, x + it.hit * 90, RAIL - 6 - it.hit * 20, 4.6); c.globalAlpha = 1; }
      }
      c.save(); c.translate(x0, RAIL - g.y * U); if (!calm.matches) c.rotate(Math.sin(g.bump * 40) * g.bump * 0.3);
      c.fillStyle = '#E0A92E'; c.beginPath(); c.moveTo(-13, -30); c.lineTo(-7, -30); c.lineTo(-4, -11); c.lineTo(-16, -11); c.fill();
      c.fillStyle = '#C98E66'; disc(c, -10, -33, 4.4); c.fillStyle = '#17244F'; c.fillRect(-16, -37.5, 12, 1.6); c.fillRect(-14, -41, 8, 4);
      c.fillStyle = '#8D96A6'; c.fillRect(-8, -23, 20, 1.6); c.fillRect(2, -23, 2, 13); c.fillStyle = '#7D5330'; c.fillRect(9, -18, 8, 7);
      c.fillStyle = '#B83A31'; c.fillRect(-19, -12, 38, 4); for (const x of [-11, 11]) wheel(c, x, 4.6, S.x, '#E2B04A');
      c.restore();
    }

    /* The gem mine, drawn simply. One unit of the rules is U of ours. */
    function mine(dt) {
      const M = S.mine, U = 16, cx = W / 2, floor = 206;
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1C1838'); g.addColorStop(1, '#54405C'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 16; i++) { c.fillStyle = ['#4FD8E8', '#9A5CF0', '#F05C9A', '#4FE0A0'][i % 4]; c.globalAlpha = 0.45; const x = ((i + 0.5) / 16) * W, y = 40 + hash(i) * 110; for (const a of [-0.5, 0, 0.5]) { c.save(); c.translate(x, y); c.rotate(a); c.fillRect(-3, -16 - hash(i + a) * 9, 6, 22); c.restore(); } }
      c.globalAlpha = 1; c.fillStyle = '#3A2C3C'; c.fillRect(0, floor, W, 40); c.fillStyle = '#C9D1E0'; c.fillRect(0, floor, W, 2);
      const spot = (i) => cx + (i - 1) * Math.min(W * 0.3, 130);
      if (M.mode === 'gems' && M.shown) { const [gem, have] = M.shown; if (have === null) rock(cx, 120, 62, gem.colour); else jewel(c, gem, cx, 116, 74, M.spin, have); }
      if (M.mode === 'mine') {
        (M.list || []).forEach((v, i) => { const r = [24, 33, 43][i], on = M.at === i; if (!(on && M.out !== undefined && M.out !== null)) rock(spot(i) + (on && M.shake > 0 ? Math.sin(S.time * 70) * 3 : 0), floor - r * 0.85, r, v.gem.colour, v); if (on) { c.strokeStyle = '#FFD21F'; c.lineWidth = 3; c.beginPath(); c.arc(spot(i), floor - r * 0.85, r + 7, 0, 7); c.stroke(); } });
        M.shake = Math.max(0, M.shake - dt);
        if (M.out) { M.t = Math.min(1, M.t + dt * 3); jewel(c, M.out, spot(M.at), 150 - M.t * 60, 24 + M.t * 26, S.time * 2, M.bright); }
      }
      if (M.mode === 'cart' && M.game) {
        const G = M.game, k = Math.min(U, W / 17);
        for (const it of G.items) { if (it.gone || it.y >= 12.5 || it.hit > 0.3) continue; const x = cx + it.x * k, y = floor - it.y * U - 10; if (it.what === 'gem') jewel(c, M.gems.find((v) => v.id === it.id), x, y, 13, it.spin, true); else rock(x, y, 12); }
        const x = cx + G.x * k + (calm.matches ? 0 : Math.sin(G.bump * 45) * G.bump * 6); c.fillStyle = '#8D5F38'; c.beginPath(); c.moveTo(x - 28, floor - 34); c.lineTo(x + 28, floor - 34); c.lineTo(x + 21, floor - 11); c.lineTo(x - 21, floor - 11); c.fill();
        c.fillStyle = '#B9C1CF'; c.fillRect(x - 30, floor - 36, 60, 4); for (const d of [-13, 13]) wheel(c, x + d, 6, G.x * k, '#B9C1CF'); c.fillStyle = '#FFF'; c.font = '700 13px "Lato", sans-serif'; c.textAlign = 'center'; c.fillText(G.stones, x, floor - 17); c.textAlign = 'left';
      }
      function rock(x, y, r, colour, { cracked, glowing } = {}) {
        c.fillStyle = '#8A8090'; c.beginPath(); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283, q = r * (0.86 + 0.2 * hash(i + r)); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill();
        if (colour) { c.fillStyle = colour; for (let i = 0; i < 6; i++) { const a = hash(i + r) * 6.28, q = r * 0.65 * hash(i * 3 + r); c.save(); c.translate(x + Math.cos(a) * q, y + Math.sin(a) * q); c.rotate(0.785); c.fillRect(-3, -3, 6, 6); c.restore(); } }
        for (const [ink, thick] of glowing ? [['rgba(255,181,46,.45)', 9], ['#3A1E10', 5], ['#FFE08A', 2]] : cracked ? [['#2A1A24', Math.max(2, r / 12)]] : []) { // a mistake cracks it, and the cracks glow when the question is back
          c.strokeStyle = ink; c.lineWidth = thick; c.lineJoin = 'round'; c.beginPath();
          for (const line of [[-0.1, -0.85, 0.1, -0.45, -0.15, -0.1, 0.1, 0.25, -0.05, 0.8], [0.1, -0.45, 0.45, -0.3, 0.7, 0.05], [-0.15, -0.1, -0.5, 0.05, -0.72, 0.35], [0.1, 0.25, 0.4, 0.42, 0.5, 0.7]].slice(0, glowing ? 4 : 3)) for (let i = 0; i < line.length; i += 2) c[i ? 'lineTo' : 'moveTo'](x + line[i] * r, y + line[i + 1] * r);
          c.stroke();
        }
      }
    }

    function frame(dt) {
      size();
      if (S.mine) { S.time += dt; c.setTransform(k, 0, 0, k, 0, 0); mine(dt); return; }
      const pace = calm.matches ? 0.25 : 1;
      S.time += dt;
      S.shown += (S.mph - S.shown) * Math.min(1, dt * (S.mph < S.shown ? 4 : 1.6));
      if (S.shown < 0.3 && !S.mph) S.shown = 0;
      if (S.coal) { S.x += (S.coal.x - S.coalX) * 11; S.coalX = S.coal.x; } else S.x += S.shown * 5.2 * dt * pace;
      S.stops = S.stops.filter((p) => p.x + p.w > S.x - 60);
      if (S.tunnel) {
        S.tunnel.x -= Math.max(700, W * 1.6) * dt;
        if (S.next !== null && S.tunnel.x < 0 && S.tunnel.x + S.tunnel.w > W) { S.place = S.next; S.next = null; }
        if (S.tunnel.x + S.tunnel.w < 0) { if (S.next !== null) { S.place = S.next; S.next = null; } S.tunnel = null; }
      }

      const p = PLACES[S.place];
      c.setTransform(k, 0, 0, k, 0, 0);
      const sky = c.createLinearGradient(0, 0, 0, 170); sky.addColorStop(0, p.sky[0]); sky.addColorStop(1, p.sky[1]);
      c.fillStyle = sky; c.fillRect(0, 0, W, H);
      if (p.night) { c.fillStyle = '#FFFFFF'; for (let i = 0; i < 40; i++) { c.globalAlpha = 0.3 + hash(i) * 0.6; c.fillRect(hash(i + 50) * W, hash(i + 99) * 90, 1.6, 1.6); } c.globalAlpha = 1; }
      c.fillStyle = p.sun; disc(c, W * 0.8, 58, p.night ? 15 : 20);
      if (!p.night) {
        c.fillStyle = '#FFFFFF'; c.globalAlpha = 0.75;
        for (let i = 0; i < 5; i++) { const span = W + 200, x = ((((i * 260 - S.x * 0.04 - S.time * 3) % span) + span) % span) - 100, y = 26 + hash(i) * 44; round(c, x, y, 66, 13, 7); disc(c, x + 24, y + 2, 12); disc(c, x + 41, y + 3, 9); }
        c.globalAlpha = 1;
      }
      if (p.shape === 'sea') {
        c.fillStyle = p.far; c.fillRect(0, 134, W, 60); c.fillStyle = '#FFFFFF';
        for (let i = 0; i < 4; i++) { const span = W + 160, x = ((((i * 230 - S.x * 0.1) % span) + span) % span) - 60, y = 140 + i * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 24); c.lineTo(x + 15, y); c.fill(); c.fillRect(x - 9, y + 1, 26, 4); }
        ridge(0.35, 196, p.mid, 'hills');
      } else {
        ridge(0.14, p.shape === 'city' ? 170 : 164, p.far, p.shape);
        ridge(0.34, 190, p.mid, p.shape === 'city' ? 'city' : 'hills');
      }
      c.fillStyle = p.near; c.fillRect(0, 186, W, 60);
      things(p);
      S.stops.forEach(platform);

      // Track
      c.fillStyle = p.night ? '#2A3260' : '#8D8478'; c.fillRect(0, RAIL - 1, W, 13);
      c.fillStyle = p.night ? '#151B40' : '#5B4B3E';
      for (let x = -((S.x) % 16); x < W; x += 16) c.fillRect(x, RAIL + 2, 9, 5);
      c.fillStyle = '#E3E8F5'; c.fillRect(0, RAIL, W, 2.4);
      c.fillStyle = p.near; c.fillRect(0, RAIL + 12, W, 40);

      // Train
      const jolt = calm.matches ? 0 : Math.sin(S.time * 38) * Math.min(0.9, S.shown / 130) + (S.shake > 0 ? Math.sin(S.time * 70) * 2.4 * S.shake : 0);
      S.shake = Math.max(0, S.shake - dt * 2.2);
      const front = Math.min(W * 0.58, W - 60) + (calm.matches ? 0 : Math.min(W * 0.1, S.shown * 0.4));
      const float = S.train.kind === 'maglev' ? 4 + Math.sin(S.time * 3) * 1.2 : 0;
      if (p.night) { const g = c.createLinearGradient(front, 0, front + 170, 0); g.addColorStop(0, 'rgba(255,236,160,.6)'); g.addColorStop(1, 'rgba(255,236,160,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(front, 176); c.lineTo(front + 170, 150); c.lineTo(front + 170, RAIL + 8); c.lineTo(front, 188); c.fill(); }
      if (S.coal) coalRun(); else { c.save(); c.translate(front, RAIL + jolt * 0.5 - float); train(c, S.train, S.x, p.night, S.train.cars + (W > 600 ? 2 : 0)); c.restore(); }

      if (S.train.kind === 'steam' && !S.coal) {
        S.clear -= dt * (0.6 + S.shown / 16);
        if (S.clear < 0) { S.clear = 1; S.puffs.push({ x: front - 18, y: RAIL - 66, r: 4, life: 1 }); }
        c.fillStyle = '#FFFFFF';
        for (const f of S.puffs) { f.life -= dt * 0.75; f.r += dt * 13; f.y -= dt * 20; f.x -= dt * (S.shown * 2.2 + 6); if (f.life > 0) { c.globalAlpha = f.life * 0.75; disc(c, f.x, f.y, f.r); } }
        c.globalAlpha = 1; S.puffs = S.puffs.filter((f) => f.life > 0);
      } else S.puffs.length = 0;

      if (S.block != null) { // the thing on the line, or the steam where it was
        const x = front + 26 + (W - front) * (1 - S.block); c.fillStyle = '#7B7A86'; disc(c, x, RAIL - 11, 13); disc(c, x + 17, RAIL - 9, 11); c.fillStyle = '#A19C9C'; disc(c, x + 8, RAIL - 25, 11);
      }
      if (S.bang > 0) { S.bang -= dt * 2; c.fillStyle = '#FFFFFF'; c.globalAlpha = Math.max(0, S.bang); disc(c, front + 60, RAIL - 18, 20 + (1 - S.bang) * 40); c.globalAlpha = 1; }

      if (S.shown > 85 && !calm.matches) {
        c.strokeStyle = '#FFFFFF'; c.lineWidth = 1.6; c.globalAlpha = Math.min(0.5, (S.shown - 85) / 80);
        for (let i = 0; i < 9; i++) { const span = W + 200, x = span - ((S.x * (2 + hash(i)) + i * 190) % span) - 100, y = 84 + hash(i + 3) * 108; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 + hash(i) * 60, y); c.stroke(); }
        c.globalAlpha = 1;
      }
      if (S.tunnel) { c.fillStyle = '#10173F'; c.fillRect(S.tunnel.x, 0, S.tunnel.w, H); c.fillStyle = '#8791B4'; c.fillRect(S.tunnel.x - 14, 0, 14, H); c.fillRect(S.tunnel.x + S.tunnel.w, 0, 14, H); }
    }

    return {
      frame,
      get speed() { return S.shown; },
      setSpeed(mph) { S.mph = mph; },
      setTrain(id) { S.train = TRAINS.find((t) => t.id === id) || TRAINS[0]; },
      setPlace(i) { S.place = i; S.next = null; S.tunnel = null; },
      goTo(i) { if (i === S.place) return; S.next = i; S.tunnel = { x: W + 20, w: W * 1.9 }; },
      brake() { S.shake = 1; },
      block() { S.block = 0; }, approach(u) { S.block = u; }, blast() { S.block = null; S.bang = 1; }, shove() { S.block = null; },
      pacing() {}, setMode(mode) { S.mine = ['mine', 'cart', 'gems'].includes(mode) ? { mode, at: -1, shake: 0, spin: 0.4, t: 0 } : null; if (mode !== 'clear') S.block = null; if (mode !== 'coal') S.coal = null; }, setPower() {}, openStation() {}, setTalking() {}, // only the 3D scene shows these
      coal(game) { S.coal = game; S.coalX = game.x; S.puffs.length = 0; }, spill() { S.shake = 0.6; },
      rocks(list) { S.mine.list = list.slice(); }, choose(i) { S.mine.at = i; S.mine.out = null; }, strike(bright) { const M = S.mine; if (bright === null) M.shake = 0.4; else Object.assign(M, { out: M.list[M.at].gem, bright, t: 0 }); },
      cart(game, gems) { S.mine.game = game; S.mine.gems = gems; }, bump() {}, aimX(px) { return (px / canvas.clientWidth - 0.5) * W / Math.min(16, W / 17); },
      exhibit(gem, bright) { S.mine.shown = [gem, bright]; }, turnGem(dx) { S.mine.spin += dx; },
      atPlatform(name) { size(); S.stops = [{ x: S.x - 40, w: W + 260, name }]; S.mph = 0; S.shown = 0; },
      passStation(name) { S.stops.push({ x: S.x + W + 40, w: 420, name }); },
    };
  }

  // A cut stone seen from above: a ring of facets round a flat top.
  function jewel(c, gem, x, y, r, turn, bright) {
    c.save(); c.translate(x, y); c.fillStyle = gem.colour; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = r / 30;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.2832, b = a + 0.7854, p = (t, q) => [Math.cos(t) * q, Math.sin(t) * q * 0.92];
      c.beginPath(); c.moveTo(...p(a, r)); c.lineTo(...p(b, r)); c.lineTo(...p(b, r * 0.55)); c.lineTo(...p(a, r * 0.55)); c.closePath(); c.fillStyle = gem.colour; c.fill();
      const l = Math.sin(a * 3 + turn * 2); c.fillStyle = l > 0 ? `rgba(255,255,255,${l * (bright ? 0.75 : 0.45)})` : `rgba(10,10,50,${-l * 0.4})`; c.fill(); c.stroke();
    }
    c.fillStyle = gem.colour; c.beginPath(); for (let i = 0; i < 8; i++) c.lineTo(Math.cos((i / 8) * 6.2832) * r * 0.55, Math.sin((i / 8) * 6.2832) * r * 0.55 * 0.92); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fill();
    c.restore();
  }
  function gemPicture(canvas, gem, bright) {
    const dpr = Math.min(2, devicePixelRatio || 1), w = canvas.clientWidth || 60, h = canvas.clientHeight || 60; canvas.width = w * dpr; canvas.height = h * dpr;
    const c = canvas.getContext('2d'); c.scale(dpr, dpr); jewel(c, gem, w / 2, h / 2, Math.min(w, h) * 0.42, 0.4, bright);
  }

  // A still picture of one train, for the shed.
  function portrait(canvas, t, cars = 3) {
    const dpr = Math.min(2, devicePixelRatio || 1), w = canvas.clientWidth || 200, h = canvas.clientHeight || 70;
    canvas.width = w * dpr; canvas.height = h * dpr;
    const c = canvas.getContext('2d'), s = (h * dpr) / 76;
    c.scale(s, s); c.translate((w * dpr) / s - 10, 70);
    train(c, t, 0, false, cars);
  }

  window.Scene = { create, portrait, gem: gemPicture, TRAINS };
})();
