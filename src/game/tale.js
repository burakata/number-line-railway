/* Story moments: the people of the railway say a sentence or two. */
(function (Game) {
  'use strict';

  const { STATIONS, STAGES } = Questions;
  const { STOPS } = Story;
  const { body, show, scene, $, main, state, openOn, hereOf, sounds } = Game;

  let tell = null;
  // steps: [{ beat: [who, job, words], n }]. With a station number n, the train calls there and its lights come on.
  function story(year, steps, done) {
    let i = -1, at = null;
    const began = performance.now();
    body.dataset.year = year;
    show('story', '<section class="tale"><p class="who" id="who"></p><p class="words" id="words"></p><div class="row"><button type="button" class="go" data-act="next">Next</button><button type="button" class="plain" data-act="hear">Read it to me</button><button type="button" class="linkish" data-act="skip">Skip</button></div></section>');
    tell = {
      next() {
        if (i === 0 && performance.now() - began < 500) return; // a last Enter from the run
        if (++i >= steps.length) return tell.end();
        const { beat: [who, job, words], n } = steps[i];
        if (n !== undefined && n !== at) {
          at = n;
          const y = STATIONS[n].year;
          body.dataset.year = y;
          scene.setPlace(y); scene.setPower(openOn(y) / 6); scene.atPlatform(STOPS[n].place, false);
          scene.openStation(); sounds.station();
        } else if (n === undefined && at !== null) {
          scene.atPlatform(STOPS[at].place, true, 'wren');
        } else if (i === 0) { scene.setPlace(year); scene.setPower(openOn(year) / 6); scene.atPlatform(STOPS[Math.floor(hereOf(year) / STAGES)].place, false, 'wren'); }
        $('who').innerHTML = `<b>${who}</b> ${job}`;
        $('words').textContent = words;
        main.querySelector('[data-act=next]').textContent = i === steps.length - 1 ? 'Carry on' : 'Next';
        main.querySelector('[data-act=skip]').hidden = i === steps.length - 1;
        main.querySelector('[data-act=next]').focus({ preventScroll: true });
        if (state.save.sound) tell.hear(n === undefined ? 250 : 1100); // let the station chime finish first
        else { Voice.stop(); $('live').textContent = `${who}: ${words}`; }
        if (state.save.sound && steps[i + 1]) Voice.prepare(steps[i + 1].beat[0], steps[i + 1].beat[2]);
      },
      hear(wait = 0) {
        const { beat: [who, , words] } = steps[i];
        scene.setTalking(false);
        Voice.say(who, Story.DEEP.has(who), words, { wait, talking: (on) => scene.setTalking(on) });
      },
      end() { Voice.stop(); scene.setTalking(false); tell = null; done(); },
    };
    tell.next();
  }

  // What to show after a run that opened stations: at most two people, then Wren if a line is complete.
  function moments(opened) {
    const steps = opened.slice(-2).map((n) => ({ n, beat: [STOPS[n].who, `${STOPS[n].job}, ${STOPS[n].place}`, STOPS[n].line] }));
    const complete = [...new Set(opened.map((n) => STATIONS[n].year))].filter((y) => openOn(y) === 6);
    for (const y of complete) { // straight after the last person on that line
      const after = steps.findLastIndex((x) => x.n !== undefined && STATIONS[x.n].year === y);
      steps.splice(after < 0 ? steps.length : after + 1, 0, { beat: Story.lineOpen(y) });
    }
    if (complete.length && STATIONS.every((s) => state.save.open[s.id])) steps.push({ beat: Story.allOpen });
    return steps;
  }
  const telling = () => tell; // the moment on screen, for its buttons

  Object.assign(Game, { story, moments, telling });
})(window.Game);
