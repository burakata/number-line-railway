/* What the player knows, kept between days. A times table fact is remembered by itself
   (7 × 8 and 8 × 7 are one fact). Everything else is remembered as a skill: a topic at
   a stage, so a new question of the same kind comes back rather than the same words.
   A mistake returns the next day, then after 2, 4, 8 and 16 days while it stays right.
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';
  const { STATIONS, YEARS, STAGES, TOP, make, fmt } = typeof require === 'function' ? require('./questions.js') : root.Questions;

  const GAPS = [1, 2, 4, 8, 16]; // days to wait in each box
  const KEEP = 60; // days of history
  const LENGTH = 24, LEG = 8; // Today's train: three legs of eight questions

  const fresh = () => ({ facts: {}, topics: {}, days: {} });
  // Whole days on the player's own calendar, so "tomorrow" starts at midnight where they are.
  const dayOf = (date = new Date()) => Math.floor((date - date.getTimezoneOffset() * 60000) / 864e5);

  const small = (n) => Number.isInteger(n) && n >= 2 && n <= 12;
  function keyOf(q) {
    if (q.memory) return q.memory; // brought back on purpose: credit what it was brought back for
    const s = q.text.replace(/,/g, '');
    let m;
    if ((m = s.match(/^(\d+) × (\d+) = □$/)) && small(+m[1]) && small(+m[2])) return `x${Math.min(m[1], m[2])}x${Math.max(m[1], m[2])}`;
    if ((m = s.match(/^(\d+) ÷ (\d+) = □$/)) && small(+m[2]) && small(q.answer)) return `d${m[1]}/${m[2]}`;
    if (((m = s.match(/^□ × (\d+) = (\d+)$/)) || (m = s.match(/^(\d+) × □ = (\d+)$/))) && small(+m[1]) && small(q.answer)) return `d${m[2]}/${m[1]}`;
    if ((m = s.match(/^(\d+) ÷ □ = (\d+)$/)) && small(+m[2]) && small(q.answer)) return `d${m[1]}/${m[2]}`;
    return q.station === null || q.station === undefined ? null : `s:${STATIONS[q.station].id}:${q.stage}`;
  }

  // The year (0 to 5) in which a fact is first taught.
  const TAUGHT = { 2: 1, 5: 1, 10: 1, 3: 2, 4: 2, 8: 2, 6: 3, 7: 3, 9: 3, 11: 3, 12: 3 };
  const byId = Object.fromEntries(STATIONS.map((s) => [s.id, s]));
  const pair = (key) => { // the two numbers multiplied in a times or division fact
    if (key[0] === 'x') return key.slice(1).split('x').map(Number);
    const [n, d] = key.slice(1).split('/').map(Number);
    return [d, n / d];
  };
  const isSkill = (key) => key.startsWith('s:');
  function yearOf(key) {
    if (isSkill(key)) return byId[key.split(':')[1]] ? byId[key.split(':')[1]].year : Infinity;
    return Math.min(...pair(key).map((n) => TAUGHT[n]));
  }

  // A question that tests a remembered fact or skill.
  function ask(key, r = Math.random) {
    if (isSkill(key)) { const [, id, stage] = key.split(':'); return { ...make(byId[id], +stage, r), memory: key }; }
    const [a, b] = pair(key), home = (kind) => STATIONS.find((s) => s.id === kind);
    const divide = key[0] === 'd', year = yearOf(key);
    const station = home(divide ? (year === 2 ? 'd348' : year === 1 ? 't2510' : 'd12') : { 1: 't2510', 2: 't348', 3: [a, b].some((n) => [6, 7, 9].includes(n)) ? 't679' : 't1112' }[year]);
    const [m, n] = r() < 0.5 ? [a, b] : [b, a];
    const text = divide ? `${fmt(a * b)} ÷ ${a} = □` : `${m} × ${n} = □`, answer = divide ? b : a * b;
    return { text, answer, station: station.n, stage: 1, full: text.replace('□', fmt(answer)), key: station.id + text };
  }

  /* Take note of one answer. sure: false when it was picked from four and could be a guess.
     Results are kept as digits, oldest first: 2 quick, 1 right but slow, 0 wrong. */
  function record(know, { question, ok, secs, pace, day, sure = true }) {
    const D = know.days[day] = know.days[day] || { asked: 0, right: 0 };
    D.asked++; if (ok) D.right++;
    for (const d of Object.keys(know.days)) if (+d <= day - KEEP) delete know.days[d];
    if (question.repeat && ok) return; // the answer was on screen a moment ago
    const mark = !ok ? '0' : sure && secs <= pace ? '2' : '1';
    if (question.station !== null && question.station !== undefined) {
      const id = STATIONS[question.station].id, T = know.topics[id] = know.topics[id] || { r: '' };
      T.r = (T.r + mark).slice(-12); T.day = day;
    }
    const key = keyOf(question);
    if (!key) return;
    const F = know.facts[key] = know.facts[key] || { r: '' };
    F.r = (F.r + mark).slice(-6);
    if (!ok) { F.box = 0; F.due = day + GAPS[0]; }
    else if (F.due !== undefined && F.due <= day) { // right on the day it came back
      if (F.box === GAPS.length - 1 && mark === '2') { delete F.box; delete F.due; } // learned
      else { F.box = Math.min(F.box + 1, GAPS.length - 1); F.due = day + GAPS[F.box]; }
    }
  }

  // Facts and skills to bring back by this day: longest waiting first, then the shakiest.
  const due = (know, day, year = 5) => Object.keys(know.facts)
    .filter((k) => know.facts[k].due <= day && yearOf(k) <= year)
    .sort((a, b) => know.facts[a].due - know.facts[b].due || know.facts[a].box - know.facts[b].box);

  // new, tricky (missed and not yet right on a later day), quick (twice running) or, in between, slow
  function state(F) {
    if (!F || !F.r) return 'new';
    if (F.box === 0) return 'tricky';
    return /22$/.test(F.r) ? 'quick' : 'slow';
  }

  function topicState(T, pace) {
    if (!T || !T.r) return 'new';
    if (T.r.length < 5) return 'started';
    const right = T.r.replace(/0/g, '').length / T.r.length, quick = T.r.replace(/[01]/g, '').length / T.r.length;
    return right < 0.7 ? 'tricky' : right >= 0.85 && quick >= 0.6 ? 'quick' : 'slow';
  }

  /* Today's train. Leg 1 brings back what was missed on earlier days, leg 2 moves on along
     the line with a tip first, leg 3 mixes everything met so far. A question missed on the
     way returns three later. from: how many were already answered today. */
  function createDaily(know, { day, year, ladder, from = 0 }, r = Math.random) {
    const waiting = due(know, day, year), again = [], recent = [];
    let at = from, met = -1;
    const pick = (list) => list[Math.floor(r() * list.length)];

    function mix() {
      const here = Math.floor(ladder.rung / STAGES), stage = ladder.rung % STAGES;
      const slow = Object.keys(know.facts).filter((k) => !isSkill(k) && yearOf(k) <= year && state(know.facts[k]) === 'slow' && know.facts[k].due === undefined);
      if (slow.length && r() < 0.35) return ask(pick(slow), r);
      let from = STATIONS.filter((s) => s.year <= year && (s.year === year && s.n < here || know.topics[s.id]));
      if (!from.length) from = STATIONS.filter((s) => s.year === year - 1);
      if (!from.length) from = [STATIONS[here]];
      const weight = (s) => { const T = know.topics[s.id]; return T ? 1 + 4 * (T.r.replace(/[^0]/g, '').length / T.r.length) + (s.year === year ? 1 : 0) : 1; };
      let left = r() * from.reduce((sum, s) => sum + weight(s), 0), s = from[0];
      for (const x of from) { s = x; left -= weight(x); if (left <= 0) break; }
      return make(s, s.n === here ? Math.floor(r() * (stage + 1)) : s.n > here ? 0 : Math.floor(r() * STAGES), r);
    }

    function fresh(gen) { // not one of the last few
      let q;
      for (let i = 0; i < 12; i++) { q = gen(); if (!recent.includes(q.key)) break; }
      recent.push(q.key); if (recent.length > 8) recent.shift();
      return q;
    }

    return {
      length: LENGTH, legs: LENGTH / LEG,
      get at() { return at; },
      get waiting() { return waiting.length; },
      leg: (n) => Math.floor(n / LEG),
      missed(question) { if (!question.repeat) again.push({ at: at + 3, question }); },
      next() {
        at++;
        if (again.length && again[0].at <= at) return { ...again.shift().question, repeat: true, kind: 'again' };
        const leg = Math.floor((at - 1) / LEG);
        if (leg !== 1 && waiting.length) { const key = waiting.shift(), q = ask(key, r); recent.push(q.key); return { ...q, kind: 'back' }; }
        if (leg === 1) {
          const n = Math.floor(ladder.rung / STAGES), q = fresh(() => make(STATIONS[n], ladder.rung % STAGES, r)), tip = n !== met;
          met = n;
          return { ...q, kind: 'new', showTip: tip };
        }
        return { ...fresh(mix), kind: 'mix' };
      },
    };
  }

  /* For the grown-ups' page. */
  function report(know, day, year) {
    const say = (k) => { const [a, b] = pair(k); return k[0] === 'x' ? `${a} × ${b}` : `${fmt(a * b)} ÷ ${a}`; };
    const answer = (k) => { const [a, b] = pair(k); return k[0] === 'x' ? a * b : b; };
    const mistakes = (k) => know.facts[k].r.replace(/[^0]/g, '').length;
    const keys = Object.keys(know.facts), tricky = keys.filter((k) => state(know.facts[k]) === 'tricky').sort((a, b) => mistakes(b) - mistakes(a) || know.facts[b].due - know.facts[a].due);
    const facts = tricky.filter((k) => !isSkill(k)), skills = tricky.filter(isSkill);
    // The table that turns up in the most tricky facts. The easy ones are named only if nothing else fits.
    const count = {};
    for (const k of facts) for (const n of new Set(pair(k))) count[n] = (count[n] || 0) + (TAUGHT[n] === 1 ? 0.5 : 1);
    const [table, times] = Object.entries(count).sort((a, b) => b[1] - a[1] || b[0] - a[0])[0] || [];
    const slow = keys.filter((k) => !isSkill(k) && state(know.facts[k]) === 'slow' && (know.facts[k].box !== undefined || know.facts[k].r.endsWith('1')));
    const days = Array.from({ length: 14 }, (_, i) => { const d = day - 13 + i; return { day: d, asked: 0, right: 0, ...know.days[d] }; });
    return {
      played: keys.length > 0 || Object.keys(know.days).length > 0,
      table: times >= 2 ? +table : null,
      skill: skills.length ? byId[skills[0].split(':')[1]] : null,
      home: [...facts, ...slow].slice(0, 3).map((k) => ({ text: say(k), answer: answer(k) })),
      days, tomorrow: due(know, day + 1, year).length,
      cell: (a, b) => state(know.facts[`x${Math.min(a, b)}x${Math.max(a, b)}`]),
      topics: STATIONS.filter((s) => s.year === year || know.topics[s.id]).map((s) => ({ station: s, state: topicState(know.topics[s.id], s.pace) })),
    };
  }

  const api = { GAPS, LENGTH, LEG, fresh, dayOf, keyOf, yearOf, ask, record, due, state, topicState, createDaily, report };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Memory = api;
})(typeof self !== 'undefined' ? self : this);
