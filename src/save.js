/* Where progress is kept: up to four players in this browser, and copies in a file.
   The first player's save stays under number-line-v1 as one whole save in the shape the game has always used,
   and nothing else is ever written there. So the game as it was before players finds it, plays on and saves it.
   Every other player has a key of their own, with the picture in its name. No names are asked for or kept.
   Loaded as a plain script in the browser and with require() in the tests. */
(function (root) {
  'use strict';
  const node = typeof require === 'function';
  const { STATIONS, STAGES } = node ? require('./questions.js') : root.Questions;
  const { GEMS } = node ? require('./gems.js') : root.Gems;
  const Memory = node ? require('./memory.js') : root.Memory;
  const Yard = node ? require('./yard.js') : root.Yard;

  const KEY = 'number-line-v1', WHO = 'number-line-players'; // WHO: { first: picture of the player under KEY, now: who played last }
  const MOST = 4, FORMAT = 1, LIMIT = 1e6; // LIMIT: characters in a file. Four full players need about a tenth of it
  const PICTURES = [['engine', 'Engine'], ['lantern', 'Lantern'], ['signal', 'Signal'], ['whistle', 'Whistle'], ['bell', 'Bell'], ['ticket', 'Ticket'],
    ['tunnel', 'Tunnel'], ['clock', 'Clock']].map(([id, name]) => ({ id, name }));

  // For grown-ups, in full sentences
  const SAY = {
    full: 'There is no room left to save progress in this browser. What was saved before is still there, but nothing new is being kept.',
    blocked: 'This browser is not letting the game save. It may be a private window, or saving may be turned off for this site.',
    gone: 'This player was removed, or given another picture, in another window. There is nowhere to save.',
    both: 'This player has also played in another window, and that is newer.',
    picture: 'Another player already has this picture.', many: `There is room for ${MOST} players.`,
    only: 'The only player cannot be removed.', sure: 'Nothing was removed. The word does not match.',
    empty: 'This file is empty.', big: 'This file is too big to be a copy from Number Line.', other: 'This file is not a copy from Number Line.',
    cut: 'This copy is cut short or damaged.', newer: 'This copy was made by a newer version of the game. Open the newest version and try again.',
    unseen: 'Look at both sides first.', none: 'Nothing was chosen, so nothing was changed.',
    changed: 'The progress here has changed since you looked. Choose the file again.',
  };
  const no = (why, say = SAY[why]) => ({ ok: false, why, say });

  const isMap = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const parse = (text) => { try { const v = JSON.parse(text); return isMap(v) ? v : null; } catch { return null; } };
  const fresh = () => ({ year: null, here: {}, open: {}, met: false, stamps: {}, miles: 0, train: 'pip', best: {}, pick: {}, pace: 5, sound: true,
    know: Memory.fresh(), daily: { day: 0, at: 0, right: 0 }, gems: {}, // gems: { ruby: { n: how many, bright: found shining } }
    yard: { level: 0, good: 0, hard: 0 } }); // the Goods Yard: clean sums so far and hard ones in a row, as Yard.step() counts them

  // Choices, not progress: one of these alone can be written into a save that has moved on in another window.
  const CHOICES = new Set(['year', 'met', 'train', 'pick', 'sound']);
  const differ = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
  const only = (s, keys) => Object.fromEntries(keys.filter((k) => s[k] !== undefined).map((k) => [k, s[k]]));

  // Saves from before stations could be opened hold how far each line was reached.
  function opened(raw) {
    const open = { ...(isMap(raw.open) ? raw.open : {}) };
    if (isMap(raw.reached)) for (const n of Object.values(raw.reached)) {
      if (int(n, 1, STATIONS.length)) for (let i = n - (n % 6 || 6); i < n; i++) open[STATIONS[i].id] = true;
    }
    return open;
  }

  /* A save from this browser. Anything it holds that is not known here stays, because a later version may have put it there.
     Only a part of the wrong kind is started again, so the game never stops on it. */
  function mend(raw) {
    const base = fresh(), s = { ...base, ...raw, open: opened(raw) };
    delete s.reached;
    for (const k of Object.keys(base)) if (k !== 'year' && (isMap(base[k]) ? !isMap(s[k]) : typeof s[k] !== typeof base[k])) s[k] = base[k];
    if (s.year !== null && !int(s.year, 0, 5)) s.year = null;
    s.know = { ...base.know, ...s.know };
    for (const k of Object.keys(base.know)) if (!isMap(s.know[k])) s.know[k] = {};
    if (!track(s.yard)) s.yard = base.yard;
    return s;
  }

  /* ---------- A save from a file: nobody knows where it has been ---------- */
  const DAYS = 100000, MANY = 1e6; // days since 1970, and more of anything than a child can collect
  const num = (v, low, high) => typeof v === 'number' && v >= low && v <= high; // false for NaN and Infinity too
  const int = (v, low, high) => Number.isInteger(v) && v >= low && v <= high;
  const isDay = (v) => int(v, 0, DAYS), yes = (v) => v === true, flag = (v) => typeof v === 'boolean';
  const marks = (most) => (v) => typeof v === 'string' && /^[0-3]+$/.test(v) && v.length <= most;
  // An object with these fields and no others. A name ending in ? may be missing. Gives undefined for anything else.
  const shape = (fields) => (v) => {
    if (!isMap(v)) return undefined;
    const out = {};
    for (const [name, fits] of Object.entries(fields)) {
      const k = name.replace('?', '');
      if (v[k] === undefined && name !== k) continue;
      if (!fits(v[k])) return undefined;
      out[k] = v[k];
    }
    return out;
  };
  const track = shape({ level: (v) => int(v, 0, Yard.LEVELS.length - 1), good: (v) => int(v, 0, 2), hard: (v) => int(v, 0, 1) });
  const TRAINS = ['pip', 'buttercup', 'bluebell', 'poppy', 'comet', 'nightowl', 'arrow', 'zero'];
  // Every best score the game keeps. A new way to play, a new train or a new part of the save has to be added here, or copies leave it out.
  const BEST = [...['express', 'race', 'last', 'check', 'clear', 'dig'].flatMap((m) => [0, 1, 2, 3, 4, 5].map((y) => m + y)), 'check', 'coal', 'cart'];
  const PARTS = { year: 'the year', here: 'the place of the train', open: 'the open stations', met: 'the story', stamps: 'the practice scores',
    miles: 'the miles', train: 'the train', best: 'the best scores', pick: 'the chosen topics', pace: 'the speed', sound: 'the sound',
    know: 'what has been learned', daily: "today's train", gems: 'the stones', yard: 'the Goods Yard' };
  const YEAR = new Set(['0', '1', '2', '3', '4', '5']), PLACE = new Set(STATIONS.map((s) => s.id)), STONE = new Set(GEMS.map((g) => g.id));
  const SCORE = new Set(BEST), PART = new Set([...Object.keys(PARTS), 'reached']), FACT = new Set();
  for (let a = 2; a <= 12; a++) for (let b = 2; b <= 12; b++) { FACT.add(`x${Math.min(a, b)}x${Math.max(a, b)}`); FACT.add(`d${a * b}/${a}`); }
  for (const id of PLACE) for (let stage = 0; stage < STAGES; stage++) FACT.add(`s:${id}:${stage}`);

  // Builds a new save out of what is known. wrong: parts with a value that cannot be. left: how many unknown things were left out.
  function check(raw) {
    const s = fresh(), wrong = new Set();
    let left = Object.keys(raw).filter((k) => !PART.has(k)).length;
    const one = (k, fits) => { if (raw[k] === undefined) return; if (fits(raw[k])) s[k] = raw[k]; else wrong.add(k); };
    // known: a Set of names, or a test. read gives undefined for something that cannot be.
    const all = (from, part, known, read) => {
      const out = {};
      if (from === undefined) return out;
      if (!isMap(from)) { wrong.add(part); return out; }
      for (const [id, v] of Object.entries(from)) {
        if (!known.has(id)) { left++; continue; }
        const good = read(v, id);
        if (good === undefined) wrong.add(part); else out[id] = good;
      }
      return out;
    };
    const keep = (fits) => (v, id) => (fits(v, id) ? v : undefined);
    const inYear = (v, y, size) => int(v, y * size, y * size + size - 1);

    one('year', (v) => v === null || int(v, 0, 5)); one('met', flag); one('sound', flag);
    one('miles', (v) => num(v, 0, 1e7)); one('pace', (v) => num(v, 0, 60));
    if (typeof raw.train === 'string' && !TRAINS.includes(raw.train)) left++; else one('train', (v) => TRAINS.includes(v));
    s.here = all(raw.here, 'here', YEAR, keep((v, y) => inYear(v, +y, 6 * STAGES)));
    if (raw.open !== undefined && !isMap(raw.open)) wrong.add('open');
    s.open = all(opened(raw), 'open', PLACE, keep(yes));
    s.stamps = all(raw.stamps, 'stamps', PLACE, keep((v) => int(v, 0, 10)));
    s.best = all(raw.best, 'best', SCORE, keep((v) => num(v, 0, MANY)));
    const topics = (v, fits) => Array.isArray(v) && new Set(v).size === v.length && v.every(fits);
    s.pick = all(raw.pick, 'pick', YEAR, keep((v, y) => topics(v, (n) => inYear(n, +y, 6))));
    s.gems = all(raw.gems, 'gems', STONE, shape({ n: (v) => int(v, 1, MANY), bright: flag }));
    if (raw.yard !== undefined) { const Y = track(raw.yard); if (Y) s.yard = Y; else wrong.add('yard'); }
    if (raw.know !== undefined && !isMap(raw.know)) wrong.add('know');
    else if (raw.know) {
      const { facts, topics: met, days, ...rest } = raw.know, count = (v) => int(v, 0, MANY), box = (v) => int(v, 0, Memory.GAPS.length - 1);
      const fact = shape({ r: marks(6), 'good?': count, 'on?': isDay, 'tap?': yes, 'box?': box, 'due?': isDay, 'got?': isDay });
      const day = shape({ asked: count, right: count, 'again?': count }), dates = { has: (d) => /^(0|[1-9]\d{0,4})$/.test(d) };
      const both = (read, fits) => (v) => { const x = read(v); return x && fits(x) ? x : undefined; };
      left += Object.keys(rest).length;
      s.know.facts = all(facts, 'know', FACT, both(fact, (F) => (F.box === undefined) === (F.due === undefined)));
      s.know.topics = all(met, 'know', PLACE, shape({ r: marks(12), 'day?': isDay, 'n?': count, 'right?': count, 'rightOn?': isDay, 'quick?': count, 'quickOn?': isDay }));
      s.know.days = all(days, 'know', dates, both(day, (D) => D.right <= D.asked));
    }
    if (raw.daily !== undefined) {
      const part = (v) => int(v, 0, Memory.LENGTH), D = shape({ day: isDay, at: part, right: part, 'year?': (v) => int(v, 0, 5),
        'miles?': (v) => num(v, 0, MANY), 'opened?': (v) => topics(v, (n) => int(n, 0, STATIONS.length - 1)) })(raw.daily);
      if (!D || D.right > D.at) wrong.add('daily');
      else {
        // The questions of a train that is half way are not copied: they are words that would go straight onto the page. It goes on
        // at the same number with new questions. One that has only to arrive keeps a last question, or its miles would be lost.
        if (raw.daily.train && D.at === Memory.LENGTH) { D.at--; D.right = Math.min(D.right, D.at); }
        s.daily = D;
      }
    }
    return { save: s, wrong: [...wrong], left };
  }

  const and = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);

  // The words of a file. ok: false says why in plain words, and there is nothing in it to put back.
  function read(text) {
    if (typeof text !== 'string' || !text.trim()) return no('empty');
    if (text.length > LIMIT) return no('big');
    const f = parse(text.replace(/^\uFEFF/, '')), damaged = (what) => no('damaged', `This copy is damaged. It cannot be right about ${what}.`);
    if (!f) return no(/^\s*\{\s*"game"\s*:\s*"number-line"/.test(text) ? 'cut' : 'other');
    if (f.game !== 'number-line') return no('other');
    if (int(f.format, FORMAT + 1, MANY)) return no('newer');
    if (f.format !== FORMAT) return damaged('its version');
    if (typeof f.made !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(f.made) || Number.isNaN(Date.parse(f.made))) return damaged('its date');
    const list = f.players, known = (p) => isMap(p) && isMap(p.save) && PICTURES.some((x) => x.id === p.picture);
    if (!Array.isArray(list) || !int(list.length, 1, MOST) || !list.every(known)) return damaged('its players');
    if (new Set(list.map((p) => p.picture)).size < list.length) return damaged('its players');
    let left = 0;
    const players = [];
    for (const p of list) {
      const got = check(p.save); left += got.left;
      if (got.wrong.length) return damaged(and(got.wrong.map((k) => PARTS[k])));
      players.push({ picture: p.picture, save: got.save, sum: sum(got.save) });
    }
    return { ok: true, made: f.made, players, left };
  }

  // What a parent needs to tell two saves apart. last: the last day with a question, or null when that is not known.
  function sum(save) {
    const days = Object.keys(save.know.days).map(Number).filter(isDay), stamps = Object.keys(save.stamps);
    const stations = STATIONS.filter((s) => save.open[s.id] === true).length, stones = GEMS.filter((g) => save.gems[g.id]).length;
    const last = days.length ? Math.max(...days) : null, blank = !save.miles && !stations && !stones && !days.length && !stamps.length && !Object.values(save.yard).some(Boolean);
    return { year: save.year, miles: save.miles, stations, stationsOf: STATIONS.length, stones, stonesOf: GEMS.length, last, blank };
  }

  /* ---------- The players in this browser ---------- */
  // give: the storage, or a function that gives it, because a browser may refuse even to hand it over.
  function open(give) {
    let box = null, me, seen = null; // seen: the words under this player's key when this window last read or wrote them
    try { box = typeof give === 'function' ? give() : give; } catch { /* every read finds nothing and every write says blocked */ }
    const get = (k) => { try { return box.getItem(k); } catch { return null; } };
    const put = (k, text) => { if (text === null) box.removeItem(k); else box.setItem(k, text); };
    const plans = new WeakMap(); // what a parent has been shown, and what was here at that moment

    /* All of these changes or none. text null: take the key away. A failed write leaves the old text of that key alone.
       The earlier ones are undone backwards, so each step back is a state that has already fitted. */
    function commit(changes) {
      const done = [];
      try {
        for (const [k, text] of changes) {
          const was = box.getItem(k);
          if (was === text) continue;
          done.unshift([k, was]); put(k, text);
          if (box.getItem(k) !== text) throw new Error('not kept');
        }
        return { ok: true };
      } catch (e) {
        for (const [k, was] of done) { try { if (box.getItem(k) !== was) put(k, was); } catch { /* nothing more can be done */ } }
        const quota = !!e && (/quota/i.test(e.name) || e.code === 22 || e.code === 1014);
        let any = false; try { any = box.length > 0; } catch { /* blocked */ }
        return no(quota && any ? 'full' : 'blocked'); // some private windows call an empty storage full
      }
    }

    const own = (id) => `${KEY}:${id}`;
    function look() { // who is here, the first player first
      const w = parse(get(WHO)) || {}, others = PICTURES.map((p) => p.id).filter((id) => get(own(id)) !== null);
      const first = PICTURES.some((p) => p.id === w.first) ? w.first : PICTURES.map((p) => p.id).find((id) => !others.includes(id));
      const ids = [first, ...others.filter((id) => id !== first)];
      return { first, ids, now: ids.includes(w.now) ? w.now : first };
    }
    const keyOf = (id, at = look()) => (id === at.first ? KEY : own(id));
    const who = (first, now) => [WHO, JSON.stringify({ first, now })];
    const text = (id, at) => get(keyOf(id, at));
    const saveOf = (id, at) => { const raw = parse(text(id, at)); return raw ? mend(raw) : fresh(); };
    const taken = (id, at) => (!PICTURES.some((p) => p.id === id) || at.ids.includes(id) ? no('picture') : null);
    const know = (at) => { seen = text(me, at); };
    // Who is here. A player who was given another picture in another window is followed there, as long as nothing has been played since.
    function find() {
      const at = look(), mine = parse(seen);
      if (!at.ids.includes(me) && mine && !sum(mend(mine)).blank) me = at.ids.find((id) => text(id, at) === seen) || me;
      return { at, gone: !at.ids.includes(me) && get(WHO) !== null };
    }
    me = look().now; know(look());

    return {
      get now() { return me; },
      players() {
        const at = look();
        return at.ids.map((id) => ({ picture: id, name: PICTURES.find((p) => p.id === id).name, now: id === me, sum: sum(saveOf(id, at)) }));
      },
      free() { const { ids } = look(); return PICTURES.filter((p) => !ids.includes(p.id)); },
      // damaged: there is something here that cannot be read, so this is a new start.
      load() { const at = look(); know(at); return { save: saveOf(me, at), damaged: seen !== null && !parse(seen) }; },
      /* For a window with nothing in play: the save as another window has left it, or null when there is nothing new.
         gone: this player is no longer here, so it is the save of another one. */
      newer() {
        const was = me, { at, gone } = find();
        if (gone) me = at.now;
        else if (me === was && (text(me, at) === seen || !parse(text(me, at)))) return null;
        know(at);
        return { save: saveOf(me, at), gone };
      },
      /* Says whether it worked. If it did not, the last good save is still there.
         Another window may have saved this player since this one last did. Then progress is written only if just one of the two has made any:
         newer: only a choice was made here, and it is now in the newer save. This window still has the older one, until newer() or load().
         take: the choices made in the other window, for the save here.
         why 'both': there is progress on both sides. Nothing is written, now or later, until somebody has chosen. */
      store(save) {
        const { at, gone } = find(), key = keyOf(me, at), there = parse(get(key));
        if (gone) return no('gone');
        const write = (s, more) => { const did = commit([[key, JSON.stringify(s)]]); return did.ok ? { ...did, ...more } : did; };
        const mineNow = (s, more) => { const did = write(s, more); if (did.ok) know(at); return did; };
        if (!there || get(key) === seen) return mineNow(save);
        const base = mend(parse(seen) || {}), other = mend(there), here = differ(base, save), away = differ(base, other);
        const played = (keys) => keys.some((k) => !CHOICES.has(k));
        if (played(here) && played(away)) return no('both');
        if (played(away)) return write({ ...other, ...only(save, here) }, { newer: true });
        const take = only(other, away.filter((k) => !here.includes(k)));
        return mineNow({ ...save, ...take }, Object.keys(take).length ? { take } : {});
      },
      // The new player is chosen with choose().
      add(picture) {
        const at = look(), bad = at.ids.length >= MOST ? no('many') : taken(picture, at);
        return bad || commit([who(at.first, me), [own(picture), JSON.stringify(fresh())]]);
      },
      // Gives the save to play with. It works for this visit even if the choice itself could not be saved.
      choose(picture) {
        const at = look();
        if (!at.ids.includes(picture)) return no('gone');
        me = picture; know(at);
        const kept = at.now === picture ? { ok: true } : commit([who(at.first, picture)]);
        return { ok: true, kept, save: saveOf(picture, at) };
      },
      change(from, to) {
        const at = look(), bad = !at.ids.includes(from) ? no('gone') : taken(to, at), now = me === from ? to : me;
        if (bad) return bad;
        const did = commit(from === at.first ? [who(to, now)] : [[own(to), text(from, at)], who(at.first, now), [own(from), null]]);
        if (did.ok) me = now;
        return did;
      },
      /* A player goes only when somebody has typed the name of that player's picture, so no number of taps can do it.
         When the first player goes, the next one moves to the first place: the game as it was before players looks nowhere else. */
      remove(picture, typed) {
        const at = look();
        if (!at.ids.includes(picture)) return no('gone');
        if (at.ids.length < 2) return no('only');
        if (String(typed).trim().toLowerCase() !== picture) return no('sure');
        const rest = at.ids.filter((id) => id !== picture), now = me === picture ? rest[0] : me;
        const move = [[KEY, text(rest[0], at)], who(rest[0], now), [own(rest[0]), null]];
        const did = commit(picture === at.first ? move : [who(at.first, now), [own(picture), null]]);
        if (did.ok) me = now;
        return did;
      },

      /* A copy of these players, or of everyone. live: the save being played, for when it could not be written here.
         wrong: parts left out because the save here cannot be right about them. */
      copy(pictures, { live, date = new Date() } = {}) {
        const at = look(), ids = pictures || at.ids, wrong = new Set();
        const list = ids.map((id) => {
          const mine = id === me && live, got = check(mine || saveOf(id, at));
          if (!mine && text(id, at) !== null && !parse(text(id, at))) wrong.add(`everything of the ${id}`);
          got.wrong.forEach((k) => wrong.add(PARTS[k]));
          return { picture: id, save: got.save };
        });
        const day = new Date(date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10); // the parent's own calendar
        return { name: `number-line-${ids.length === 1 ? ids[0] + '-' : ''}${day}.json`, wrong: [...wrong],
          text: JSON.stringify({ game: 'number-line', format: FORMAT, made: date.toISOString(), players: list }) };
      },
      /* Puts a file that read() has passed beside what is here. Changes nothing. For each player in the file:
         here: what would be replaced, or null. newer: 'file', 'here' or null when the last days are equal or not known. */
      compare(file) {
        const at = look(), empty = at.ids.length === 1 && sum(saveOf(at.first, at)).blank, room = MOST - (empty ? 0 : at.ids.length);
        const players = file.players.map((p) => {
          const mine = !empty && at.ids.includes(p.picture) ? saveOf(p.picture, at) : null, here = mine && sum(mine);
          const a = p.sum.last, b = here && here.last, known = here && a !== null && b !== null && a !== b;
          return { picture: p.picture, file: p.sum, here, same: !!mine && JSON.stringify(check(mine).save) === JSON.stringify(p.save),
            newer: known ? (a > b ? 'file' : 'here') : null, can: [...(here ? ['replace'] : []), ...(room > 0 ? ['add'] : [])] };
        });
        const plan = { made: file.made, left: file.left, players };
        plans.set(plan, { file, empty, was: JSON.stringify([at, at.ids.map((id) => text(id, at))]) });
        return plan;
      },
      /* choice: { picture: 'replace' or 'add' }, anyone not named is left alone. 'add' keeps both: the one from the file comes in
         as one more player, with another picture if its own is taken. Takes only a plan from compare(), and only while nothing has changed since. */
      putBack(plan, choice) {
        const seen = plans.get(plan), at = look(), now = me;
        if (!seen) return no('unseen');
        if (seen.was !== JSON.stringify([at, at.ids.map((id) => text(id, at))])) return no('changed');
        const ids = seen.empty ? [] : [...at.ids], writes = [], added = [];
        let first = at.first;
        for (const p of seen.file.players) {
          const want = choice[p.picture], save = JSON.stringify(p.save);
          if (want === 'replace' && ids.includes(p.picture)) writes.push([keyOf(p.picture, at), save]);
          else if (want === 'add') {
            if (ids.length >= MOST) return no('many');
            const spare = PICTURES.find((x) => !ids.includes(x.id) && !seen.file.players.some((y) => y.picture === x.id));
            const id = ids.includes(p.picture) ? spare.id : p.picture;
            if (!ids.length) first = id; // takes the place of a player who has not started
            writes.push([ids.length ? own(id) : KEY, save]); ids.push(id); added.push({ from: p.picture, picture: id });
          }
        }
        if (!writes.length) return no('none');
        const next = ids.includes(now) ? now : first, did = commit(added.length ? [...writes, who(first, next)] : writes);
        if (did.ok) me = next;
        return did.ok ? { ok: true, added } : did; // the game has to load() again
      },
    };
  }

  const api = { KEY, PICTURES, MOST, LIMIT, SAY, BEST, TRAINS, fresh, mend, check, read, sum, open };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Save = api;
})(typeof window !== 'undefined' ? window : globalThis);
