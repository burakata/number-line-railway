/* The coal run: a short game a child earns by answering well. Wren rides a hand
   truck, jumps logs and picks up coal. Nobody can lose: a log only spills coal.
   Distances are in the 3D scene's units and the truck is always at 0.
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';

  const SPEED = 10, JUMP = 11.5, GRAVITY = 27, GAP = 15, NEEDED = 5;
  const SPILL = 3, SAFE = 1.1; // coal lost to a log, and seconds before another log counts

  // Seconds of play earned by a set of questions. None for fewer than 5 right.
  const earned = (right) => (right < NEEDED ? 0 : Math.min(25, 10 + Math.round(right * 0.75)));

  // Each stretch of line: coal to roll through, a log with coal over it, or coal up high.
  const STRETCH = {
    low: [['coal', 0, 0.9], ['coal', 1.7, 0.9], ['coal', 3.4, 0.9]],
    log: [['coal', 1, 2.7], ['log', 2.7, 0], ['coal', 2.7, 3.2], ['coal', 4.4, 2.7]],
    high: [['coal', 1, 2.9], ['coal', 2.7, 3.2], ['coal', 4.4, 2.9]],
  };

  function create(seconds, r = Math.random) {
    const S = { x: 0, y: 0, vy: 0, left: seconds, coal: 0, items: [], safe: 0, bump: 0, over: false, wants: 0 };
    const end = seconds * SPEED - 6; // nothing new right at the finish
    for (let x = 20, i = 0, last = ''; x < end; x += GAP, i++) {
      let kind = i === 0 ? 'low' : i === 1 ? 'log' : ['log', 'log', 'low', 'high'][Math.floor(r() * 4)];
      if (kind === last && kind !== 'log') kind = 'log';
      last = kind;
      for (const [what, dx, y] of STRETCH[kind]) S.items.push({ what, x: x + dx, y, gone: false, hit: 0 });
    }

    return Object.assign(S, {
      // A tap just before landing still counts, so the jump never feels ignored.
      jump() { S.wants = 0.16; },
      // Returns what happened: 'jump', 'coal' and 'log'.
      tick(dt) {
        const events = [];
        for (let left = dt; left > 0 && !S.over; left -= 1 / 120) step(Math.min(left, 1 / 120), events); // the same on slow and fast screens
        return events;
      },
    });

    function step(dt, events) {
      S.x += SPEED * dt; S.left -= dt; S.safe = Math.max(0, S.safe - dt); S.bump = Math.max(0, S.bump - dt);
      if (S.wants > 0) { S.wants -= dt; if (S.y === 0) { S.vy = JUMP; S.wants = 0; events.push('jump'); } }
      if (S.y > 0 || S.vy > 0) { S.vy -= GRAVITY * dt; S.y += S.vy * dt; if (S.y <= 0) { S.y = 0; S.vy = 0; } }
      for (const it of S.items) {
        if (it.hit) { it.hit += dt; continue; }
        if (it.gone) continue;
        const dx = it.x - S.x;
        if (it.what === 'coal' && Math.abs(dx) < 1.3 && Math.abs(it.y - (S.y + 1.4)) < 1.5) { it.gone = true; S.coal++; events.push('coal'); }
        else if (it.what === 'log' && Math.abs(dx) < 1 && S.y < 0.8 && !S.safe) { it.hit = dt; S.safe = SAFE; S.bump = 0.5; S.coal = Math.max(0, S.coal - SPILL); events.push('log'); }
      }
      if (S.left <= 0) { S.left = 0; S.over = true; }
    }
  }

  const api = { create, earned, NEEDED, SPEED };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CoalRun = api;
})(typeof window !== 'undefined' ? window : globalThis);
