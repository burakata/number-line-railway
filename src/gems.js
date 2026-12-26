/* The gem mine. Three rocks wait in the wall: a bigger rock holds a harder question
   and a rarer stone. A glowing one holds a question that was missed before. Afterwards the stones that came loose fall from the roof and are
   caught in a cart. Nothing is ever taken away from the cabinet.
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';

  const SIZES = ['Small', 'Medium', 'Big'];
  // size: the rock it is found in. colour is for the words and flat pictures; the 3D cut is in scene3d/gem.js.
  const GEMS = [
    { id: 'quartz', name: 'Quartz', size: 0, colour: '#DDE8F2', facts: [
      'Most of the sand on many beaches is tiny bits of quartz.',
      'People in ancient Greece thought clear quartz was ice, frozen so hard that it would never melt.',
      'Purple quartz has its own name, amethyst. That is in this mine too.'] },
    { id: 'amber', name: 'Amber', size: 0, colour: '#F0A01E', facts: [
      'Amber is not a rock. It is sticky tree resin that went hard over millions of years. Look for the ant.',
      'Rub amber on wool and it can pick up tiny bits of paper.',
      'The word electricity comes from the Greek word for amber.'] },
    { id: 'agate', name: 'Agate', size: 0, colour: '#E08A5A', facts: [
      'Agate grows in stripes, one thin layer at a time.',
      'Many agates grow inside old bubbles in lava that has gone cold and hard.',
      'Look at the middle. The last crystals often grow there, pointing inwards.'] },
    { id: 'fluorite', name: 'Fluorite', size: 0, colour: '#7FD0B4', facts: [
      'Fluorite often grows in cubes. A striped kind called Blue John comes from Derbyshire.',
      'Some fluorite glows blue under ultraviolet light.',
      'The word fluorescent, for things that glow, comes from fluorite.'] },
    { id: 'amethyst', name: 'Amethyst', size: 1, colour: '#9A5BE0', facts: [
      'Amethyst is purple quartz. A little iron helps to give it the colour.',
      'Heat can turn amethyst yellow. Then it is called citrine.',
      'One famous hollow rock full of amethyst is over 3 metres tall.'] },
    { id: 'garnet', name: 'Garnet', size: 1, colour: '#B3202E', facts: [
      'Garnet crystals often grow with 12 flat faces, all the same shape.',
      'Garnet is not always red. Some are green or orange.',
      'The name may come from pomegranate, because the seeds look like little garnets.'] },
    { id: 'peridot', name: 'Peridot', size: 1, colour: '#A4D23A', facts: [
      'Some peridot has come to Earth from space, inside meteorites.',
      'Peridot is always a kind of green.',
      'Peridot forms deep under the ground. Volcanoes can carry it up.'] },
    { id: 'opal', name: 'Opal', size: 1, colour: '#CFE6EE', facts: [
      'Opal is packed with tiny balls, far too small to see. They split light into colours.',
      'There is a little water locked inside opal.',
      'A lot of the world’s opal comes from Australia.'] },
    { id: 'emerald', name: 'Emerald', size: 2, colour: '#14A866', facts: [
      'Most emeralds have tiny cracks and specks inside. Jewellers call them the garden.',
      'Emerald and pale blue aquamarine are the same mineral. It is called beryl.',
      'People in Egypt dug for emeralds more than 2,000 years ago.'] },
    { id: 'sapphire', name: 'Sapphire', size: 2, colour: '#2B5BE0', facts: [
      'Sapphires can be blue, pink, yellow or green.',
      'Sapphire is so hard that very few things can scratch it. Diamond can.',
      'Clear sapphire made by people is used for windows in spacecraft.'] },
    { id: 'ruby', name: 'Ruby', size: 2, colour: '#E0163F', facts: [
      'Ruby and sapphire are the same mineral. A little chromium turns it red.',
      'Some rubies glow red under ultraviolet light.',
      'The first laser, in 1960, was made with a ruby.'] },
    { id: 'diamond', name: 'Diamond', size: 2, colour: '#EAF4FF', facts: [
      'Diamond is made of carbon, just like the graphite in your pencil. It is the hardest natural stone.',
      'Diamonds form about 150 kilometres under the ground or deeper. Rare volcanoes bring them up.',
      'Some diamonds are billions of years old. That is much older than the dinosaurs.'] },
  ];
  // The first find gives one fact, the third a second one and the sixth the last. next: how many more finds until another.
  const FINDS = [1, 3, 6];
  const byId = (id) => GEMS.find((g) => g.id === id);
  const known = (n) => FINDS.filter((f) => n >= f).length;
  const next = (n) => { const f = FINDS.find((v) => n < v); return f ? f - n : 0; };
  const MILES = [6, 10, 16];
  // Shining stones are for getting it right, not for being quick.
  const shines = (streak, putRight) => putRight || streak % 3 === 0;
  const pick = (r, a) => a[Math.floor(r() * a.length)];

  /* The wall of rocks. topics: stations to ask about, the last one being where the child is now.
     make(station, stage) gives a question. have: what is already in the cabinet.
     related(question): the same fact in another form, for when a missed one has been put right.
     old: questions missed on earlier days that are due to come back. */
  function createMine({ topics, make, have = {}, r = Math.random, even = false, related = () => null, old = [] }) {
    const recent = [], again = [], waiting = [...old], mine = new Set(Object.keys(have));
    let picks = 0, made = 0, last = null, extra = mine.size > 0; // extra: this visit still has a new stone to bring
    let rest = 0; // the pick from which another old question may come
    const slots = [0, 1, 2].map((size) => fill(size));
    settle();

    function question(size) {
      let q;
      const others = topics.filter((n) => n !== last), from = others.length ? others : topics;
      for (let i = 0; i < 20; i++) {
        const n = !even && r() < 0.5 ? topics[topics.length - 1] : pick(r, from);
        q = make(n, size); last = n;
        if (!recent.includes(q.key)) break;
      }
      recent.push(q.key); if (recent.length > 9) recent.shift();
      return q;
    }
    // New stones come slowly, so there is a reason to come back: the first two of each size turn up at once,
    // after that one new stone a visit, somewhere among the first rocks to be replaced.
    function gem(size, not) {
      const all = GEMS.filter((g) => g.size === size), missing = all.filter((g) => !mine.has(g.id)), old = all.filter((g) => mine.has(g.id));
      if (old.length < 2) return pick(r, missing);
      if (extra && missing.length && picks && (picks >= 5 || r() < 0.3)) { extra = false; return pick(r, missing); }
      return pick(r, old.filter((g) => g.id !== not));
    }
    function fill(size, not) { return { id: ++made, size, gem: gem(size, not), q: question(size) }; }
    /* A rock cracks as soon as its question is missed. That question comes back in a rock of the same size, two picks later, and the
       cracks of that rock glow. One glows at a time,
       until it is chosen. Those of this visit go first, then those of earlier days, with two picks in between.
       The other form of a fact comes back in an ordinary rock: it is a second go, and its stone does not shine for it. */
    function settle() {
      if (!slots.some((s) => s.glowing)) {
        const i = again.findIndex(({ at, q }) => at <= picks && !q.related);
        if (i >= 0) { const { size, q } = again.splice(i, 1)[0]; light(size, { ...q, repeat: true }); } else if (picks >= rest && waiting.length) { const q = waiting.shift(); light(q.stage, q); }
      }
      for (let i = again.length - 1; i >= 0; i--) {
        const { at, size, q } = again[i];
        if (at > picks || !q.related || slots[size].glowing || slots[size].q.related) continue; // another form never takes the place of a missed one, nor of another
        again.splice(i, 1); slots[size].q = { ...q, repeat: true };
      }
    }
    function light(size, q) {
      const s = slots[size]; if (s.q.related) again.push({ at: picks, size, q: s.q }); // it has its turn afterwards
      s.q = q; s.glowing = true; recent.push(q.key);
    }
    return {
      slots,
      // The stone comes out and a new rock takes its place. bright: found shining.
      took(i, bright) {
        const { gem: g, size, q, glowing } = slots[i], other = q.repeat && !q.related && related(q), found = { id: g.id, bright, isNew: !mine.has(g.id), miles: MILES[size] + (bright ? 2 : 0) };
        mine.add(g.id); picks++; if (glowing) rest = picks + 2; slots[i] = fill(size, g.id); if (other) again.push({ at: picks + 2, size, q: other }); settle();
        return found;
      },
      // The stone is still in there: the same rock, with another question.
      missed(i) {
        const s = slots[i];
        picks++; if (s.glowing) rest = picks + 2; if (!s.q.repeat) again.push({ at: picks + 2, size: s.size, q: s.q });
        s.q = question(s.size); s.glowing = false; s.cracked = true; settle();
      },
    };
  }

  /* ----- Catching stones in the cart. Units are the 3D scene's; the floor is at 0. ----- */
  const HALF = 6.5, TOP = 12.5, FALL = 6.4, SPEED = 15, REACH = 1.75, LOST = 2;
  function createCart(seconds, kinds, r = Math.random) {
    const S = { x: 0, want: null, push: 0, vx: 0, left: seconds, stones: 0, caught: {}, bag: [], items: [], safe: 0, bump: 0, over: false };
    const drop = (TOP - 1.6) / FALL;
    let x = 0;
    // One stone after another, each within easy reach of the last. A rock often follows a stone down, so standing still does not work.
    for (let t = 0.7, i = 0; t < seconds - drop - 0.2; t += Math.max(0.88, 1.12 - i * 0.012), i++) {
      const far = 2.8 + r() * 4.4, side = r() < 0.5 ? -1 : 1;
      x = Math.abs(x + far * side) <= HALF ? x + far * side : x - far * side;
      x = Math.max(-HALF, Math.min(HALF, x));
      S.items.push({ what: 'gem', id: kinds[i % kinds.length], x, at: t, y: TOP, spin: r() * 6, gone: false, hit: 0 });
      if (i > 1 && r() < 0.6) S.items.push({ what: 'rock', x, at: t + 0.6, y: TOP, spin: r() * 6, gone: false, hit: 0 });
    }
    let time = 0;
    return Object.assign(S, {
      HALF,
      // Returns what happened: 'gem' and 'rock'.
      tick(dt) {
        const events = [];
        for (let left = dt; left > 0 && !S.over; left -= 1 / 120) step(Math.min(left, 1 / 120), events);
        return events;
      },
    });
    function step(dt, events) {
      time += dt; S.left -= dt; S.safe = Math.max(0, S.safe - dt); S.bump = Math.max(0, S.bump - dt);
      const before = S.x;
      if (S.push) S.x += S.push * SPEED * dt;
      else if (S.want !== null) { const d = S.want - S.x, most = SPEED * 1.6 * dt; S.x += Math.max(-most, Math.min(most, d)); }
      S.x = Math.max(-HALF - 0.6, Math.min(HALF + 0.6, S.x)); S.vx = (S.x - before) / dt;
      for (const it of S.items) {
        if (it.hit) { it.hit += dt; continue; }
        if (it.gone || time < it.at) continue;
        it.y = TOP - (time - it.at) * FALL;
        const near = Math.abs(it.x - S.x) < REACH;
        if (it.y < 1.9 && it.y > 0.9 && near) {
          if (it.what === 'gem') { it.gone = true; S.stones++; S.caught[it.id] = (S.caught[it.id] || 0) + 1; S.bag.push(it.id); events.push('gem'); }
          else if (!S.safe) { it.hit = dt; S.safe = 0.8; S.bump = 0.5; for (let i = 0; i < LOST && S.bag.length; i++) { S.caught[S.bag.pop()]--; S.stones--; } events.push('rock'); }
        } else if (it.y < 0.3) it.hit = dt; // breaks on the floor
      }
      if (S.left <= 0) { S.left = 0; S.over = true; }
    }
  }

  const api = { GEMS, SIZES, byId, known, next, shines, createMine, createCart, HALF, TOP };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Gems = api;
})(typeof window !== 'undefined' ? window : globalThis);
