/* Show me: a worked example, one step for each tap. Nothing here counts as an answer. */
(function (Game) {
  'use strict';

  const { STATIONS, fmt } = Questions;
  const { $, live, main, rich, picture, unbroken, start } = Game;

  // missed: the question it was opened from, after a mistake. The example is then of the same kind.
  function showMe(n, missed) {
    const L = Explain.lesson(n, missed), d = $('lesson'), r = live(); // r: a run that waits behind it
    if (!L || d.open || r && r.paused) return;
    if (r) r.paused = true;
    const end = L.steps.length - 1, wait = !r ? '' : r.daily ? " Today's train will wait for you." : r.mine ? ' Your stones stay in the cabinet.' : ' It starts a new set.';
    let at = 0, since = performance.now();
    d.innerHTML = `<h2 id="lessonTitle">Show me: ${STATIONS[n].name}</h2>
      <div class="worked"><div class="sum long">${rich(L.text, '<span class="slot"></span>')}</div><div class="see">${L.steps.map((x) => picture(x.see)).join('')}</div><ol>${L.steps.map((x) => `<li>${unbroken(x.say)}</li>`).join('')}</ol></div>
      <div class="row"><button type="button" class="go" data-step autofocus></button><button type="button" class="plain" data-other></button><p class="after"><b>Try it</b> is 10 questions with no clock.${wait}</p></div><p class="sr" role="status"></p>`;
    const go = d.querySelector('[data-step]'), other = d.querySelector('[data-other]');
    const paint = () => {
      d.querySelectorAll('li').forEach((li, i) => { li.className = i < at ? 'on' : i === at ? 'on now' : ''; });
      d.querySelectorAll('.see > *').forEach((v, i) => v.classList.toggle('on', i === at));
      d.querySelector('.after').classList.toggle('on', at === end);
      go.textContent = at < end ? 'Next step' : r ? 'Carry on' : 'Try it'; // the same spot never leaves a run by accident
      other.textContent = at === end && r ? 'Try it' : 'Close';
      if (at === end) d.querySelector('.slot').textContent = fmt(L.answer);
      d.querySelector('[role=status]').textContent = L.steps[at].say.replace(/[{}]/g, '');
    };
    const tryIt = () => { d.close(); start('practice', [n]); };
    go.addEventListener('click', () => {
      if (performance.now() - since < 300) return; // one tap, one step
      since = performance.now();
      if (at < end) { at++; paint(); } else if (r) d.close(); else tryIt();
    });
    other.addEventListener('click', () => { if (at === end && r) tryIt(); else d.close(); });
    paint(); d.showModal(); d.scrollTop = 0;
  }
  $('lesson').addEventListener('close', () => { const r = live(); if (r) { r.paused = false; main.focus({ preventScroll: true }); } });

  Object.assign(Game, { showMe });
})(window.Game);
