/* One set of questions, from the signal to the last answer, in every way to play. */
(function (Game) {
  'use strict';

  const {
    YEARS, STATIONS, STAGES, isRight, unfinished, createLadder, createDealer, createCourse, options,
    tablesCheck, make,
  } = Questions;
  const { STOPS } = Story;
  const {
    state, body, scene, show, $, main, hereOf, store, picked, dailyDone, today, dailyAt, openOn, isOpen,
    sounds, picture, rich, unbroken, mining, cargo, DIGS, calm, BLOCKS, RACE_TO, home, LAMP, where, pad,
    updateHud, showCard, ask, spoken, keysNow, freshen,
  } = Game;

  const TOP_MPH = 186;

  // Everything Today's train needs to go on after leaving, reloading or closing the page.
  function keepDaily(answered) {
    const r = state.run, { rung, up, miss } = r.ladder;
    state.save.daily = { day: r.day, year: r.year, at: r.asked - !answered, right: r.right, miles: r.miles, opened: r.opened, place: r.place, here: hereOf(r.year), ladder: { rung, up, miss },
      misses: r.misses.map(({ full, key, station }) => ({ full, key, station })), train: r.daily.state(answered) };
    store();
  }

  // topics: station numbers to mix, or none to climb the whole line.
  function start(mode, topics = picked()) {
    if ((freshen() || {}).gone) return Game.play();
    if (mode === 'daily') { if (dailyDone()) return home(); topics = []; }
    const y = topics.length ? STATIONS[topics[0]].year : state.save.year;
    if (mode === 'practice' && !topics.length) topics = YEARS[y].stations.map((_, i) => y * 6 + i);
    sounds.horn();
    state.run = {
      mode, topics, course: topics.length && mode !== 'check' && !mining(mode) ? createCourse(topics) : null, lamps: 3, limit: 0, phase: 'signal', t: 0, light: -1, paused: false, year: y,
      left: { express: 60, last: 20, check: 6, dig: 90 }[mode] || 0,
      ladder: createLadder(hereOf(y)), dealer: createDealer(),
      q: null, typed: '', since: 0, streak: 0, right: 0, asked: 0, times: [], misses: [], miles: 0, mph: 0, top: 0, opened: [],
      list: mode === 'check' ? tablesCheck(y) : null, results: [],
      rivals: mode === 'race' ? [['Dash', 0.85, '#E0246E'], ['Rusty', 1.08, '#B85300'], ['Dawdle', 1.4, '#12924F']].map(([name, slow, colour]) => ({ name, colour, at: 0, every: Math.max(1.6, state.save.pace + 0.5) * slow * (0.92 + Math.random() * 0.16) })) : null,
    };
    if (mining(mode)) { // chosen topics, or this line's stations up to where the child is now
      const here = Math.floor(hereOf(y) / STAGES), from = topics.length ? topics : Array.from({ length: here - y * 6 + 1 }, (_, i) => y * 6 + i);
      state.run.mine = Gems.createMine({ topics: from, even: !!topics.length, have: state.save.gems, make: (n, stage) => make(STATIONS[n], stage), related: mode === 'mine' ? Memory.related : undefined });
      state.run.found = [];
    }
    if (mode === 'daily') {
      const d = state.save.daily.day === today() ? state.save.daily : {}, same = d.train && d.year === y;
      if (same && d.here === hereOf(y)) Object.assign(state.run.ladder, d.ladder); // unless another game has moved the child on since
      state.run.daily = Memory.createDaily(state.save.know, { day: today(), year: y, ladder: state.run.ladder, from: dailyAt(), saved: same ? d.train : null });
      state.run.day = today(); state.run.place = d.place || STOPS[Math.floor(hereOf(y) / STAGES)].place; state.run.load = cargo();
      state.run.asked = dailyAt(); state.run.right = d.right || 0; state.run.misses = d.misses || []; state.run.miles = d.miles || 0; state.run.opened = d.opened || [];
    }
    body.dataset.year = y;
    scene.setPlace(y); scene.setPower(openOn(y) / 6);
    { const n = topics.length ? topics[0] : Math.floor(state.run.ladder.rung / STAGES); if (mode === 'check') scene.atPlatform('Tables Check', true); else scene.atPlatform(STOPS[n].place, isOpen(n)); }
    show('play', `
      ${state.run.rivals ? `<div class="race" aria-hidden="true"><div class="me"><b>You</b><span><i id="me" style="--c:var(--line)"></i></span></div>${state.run.rivals.map((v, i) => `<div>${v.name}<span><i id="rival${i}" style="--c:${v.colour}"></i></span></div>`).join('')}</div>`
        : ''}
      <section class="play">${mode === 'race' || mode === 'practice' || mode === 'mine' ? '' : mode === 'daily' ? '<div class="gauge legs"><i id="gauge"></i></div>' : '<div class="gauge"><i id="gauge"></i></div>'}<div class="where" id="where"></div><div class="ask" id="ask"><div class="sum">Get ready</div><div class="note"></div></div><div id="pad"></div></section>`);
    $('hudMainLabel').textContent = { express: 'seconds', last: 'seconds', check: 'seconds', race: 'to go', practice: 'to go', mine: 'to go', dig: 'seconds', daily: 'to go', clear: 'cleared' }[mode];
    $('lamps').hidden = mode !== 'clear'; $('lamps').innerHTML = LAMP.repeat(3);
    $('hudSpeed').parentElement.hidden = $('hudScore').parentElement.hidden = mode === 'clear';
    if (mining(mode)) $('hudSpeed').parentElement.hidden = true;
    $('hudScoreLabel').textContent = mode === 'check' ? 'of 25' : mining(mode) ? 'stones' : 'right';
    $('signal').hidden = false; $('signal').dataset.on = '';
    where(); pad(); updateHud();
    if (mode === 'clear') scene.block();
    if (state.run.mine) scene.rocks(state.run.mine.slots);
    main.focus({ preventScroll: true });
  }

  // In the mine the child chooses: a bigger rock is a harder question with a rarer stone.
  function choosing() {
    if (state.run.mode === 'mine' ? state.run.asked >= DIGS : state.run.left <= 0) return Game.finish();
    state.run.phase = 'pick'; state.run.t = 0; state.run.q = null; state.run.typed = '';
    scene.rocks(state.run.mine.slots); scene.choose(-1);
    main.querySelector('.play').classList.add('picking'); $('ask').innerHTML = '';
    $('where').innerHTML = '<span>Which rock?</span>';
    $('pad').innerHTML = `<div class="rocks">${state.run.mine.slots.map((s, i) => `<button type="button" data-rock="${i}" style="--gem:${s.gem.colour}"><kbd aria-hidden="true">${i + 1}</kbd><span class="sr">${Gems.SIZES[i]} rock: ${s.q.visual ? '' : `${spoken(s.q.text.replace(/ = □$/, ''))}. `}</span>${s.q.visual ? `${picture(s.q.visual)}<span class="sr">. </span>` : `<b aria-hidden="true" class="${s.q.text.length > 17 ? 'long' : s.q.text.length > 11 ? 'mid' : ''}">${rich(s.q.text.replace(/ = □$/, ''), '<i class="gap"></i>')}</b>`}<span class="inside"><i class="dot"></i>${s.gem.name}${state.save.gems[s.gem.id] ? '' : ' <em>New</em>'}</span></button>`).join('')}</div>`;
    $('live').textContent = `${state.run.card ? showCard(state.run.card) : ''}Which rock? Press 1, 2 or 3.`;
    updateHud();
  }

  function choose(i) {
    if (!state.run || state.run.phase !== 'pick' || state.run.paused) return;
    $('card').hidden = true; state.run.card = null;
    state.run.slot = i; state.run.q = state.run.mine.slots[i].q; state.run.asked++;
    scene.choose(i); sounds.pick(); main.querySelector('.play').classList.remove('picking'); $('pad').innerHTML = '';
    state.run.typed = ''; state.run.since = 0; state.run.phase = 'ask';
    pad(); ask(); where(); updateHud();
    $('live').textContent = (state.run.q.visual ? main.querySelector('.visual svg').getAttribute('aria-label') + '. ' : '') + spoken(state.run.q.text);
  }

  function nextQuestion() {
    const m = state.run.mode;
    if (state.run.mine) return choosing();
    if (m === 'check') { if (state.run.asked >= 25) return Game.finish(); state.run.q = state.run.list[state.run.asked]; }
    else if (m === 'daily') {
      if (state.run.asked >= Memory.LENGTH) return Game.finish();
      state.run.q = state.run.daily.next();
      const leg = state.run.daily.leg(state.run.asked);
      if (state.run.leg !== undefined && leg !== state.run.leg) stopAt(leg);
      state.run.leg = leg;
    } else if (m === 'practice') {
      if (state.run.asked >= 10) return Game.finish();
      const stage = Math.min(2, Math.floor(state.run.asked / 4));
      const prev = state.run.q && state.run.q.key;
      const n = state.run.topics[state.run.asked % state.run.topics.length];
      for (let i = 0; i < 9; i++) { state.run.q = make(STATIONS[n], stage); if (state.run.q.key !== prev) break; }
    } else state.run.q = state.run.course ? state.run.course.next() : state.run.dealer.next(state.run.ladder.rung);
    if (m === 'clear') { // slow at first, quicker as the run goes on
      state.run.q = { ...state.run.q, options: options(state.run.q) };
      state.run.limit = 2 + STATIONS[state.run.q.station].pace * 2.2 * Math.max(0.6, 1 - state.run.asked * 0.022);
      scene.block();
    }
    state.run.asked++;
    if (state.run.daily) keepDaily(false);
    state.run.typed = ''; state.run.since = 0; state.run.phase = 'ask';
    if (m === 'check') state.run.left = 6;
    pad(); ask('', state.run.q.showTip ? `<span class="tip">${rich(state.run.q.tip)}</span>` : '');
    if (state.run.course || state.run.daily) where();
    const q = state.run.q;
    $('live').textContent = (q.visual ? main.querySelector('.visual svg').getAttribute('aria-label') + '. ' : '') + spoken(q.text);
  }

  function press(k) {
    if (!state.run || state.run.paused) return;
    if (state.run.phase === 'wrong') { if (k === 'Enter' && state.run.t > 0.5) nextQuestion(); return; }
    if (state.run.phase !== 'ask' || state.run.q.choices || state.run.q.options) return;
    if (k === 'Enter') return submit(state.run.typed);
    if (k === 'Backspace') state.run.typed = state.run.typed.slice(0, -1);
    else if (k === '-' || k === '−') { if (keysNow() === '−') state.run.typed = state.run.typed.startsWith('-') ? state.run.typed.slice(1) : '-' + state.run.typed; }
    else if (k === '.' || k === ':') { if (keysNow() === k && !state.run.typed.includes(k)) state.run.typed += k; }
    else if (state.run.typed.length < (state.run.q.time ? 5 : 7)) state.run.typed += k;
    const slot = main.querySelector('.slot');
    if (slot) slot.textContent = state.run.typed.replace('-', '−');
  }

  function submit(given, timedOut) {
    if (!state.run || state.run.phase !== 'ask' || state.run.paused) return;
    if (!timedOut && !state.run.q.choices && !/\d/.test(given)) return;
    if (!timedOut && unfinished(state.run.q, given)) { const say = 'Write the minutes too, with two digits.'; main.querySelector('.note').innerHTML = `<span class="tip">${say}</span>`; $('live').textContent = say; return; }
    const q = state.run.q, ok = isRight(q, given), secs = state.run.since;
    state.run.typed = given;
    const old = state.run.mine && state.save.know.facts[Memory.keyOf(q)], putRight = !!state.run.mine && ok && (!!q.repeat && !q.related || !!old && old.due <= today()); // missed before, right now
    // In the mine the question can be read before a rock is chosen, so the time says nothing.
    Memory.record(state.save.know, { question: q, ok, secs, pace: q.station === null ? 5 : STATIONS[q.station].pace, day: today(), sure: !q.options && !state.run.mine });
    if (ok && state.run.mode !== 'check' && !calm(state.run.mode) && !state.run.mine) state.save.pace = state.save.pace * 0.9 + Math.min(15, secs) * 0.1;
    store();

    if (state.run.mode === 'check') { // no marking until the end, as in the real check
      state.run.results.push({ q, ok });
      if (ok) { state.run.right++; state.run.times.push(secs); } else state.run.misses.push(q);
      setSpeed(70); state.run.phase = 'gap'; state.run.t = 0;
      ask('', state.run.asked < 25 ? 'Next one coming up' : 'That was the last one');
      updateHud();
      return;
    }

    const pace = STATIONS[q.station].pace, quick = secs <= pace;
    const course = state.run.mode === 'practice' || state.run.mine ? null : state.run.course;
    const moved = state.run.mode === 'practice' || state.run.mine || course || state.run.daily && q.kind !== 'new' ? 0 : state.run.ladder.answer(ok, secs, pace);
    const finished = course && course.answer(q.station, ok, secs, pace);
    if (ok) {
      state.run.right++; state.run.streak++; state.run.times.push(secs); if (state.run.daily) state.run.daily.putRight(q);
      setSpeed(Math.max(30, state.run.mph) + (quick ? 14 : 7));
      state.run.miles += Math.round(state.run.mph / (calm(state.run.mode) ? 20 : 8));
      if (state.run.mode === 'last') state.run.left = Math.min(30, state.run.left + Math.max(1.2, 3.4 - state.run.right * 0.06));
      if (state.run.mode === 'clear') { sounds.blast(state.run.streak); scene.blast(state.run.asked < BLOCKS); } else if (!state.run.mine) sounds.right(state.run.streak);
      state.run.phase = 'right'; state.run.t = 0;
      if (state.run.mine) {
        const g = state.run.mine.took(state.run.slot, Gems.shines(state.run.streak, putRight)), had = state.save.gems[g.id] || { n: 0, bright: false };
        state.save.gems[g.id] = { n: had.n + 1, bright: had.bright || g.bright }; store();
        state.run.found.push(g); state.run.card = g; state.run.miles += g.miles - Math.round(state.run.mph / (calm(state.run.mode) ? 20 : 8)); // a stone is worth its own miles, whatever the speed
        scene.strike(g.bright); sounds.clank(); setTimeout(() => sounds.gem(state.run ? state.run.slot : 0, g.bright), 130);
        const name = Gems.byId(g.id).name;
        ask('is-right', `<span class="found">${putRight ? 'You put it right! ' : ''}${g.isNew ? `New stone: ${name}!` : g.bright ? `A shining ${name.toLowerCase()}!` : name}</span>`);
        $('live').textContent = `${putRight ? 'You put it right!' : 'Right.'} ${g.bright ? 'A shining ' : ''}${name}.`;
      } else ask('is-right');
    } else {
      state.run.streak = 0; state.run.misses.push(q); state.run.mine ? state.run.mine.missed(state.run.slot) : (state.run.daily || course || state.run.dealer).missed(q);
      setSpeed(Math.max(20, state.run.mph * 0.5)); if (state.run.mine) { scene.strike(null); sounds.clank(); } else scene.brake(); sounds.wrong();
      if (state.run.mode === 'clear') { state.run.lamps--; sounds.lamp(); }
      if (state.run.mode === 'last') state.run.left -= 3;
      state.run.phase = 'wrong'; state.run.t = 0;
      const why = calm(state.run.mode) && Explain.explain(q), see = why && why.see; // one picture at most: a question with its own keeps its place
      const tip = calm(state.run.mode) ? `${see && !q.visual ? picture(see) : ''}<span class="tip">${why ? unbroken(why.say) : rich(q.tip)}</span><div class="row"><button type="button" class="go" data-key="Enter">${state.run.mine ? 'Choose a rock' : 'Next question'}</button>${Explain.lesson(q.station) ? `<button type="button" class="plain" data-lesson="${q.station}">Show me</button>` : ''}</div>` : '';
      ask(why ? 'is-wrong why' : 'is-wrong', `<span class="full">${rich(q.full)}</span>` + (state.run.mine && !tip ? '<span class="tip">The stone is still in the rock.</span>' : '') + tip, q.visual && see || q.visual);
      $('live').textContent = (timedOut ? 'Too late. ' : 'Not quite. ') + (q.full + (why ? '. ' + why.say : '')).replace(/[{}]/g, '');
    }
    if (q.options) q.options.forEach((x, i) => { // show which one it was
      const b = main.querySelector(`[data-choice="${i}"]`);
      if (isRight(q, x)) b.classList.add('yes'); else if (x === given) b.classList.add('no'); else b.classList.add('dim');
    });
    if (moved) arrive(moved);
    if (finished && !isOpen(q.station)) { sounds.station(); if (state.run.mode !== 'clear') scene.passStation(STOPS[q.station].place, true); unlock(q.station); }
    if (state.run.mode !== 'practice' && state.run.ladder.finished) unlock(STATIONS.length - 1);
    if (state.run.daily) keepDaily(true);
    updateHud();
    if (state.run.mode === 'race' && state.run.right >= RACE_TO) Game.finish();
  }

  function arrive(moved) {
    const rung = state.run.ladder.rung, s = STATIONS[Math.floor(rung / STAGES)];
    const crossed = Math.floor(rung / STAGES) !== Math.floor((rung - moved) / STAGES);
    const lineBefore = body.dataset.year;
    if (!state.run.daily) where();
    if (!crossed) return;
    if (moved > 0) { sounds.station(); if (state.run.mode !== 'clear') scene.passStation(STOPS[s.n - 1].place, true); unlock(s.n - 1); }
    if (String(s.year) !== lineBefore) { scene.goTo(s.year); scene.setPower(openOn(s.year) / 6); }
  }

  // Today's train calls at a station after each leg.
  function stopAt(leg) {
    sounds.station(); scene.passStation(STOPS[Math.floor(hereOf(state.run.year) / STAGES)].place, true);
    const t = $('toast'), left = state.run.daily.legs - leg;
    t.textContent = left === 1 ? 'Last leg!' : `${left} legs to go`; t.hidden = false;
    clearTimeout(unlock.timer); unlock.timer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  // Saved straight away, so leaving a run early never closes a station again.
  function unlock(n) {
    if (isOpen(n)) return;
    state.save.open[STATIONS[n].id] = true; state.run.opened.push(n); store();
    const t = $('toast');
    t.textContent = `${STOPS[n].place} is open!`; t.hidden = false;
    clearTimeout(unlock.timer); unlock.timer = setTimeout(() => { t.hidden = true; }, 2600);
    $('live').textContent = t.textContent;
  }

  function setSpeed(mph) { state.run.mph = Math.min(TOP_MPH, mph); state.run.top = Math.max(state.run.top, state.run.mph); if (state.run.mode !== 'clear' && !state.run.mine) scene.setSpeed(state.run.mph); }

  function tick(dt) {
    if (state.bonus) return Game.bonusTick(dt);
    if (!state.run || state.run.paused || state.run.phase === 'done') return;
    state.run.t += dt;
    if (state.run.phase === 'signal') {
      const light = Math.min(2, Math.floor(state.run.t / 0.75));
      if (light !== state.run.light) { state.run.light = light; $('signal').dataset.on = light; sounds.light(light); if (light === 2 && !state.run.mine) scene.setSpeed(state.run.mode === 'clear' ? 45 : 30); }
      if (state.run.t > 1.9) { $('signal').hidden = true; setSpeed(30); nextQuestion(); }
      return;
    }
    // The clock waits while a correction is on screen, so there is time to read it.
    if (state.run.phase === 'ask') state.run.since += dt;
    if (state.run.phase === 'ask' || state.run.phase === 'pick' || (state.run.phase === 'right' && state.run.mode !== 'check' && !state.run.mine)) { // no time is lost while a stone comes out
      if (!['race', 'practice', 'daily', 'clear', 'mine'].includes(state.run.mode)) state.run.left -= dt;
    }
    if (state.run.rivals) for (const v of state.run.rivals) v.at = Math.min(RACE_TO, v.at + dt / v.every);

    if (state.run.mode === 'clear') {
      const over = state.run.lamps <= 0 || state.run.asked >= BLOCKS;
      if (state.run.phase === 'ask') { scene.approach(state.run.since / state.run.limit); if (state.run.since >= state.run.limit) submit('', true); }
      else if (state.run.phase === 'right' && state.run.t > (over ? 1.6 : 0.95)) { if (over) return Game.finish(); nextQuestion(); }
      else if (state.run.phase === 'wrong' && state.run.t > 2.2) { if (state.run.lamps <= 0) return Game.finish(); sounds.lamp(); scene.shove(!over); state.run.phase = 'right'; state.run.t = 0; }
    } else if (state.run.mode === 'check') {
      if (state.run.phase === 'ask' && state.run.left <= 0) submit(state.run.typed, true);
      else if (state.run.phase === 'gap' && state.run.t > (state.run.asked < 25 ? 3 : 1.5)) nextQuestion();
    } else {
      if ((state.run.mode === 'express' || state.run.mode === 'last' || state.run.mode === 'dig') && state.run.left <= 0 && state.run.phase !== 'wrong' && !(state.run.mine && state.run.phase === 'right')) return Game.finish();
      if (state.run.phase === 'right' && state.run.t > (state.run.mode === 'mine' ? (state.run.found[state.run.found.length - 1].isNew ? 2.6 : 1.7) : state.run.mine ? 1.15 : calm(state.run.mode) ? 0.7 : 0.18)) nextQuestion();
      else if (state.run.phase === 'wrong' && !calm(state.run.mode) && state.run.t > 2) { if (state.run.left <= 0 && state.run.mode !== 'race') return Game.finish(); nextQuestion(); }
    }
    if (state.run && state.run.phase !== 'done') updateHud();
  }

  Object.assign(Game, { start, choose, press, submit, unlock, tick });
})(window.Game);
