/* For grown-ups: the week in words, the players, and copies of their progress in a file. */
(function (Game) {
  'use strict';

  const { fmt } = Questions;
  const { state, $, main, body, scene, show, book, today, badge, nameOf, take, pictures, apart } = Game;

  const plural = (n, one, more = one + 's') => `${fmt(n)} ${n === 1 ? one : more}`;
  const date = (d, o = { day: 'numeric', month: 'long' }) => new Date(d * 864e5).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
  const when = (d) => (d === null ? 'Not known' : d === today() ? 'Today' : d === today() - 1 ? 'Yesterday' : date(d));
  const said = (html, bad) => `<div class="said ${bad ? 'bad' : ''}" role="${bad ? 'alert' : 'status'}"><i aria-hidden="true">${bad ? '!' : '✓'}</i><div>${html}</div></div>`;
  const has = (s) => (s.blank ? 'Nothing yet' : `${plural(s.miles, 'mile')}, ${plural(s.stations, 'station')} open${s.stones ? `, ${plural(s.stones, 'kind')} of stone` : ''}`);

  function week(know, y) {
    const { words } = Memory.week(know, today(), y), days = Memory.report(know, today(), y).days.slice(-7);
    const bold = (t) => (/^(Newly|Worth)/.test(t) ? t.replace(/^[^:]*:/, '<b>$&</b>') : t);
    return `<section class="week"><div><h3>The last 7 days</h3><ol>${days.map((d) => `<li class="${d.asked ? 'on' : ''}"><i aria-hidden="true">${d.asked ? '✓' : ''}</i><span aria-hidden="true">${date(d.day, { weekday: 'short' })}</span><span class="sr">${date(d.day, { weekday: 'long' })}: ${d.asked ? 'played' : 'did not play'}</span></li>`).join('')}</ol></div>
      <div class="says">${Object.values(words).filter(Boolean).map((t) => `<p>${bold(t)}</p>`).join('')}</div>
      <p class="fine">Going well means quick and right on two different days. Where speed is not known (only buttons to tap, or only the mine), it means right on three days. There is no score for the week: questions get harder as a child learns.</p></section>`;
  }

  // note: what has just happened, in a box under the buttons.
  function people(note, bad) {
    const list = book.players(), more = list.length > 1;
    return `<div id="copies"><h3>Players</h3><ul class="people">${list.map((p) => `<li>${badge(p.picture)}<div><b>${p.name}</b><p>${has(p.sum)}. ${p.sum.last === null ? '' : `Last recorded practice: ${when(p.sum.last)}.`}</p></div>
        <div class="does"><button type="button" class="linkish" data-copy="${p.picture}">Save a copy<span class="sr"> of ${p.name}</span></button><button type="button" class="linkish" data-change="${p.picture}">Change picture<span class="sr"> of ${p.name}</span></button>${more ? `<button type="button" class="linkish" data-remove="${p.picture}">Remove<span class="sr"> ${p.name}</span></button>` : ''}</div></li>`).join('')}</ul>
        <p class="fine">Players have pictures instead of names, so nothing here says who a child is.</p></div>
      <div class="copies"><h3>Keep a copy</h3><p>Progress is kept in this browser only. Clearing the browser's data deletes it. On an iPad or iPhone, Safari may delete it after 7 days of use without a visit to the game.</p><p>A copy is a small file. Keep it somewhere safe and put it back here, or on another device.</p>
        <div class="row"><button type="button" class="go" data-copy="">Save a copy of ${more ? 'everyone' : 'the progress'}</button><button type="button" class="plain" data-file>Put a copy back</button></div>${note ? said(note, bad) : ''}</div>`;
  }

  function copy(id) {
    const c = book.copy(id ? [id] : null, { live: state.save }), a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([c.text], { type: 'application/json' })); a.download = c.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    return `<b>The copy is with your browser.</b>Look for <code>${c.name}</code> in Downloads or Files.${c.wrong.length ? ` Left out, because the save here is damaged: ${c.wrong.join(', ')}.` : ''}`;
  }

  /* ---------- Putting a copy back: both sides are shown, and nothing changes until a choice is made ---------- */
  let plan = null;
  function page(html) {
    show('results', `<section class="results grown"><div class="wide">${html}</div></section>`);
    scene.setSpeed(0); main.querySelector('h2').focus({ preventScroll: true });
  }
  function compare(text) {
    const f = Save.read(text);
    if (!f.ok) return page(`<h2 tabindex="-1" id="resultTitle">This file cannot be used</h2>${said(`<b>${f.say}</b>Nothing was changed.`, true)}
      <div class="row"><button type="button" class="go" data-file>Choose another file</button><button type="button" class="plain" data-act="report">Cancel</button></div>`);
    plan = book.compare(f);
    const made = when(Memory.dayOf(new Date(plan.made))).replace(/^(To|Yes)/, (m) => m.toLowerCase()).replace(/^(?=\d)/, 'on ');
    page(`<h2 tabindex="-1" id="resultTitle">Put a copy back</h2><p class="lead">This copy was made ${made}. Nothing changes until you choose.</p>
      ${plan.left ? said(`${plural(plan.left, 'thing')} in the file ${plan.left === 1 ? 'is' : 'are'} not known to this version of the game and will be left out.`) : ''}
      ${plan.players.map(side).join('')}
      <div class="row"><button type="button" class="go" data-put>Put it back</button><button type="button" class="plain" data-act="report">Cancel</button></div>`);
    ready();
  }
  function side(p) {
    const h = p.here, a = p.file, tag = (where) => (p.newer === where ? ' <span class="newer">Newer</span>' : '');
    const line = (label, get) => `<tr><th scope="row">${label}</th><td>${get(a)}</td>${h ? `<td>${get(h)}</td>` : ''}</tr>`;
    const option = (v, title, small, on) => `<label><input type="radio" name="${p.picture}" value="${v}" ${on ? 'checked' : ''}><span><b>${title}</b>${small ? `<small>${small}</small>` : ''}</span></label>`;
    const options = [option('', h ? 'Keep what is here' : 'Leave it out', '', !!h || !p.can.length)];
    if (p.can.includes('replace')) options.push(option('replace', 'Use the one in the file', p.newer === 'here' ? 'What is here is newer. It will be lost.' : 'What is here now will be lost.'));
    if (p.can.includes('add')) options.push(h ? option('add', 'Keep both', 'The one in the file becomes one more player.') : option('add', 'Bring this player back', '', true));
    return `<div class="both"><h3>${badge(p.picture)}${nameOf(p.picture)}</h3><table><thead><tr><td></td><th scope="col">In the file${tag('file')}</th>${h ? `<th scope="col">Here now${tag('here')}</th>` : ''}</tr></thead>
      <tbody>${line('Last recorded practice', (s) => when(s.last))}${line('Miles', (s) => fmt(s.miles))}${line('Stations open', (s) => s.stations)}${line('Kinds of stone', (s) => s.stones)}</tbody></table>
      <fieldset><legend class="sr">What to do with ${nameOf(p.picture)}</legend>${p.same ? '<p>Both are the same. There is nothing to put back.</p>' : options.join('')}${p.can.length ? '' : `<p class="fine">${Save.SAY.many} Remove one first to bring this one back.</p>`}</fieldset></div>`;
  }
  const chosen = () => Object.fromEntries([...main.querySelectorAll('.both input:checked')].filter((i) => i.value).map((i) => [i.name, i.value]));
  const ready = () => { const b = main.querySelector('[data-put]'); if (b) b.disabled = !Object.keys(chosen()).length; };
  function putBack() {
    if (apart()) return Game.trouble(); // what is played here would be dropped
    const choice = chosen(), got = book.putBack(plan, choice);
    if (!got.ok) return Game.report(`<b>Nothing was changed.</b>${got.say}`, true);
    for (const id of [...Object.keys(choice).filter((id) => choice[id] === 'replace'), ...got.added.map((x) => x.picture)]) Game.dropVisit(id);
    take(book.load().save);
    const moved = got.added.filter((x) => x.from !== x.picture).map((x) => ` The one from the file now has the ${nameOf(x.picture).toLowerCase()} as its picture.`);
    Game.report(`<b>The copy is back.</b>${moved.join('')}`);
  }
  const input = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
  input.addEventListener('change', async () => {
    const f = input.files[0]; if (!f) return;
    const text = f.size > Save.LIMIT * 4 ? 'x'.repeat(Save.LIMIT + 1) : await f.text().catch(() => ''); // a huge file is refused unread
    input.value = ''; if (!state.run) compare(text);
  });

  /* ---------- Removing a player: the name of the picture has to be typed ---------- */
  function askRemove(id) {
    if (apart()) return Game.trouble();
    const p = book.players().find((x) => x.picture === id), d = $('box');
    if (!p) return Game.report();
    d.innerHTML = `<div class="top">${badge(id)}<h2 id="boxTitle">Remove ${p.name}?</h2></div><p>${p.sum.blank ? 'This player has no progress yet.' : `This deletes ${has(p.sum).replace(/, ([^,]*)$/, ' and $1')}. It cannot be undone, unless you have a copy.`}</p>
      <label for="typed">To remove this player, type ${id}</label><input id="typed" autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="row"><button type="button" class="plain" data-close>Keep this player</button><button type="button" class="drop" data-drop="${id}" disabled>Remove</button></div>`;
    d.showModal();
  }
  function remove(id) {
    const got = book.remove(id, $('typed').value), name = nameOf(id);
    $('box').close();
    if (got.ok) take(book.load().save); // when the one playing goes, the next one is here
    Game.report(got.ok ? `<b>${name} was removed.</b>` : got.say, !got.ok);
  }

  main.addEventListener('click', (e) => {
    const b = e.target.closest('button'), d = b ? b.dataset : {};
    if ('copy' in d) Game.report(copy(d.copy));
    else if (d.change) pictures(d.change);
    else if (d.remove) askRemove(d.remove);
    else if ('file' in d) input.click();
    else if ('put' in d) putBack();
  });
  main.addEventListener('change', ready);
  $('box').addEventListener('click', (e) => {
    const b = e.target.closest('button'), d = b ? b.dataset : {};
    if ('close' in d) $('box').close();
    else if (d.drop) remove(d.drop);
    else if ('copy' in d) $('box').querySelector('.answer').innerHTML = said(copy(d.copy));
  });
  $('box').addEventListener('input', () => { const b = $('box').querySelector('[data-drop]'); b.disabled = $('typed').value.trim().toLowerCase() !== b.dataset.drop; });

  Object.assign(Game, { week, people });
})(window.Game);
