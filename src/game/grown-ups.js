/* The page for grown-ups: what the child knows and what to ask away from the screen. */
(function (Game) {
  'use strict';

  const { fmt } = Questions;
  const { state, body, show, scene, $, today, rich, book, nameOf, freshen } = Game;

  // note: what has just happened to the players or their copies (copies.js)
  function report(note, bad) {
    state.run = null; freshen();
    const y = state.save.year ?? 0, p = Memory.report(state.save.know, today(), y), WORDS = { new: 'Not met yet', started: 'Just started', tricky: 'Needs help', slow: 'Getting there', quick: 'Going well' };
    const mark = { new: '', tricky: '!', slow: '•', quick: '✓' }, nums = Array.from({ length: 11 }, (_, i) => i + 2);
    const date = (d, o) => new Date(d * 864e5).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
    const played = p.days.filter((d) => d.asked), asked = played.reduce((n, d) => n + d.asked, 0), most = Math.max(24, ...p.days.map((d) => d.asked));
    const title = !p.played ? 'Nothing to show yet' : p.table ? `Work on the ${p.table} times table` : p.skill ? `Work on: ${p.skill.name.toLowerCase()}` : p.home.length ? 'Nearly there' : 'Going well';
    const lead = !p.played ? "Today's train or Practice fills this page. The Goods Yard earns miles, but it does not show here." : p.table ? 'More mistakes come from it than from any other table.' : p.skill ? rich(p.skill.tip) : p.home.length ? 'All right lately. A few still need another go.' : 'No mistakes are waiting to come back.';
    body.dataset.year = y;
    show('results', `<section class="results grown"><div class="wide"><h2 tabindex="-1" id="resultTitle">${title}</h2><p class="lead">${lead}</p>${Game.many() ? `<p>For the player with the ${nameOf(book.now).toLowerCase()}.</p>` : ''}</div>
      ${p.played ? Game.week(state.save.know, y) : ''}
      ${Game.people(note, bad)}
      ${p.played ? `<div>
        ${p.home.length ? `<h3>Ask these away from the screen</h3><ul class="asks">${p.home.map((h) => `<li>${h.text}<b>${fmt(h.answer)}</b></li>`).join('')}</ul>` : ''}
        <h3>Last two weeks</h3><p>${asked} ${asked === 1 ? 'question' : 'questions'} on ${played.length} ${played.length === 1 ? 'day' : 'days'}. ${p.tomorrow ? `${p.tomorrow} due to come back tomorrow.` : ''}</p>
        <ol class="days">${p.days.map((d) => `<li aria-label="${date(d.day, { weekday: 'long', day: 'numeric', month: 'long' })}: ${d.asked ? `${d.right} of ${d.asked} right` : 'did not play'}" title="${d.asked ? `${d.right} of ${d.asked} right` : 'Did not play'}"><i style="height:${Math.round((d.asked / most) * 100)}%"><u style="height:${d.asked ? Math.round((d.right / d.asked) * 100) : 0}%"></u></i><span>${date(d.day, { weekday: 'narrow' })}</span></li>`).join('')}</ol>
        <p class="fine">Tall bars mean more questions. The dark part is right first time.</p>
        <h3>Topics</h3><ul class="states">${p.topics.map((v) => `<li><span>${v.station.name}${v.station.year === y ? '' : ` <small>Year ${v.station.year + 1}</small>`}</span><b class="s-${v.state}">${WORDS[v.state]}</b></li>`).join('')}</ul></div>
      <div><h3>Times tables</h3><table class="grid"><thead><tr><td>×</td>${nums.map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${nums.map((a) => `<tr><th scope="row">${a}</th>${nums.map((b) => { const c = p.cell(a, b); return `<td class="s-${c}" title="${a} × ${b}: ${WORDS[c]}"><span aria-hidden="true">${mark[c]}</span><span class="sr">${WORDS[c]}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table>
        <ul class="key">${['quick', 'slow', 'tricky', 'new'].map((c) => `<li><i class="s-${c}">${mark[c]}</i>${{ quick: 'Quick and right on two different days', slow: 'Right, but not yet quick on two different days', tricky: 'Missed, and coming back', new: 'Not met yet' }[c]}</li>`).join('')}</ul>
        <p class="fine">A missed question comes back the next day, then after 2, 4, 8 and 16 days while it stays right. This page is kept in this browser only.</p></div>` : ''}
      <div class="row wide"><button type="button" class="go" data-act="home">Back to the game</button></div></section>`);
    scene.setPlace(y); scene.setSpeed(0);
    $('resultTitle').focus({ preventScroll: true });
    if (note) $('copies').scrollIntoView({ block: 'start' });
  }

  Object.assign(Game, { report });
})(window.Game);
