/* What the player knows, kept between days. A times table fact is remembered by itself
   (7 × 8 and 8 × 7 are one fact). Everything else is remembered as a skill: a topic at
   a stage, so a new question of the same kind comes back rather than the same words.
   A mistake returns the next day, then after 2, 4, 8 and 16 days while it stays right.
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';
  const { STATIONS, YEARS, STAGES, make, fmt, timesTip, divideTip } = typeof require === 'function' ? require('./questions.js') : root.Questions;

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
    return { text, answer, tip: divide ? divideTip(a * b, a) : timesTip(a, b), station: station.n, stage: 1, full: text.replace('□', fmt(answer)), key: station.id + text };
  }

  /* The same numbers asked another way: 7 × 8, 56 ÷ 7 and 7 × □ = 56 belong together. For the times table and
     division topics of Years 3 and 4, else null (90 ÷ 10 is also asked about tenths, where the digits are the point).
     It counts as a second go (repeat): the numbers were on screen a few questions ago, so a right answer proves little.
     A wrong one is a mistake like any other. */
  const TABLES = ['t348', 'd348', 't679', 't1112', 'd12'];
  function related(question, r = Math.random) {
    const home = STATIONS[question.station], key = keyOf(question);
    if (!home || !TABLES.includes(home.id) || isSkill(key)) return null;
    let [a, b] = pair(key);
    const fits = (n) => (TAUGHT[n] > home.year ? 0 : TAUGHT[n]); // divide by the number whose table this year is about
    if (key[0] === 'x' && fits(b) > fits(a)) [a, b] = [b, a];
    const divide = ask(`d${a * b}/${a}`, r), text = `${a} × □ = ${fmt(a * b)}`;
    const forms = { times: ask(`x${Math.min(a, b)}x${Math.max(a, b)}`, r), divide, missing: { ...divide, text, full: text.replace('□', b) } };
    delete forms[question.text.includes('÷') ? 'divide' : /^□|× □/.test(question.text) ? 'missing' : 'times'];
    const list = Object.values(forms), q = list[Math.floor(r() * list.length)];
    const station = STATIONS[q.station].year < 2 ? home : STATIONS[q.station]; // 40 ÷ 8 missed in Year 3 stays there, though 5s are Year 2
    return { ...q, station: station.n, key: station.id + q.text, repeat: true, related: true };
  }

  /* Take note of one answer. sure: false when the time taken says nothing about the maths: it was
     picked from four, or it was in the mine.
     Results are kept as digits, oldest first: 3 right but the speed is unknown, 2 quick, 1 right but slow, 0 wrong. */
  function record(know, { question, ok, secs, pace, day, sure = true }) {
    const D = know.days[day] = know.days[day] || { asked: 0, right: 0 };
    for (const d of Object.keys(know.days)) if (+d <= day - KEEP) delete know.days[d];
    if (question.repeat) D.again = (D.again || 0) + 1; else { D.asked++; if (ok) D.right++; }
    if (question.repeat && ok) return; // the answer was on screen a moment ago
    const buttons = !!question.choices, mark = !ok ? '0' : !sure || buttons ? '3' : secs <= pace ? '2' : '1';
    if (question.station !== null && question.station !== undefined) {
      const id = STATIONS[question.station].id, T = know.topics[id] = know.topics[id] || { r: '' };
      if (T.right === undefined) for (const part of ['right', 'quick']) { T[part] = daysSoFar(T, part); if (T[part] && T.day !== undefined) T[part + 'On'] = T.day; }
      for (const part of [ok && 'right', mark === '2' && 'quick']) if (part && T[part + 'On'] !== day) { T[part]++; T[part + 'On'] = day; } // different days with one
      T.r = (T.r + mark).slice(-12);
      if (T.day !== day) T.n = (T.n || (T.day === undefined ? 0 : 1)) + 1; // how many days it was played
      T.day = day;
    }
    const key = keyOf(question);
    if (!key) return;
    const F = know.facts[key] = know.facts[key] || { r: '' };
    if (F.good === undefined) F.good = goodSoFar(F.r);
    if (F.got === undefined && state(F) === 'quick') F.got = 0; // going well since before the day was kept
    F.r = (F.r + mark).slice(-6);
    // Different days with a good answer, with no slip in between: a quick one, or a right one where there are only buttons to tap.
    if (mark === '0' || mark === '1') { F.good = 0; delete F.on; }
    else if ((mark === '2' || buttons) && F.on !== day) { F.good++; F.on = day; }
    if (buttons) F.tap = true;
    if (!ok) { F.box = 0; F.due = day + GAPS[0]; }
    else if (F.due !== undefined && F.due <= day) { // right on the day it came back
      if (F.box === GAPS.length - 1 && (mark === '2' || buttons)) { delete F.box; delete F.due; } // learned
      else { F.box = Math.min(F.box + 1, GAPS.length - 1); F.due = day + GAPS[F.box]; }
    }
    if (F.got === undefined && state(F) === 'quick') F.got = day; // the first day it was going well, for the week in words
  }
  // For saves from before days were counted: two quick answers running were enough.
  const goodSoFar = (r) => (/22$/.test(r) ? 2 : /2$/.test(r) ? 1 : 0);

  // Facts and skills to bring back by this day: longest waiting first, then the shakiest.
  const due = (know, day, year = 5) => Object.keys(know.facts)
    .filter((k) => know.facts[k].due <= day && yearOf(k) <= year)
    .sort((a, b) => know.facts[a].due - know.facts[b].due || know.facts[a].box - know.facts[b].box);

  /* Old mistakes due by this day that belong to these stations (numbers), as questions. A table fact is at home wherever one of its
     tables is asked: 7 × 8 in the 8 times table and in the 7 times table. It then counts for the station that is visited. */
  const HOMES = { t2510: [2, 5, 10], t348: [3, 4, 8], d348: [3, 4, 8], t679: [6, 7, 9], t1112: [11, 12], d12: [6, 7, 9, 11, 12] };
  function missed(know, day, stations, r = Math.random) {
    return due(know, day).flatMap((key) => {
      const q = ask(key, r), fits = isSkill(key) ? [] : stations.filter((n) => (HOMES[STATIONS[n].id] || []).some((x) => pair(key).includes(x)));
      const at = stations.includes(q.station) ? q.station : fits.find((n) => STATIONS[n].id[0] === (key[0] === 'd' ? 'd' : 't')) ?? fits[0];
      return at === undefined ? [] : [{ ...q, station: at }];
    });
  }

  // new, tricky (missed and not yet right on a later day), quick (good on two different days, three if it is
  // only ever tapped, because taps can be lucky) or, in between, slow
  function state(F) {
    if (!F || !F.r) return 'new';
    if (F.box === 0) return 'tricky';
    return (F.good === undefined ? goodSoFar(F.r) : F.good) >= (F.tap ? 3 : 2) ? 'quick' : 'slow';
  }

  /* On how many days a topic had a first answer that was right, or right and quick. Saves from before 24 December 2026 hold only the
     last answers and the days it was played, so a day counts there unless one of the other answers may have been all there was of it. */
  function daysSoFar(T, part) {
    if (T[part] !== undefined) return T[part];
    const others = T.r.replace(part === 'quick' ? /2/g : /[123]/g, '').length;
    return others === T.r.length ? 0 : Math.max(1, (T.n === undefined ? 3 : T.n) - others); // still earlier ones did not count days at all
  }

  function topicState(T) {
    if (!T || !T.r) return 'new';
    if (T.r.length < 5) return 'started';
    const many = (marks) => T.r.replace(marks, '').length / T.r.length, right = many(/0/g), timed = many(/[03]/g), quick = many(/[013]/g);
    if (right < 0.7) return 'tricky';
    return right >= 0.85 && (timed ? daysSoFar(T, 'quick') >= 2 && quick / timed >= 0.6 : daysSoFar(T, 'right') >= 3) ? 'quick' : 'slow';
  }

  /* Today's train. Leg 1 brings back what was missed on earlier days, leg 2 moves on along
     the line with a tip first, leg 3 mixes everything met so far. A question missed on the
     way returns three later, and a times or division fact put right then comes once more in another form, if no
     older mistake is waiting for the place. from: how many were already answered today. saved: what state() gave
     when it was left, so it goes on with the same question and nothing that was missed is lost. */
  function createDaily(know, { day, year, ladder, from = 0, saved = null }, r = Math.random) {
    const S = saved || { at: from, met: -1, waiting: due(know, day, year), again: [], recent: [], held: null };
    const { waiting, again, recent } = S;
    let { at, met, held } = S, now = null; // held: handed out before the break and not answered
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

    function draw() {
      const back = (other) => { const i = again.findIndex((x) => x.at <= at && !!x.question.related === other); return i < 0 ? null : again.splice(i, 1)[0].question; };
      const missed = back(false); if (missed) return { ...missed, repeat: true, kind: 'again' };
      const leg = Math.floor((at - 1) / LEG);
      if (leg !== 1 && waiting.length) { const key = waiting.shift(), q = ask(key, r); recent.push(q.key); return { ...q, kind: 'back' }; }
      const other = back(true); if (other) return { ...other, kind: 'related' };
      if (leg === 1) {
        const n = Math.floor(ladder.rung / STAGES), q = fresh(() => make(STATIONS[n], ladder.rung % STAGES, r)), tip = n !== met;
        met = n;
        return { ...q, kind: 'new', showTip: tip };
      }
      return { ...fresh(mix), kind: 'mix' };
    }

    return {
      length: LENGTH, legs: LENGTH / LEG,
      get at() { return at; },
      get waiting() { return waiting.length; },
      leg: (n) => Math.floor(n / LEG),
      missed(question) { if (!question.repeat) again.push({ at: at + 3, question }); },
      putRight(question) { const other = question.repeat && !question.related && related(question, r); if (other) again.push({ at: at + 3, question: other }); },
      // To be saved. answered: whether the last question has been.
      state: (answered) => ({ at, met, waiting, again, recent, held: answered ? null : now }),
      next() {
        if (held) { now = held; held = null; } else { at++; now = draw(); }
        return now;
      },
    };
  }

  const say = (k) => { const [a, b] = pair(k); return k[0] === 'x' ? `${a} × ${b}` : `${fmt(a * b)} ÷ ${a}`; };

  /* For the grown-ups' page. */
  function report(know, day, year) {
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
      topics: STATIONS.filter((s) => s.year === year || know.topics[s.id]).map((s) => ({ station: s, state: topicState(know.topics[s.id]) })),
    };
  }

  /* The last seven days for the grown-ups' page, as numbers and as sentences. No share of right answers and no comparison
     with other weeks: questions get harder, so a share can fall while a child learns. A sentence with nothing behind it is null.
     learned: going well for the first time this week, and still so. An empty list says nothing: a save from before those days
     were kept cannot tell. practise: what the title of the page would name, so the two never disagree. */
  function week(know, day, year) {
    const from = day - 6, inside = (d) => d >= from && d <= day, days = Object.keys(know.days).filter((d) => inside(+d)).map((d) => know.days[d]);
    const total = (part) => days.reduce((n, d) => n + (d[part] || 0), 0), asked = total('asked'), right = total('right');
    const played = days.filter((d) => d.asked || d.again).length, keys = Object.keys(know.facts);
    const level = (k) => { const [, id, stage] = k.split(':'); return `${byId[id].name} (${['easier', 'middle', 'harder'][stage]} questions)`; };
    const learned = keys.filter((k) => inside(know.facts[k].got) && state(know.facts[k]) === 'quick' && yearOf(k) < 6)
      .sort((a, b) => know.facts[b].got - know.facts[a].got).map((k) => (isSkill(k) ? level(k) : say(k)));
    const { table, skill, home } = report(know, day, year), missed = keys.filter((k) => !isSkill(k) && state(know.facts[k]) === 'tricky');
    const practise = table ? { what: `the ${table} times table`, facts: missed.filter((k) => pair(k).includes(table)).map(say), missed: true }
      : skill ? { what: skill.name, facts: [], missed: true }
        : home.length ? { what: home[0].text, facts: [], missed: missed.some((k) => say(k) === home[0].text) } : null;
    const some = (list, most) => (list.length > most ? `${list.slice(0, most).join(', ')} and ${list.length - most} more` : list.join(', '));
    return { days: played, asked, right, learned, practise, words: {
      played: played ? `Played on ${played} of the last 7 days.` : 'No questions in the last 7 days.',
      asked: asked ? `${fmt(asked)} ${asked === 1 ? 'question' : 'questions'}, ${fmt(right)} right at the first go.` : null,
      learned: learned.length ? `Newly going well: ${some(learned, 6)}.` : null,
      practise: practise && `Worth practising: ${practise.what}. ${!practise.missed ? 'Right last time, but not yet quick on two different days.'
        : `Missed, and not yet right on a later day${practise.facts.length ? `: ${some(practise.facts, 4)}` : ''}.`}`,
    } };
  }

  const api = { GAPS, LENGTH, LEG, fresh, dayOf, keyOf, yearOf, ask, related, record, due, missed, state, topicState, createDaily, report, week };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Memory = api;
})(typeof self !== 'undefined' ? self : this);
