/* The front page, which comes first and explains the game. */
(function (Game) {
  'use strict';

  const { YEARS } = Questions;
  const { LINES, STOPS } = Story;
  const { state, body, scene, show, MODES, freshen } = Game;

  let tour = 0;
  function landing() {
    state.run = null; tour = 0; freshen();
    const y = state.save.year;
    body.dataset.year = 0;
    scene.setPlace(0); scene.setPower(1); scene.atPlatform('Number Line', true);
    const list = (n) => YEARS[n].stations.map((s) => `<li>${s.name}</li>`).join('');
    show('landing', `
      <section class="hero"><h1>Number Line</h1><p>Fast maths for Years 1 to 6. Every right answer helps to wake up a sleeping railway.</p>
        <div class="row"><button type="button" class="go big" data-act="play">${y === null || Game.many() ? 'Play' : `Carry on in Year ${y + 1}`}</button><a class="plain" href="#how">How it works</a></div></section>
      <div class="sheet">
        <section class="how" id="how"><h2>How to play</h2>
          <ol><li><b>Choose your year and a station</b>Each station on the map is a topic. Practise one, mix a few, or let the whole line come to you.</li>
            <li><b>Take today's train</b>24 questions, no clock. It brings back the ones you missed on other days.</li>
            <li><b>Answer quickly</b>Quick right answers make the questions harder. After a mistake you see the right answer, and that question comes back later.</li>
            <li><b>Light the stations</b>Finish a topic in a game, or get 8 out of 10 when you practise it, and its station lights up. The person who lives there comes out to thank you.</li></ol></section>
        <section class="feature"><img src="src/img/clear.jpg" width="1200" height="640" alt="A green steam train facing a heap of rocks on the track">
          <div><h2>${MODES.clear.name}</h2><p>Something is always on the track: rocks, logs, snow, a few stubborn goats. Choose the right answer and a blast of steam clears the way. A wrong or late answer puts out one of your three lamps.</p><p>Clear 20 blocks to finish the run.</p></div></section>
        <section class="feature turn"><img src="src/img/mine.jpg" width="1200" height="640" loading="lazy" alt="A lantern-lit cave where a red stone rises out of a rock that has just split open">
          <div><h2>${MODES.mine.name}</h2><p>Three rocks wait in the wall. A bigger one has a harder question and a rarer stone inside. Three right in a row bring out a shining one, and so does putting an old mistake right.</p><p>There are 12 to find. Each has its own place in your cabinet, where you can turn it round and look inside.</p></div></section>
        <section class="ways"><h2>Five more ways to play</h2><ul>${Object.entries(MODES).slice(2).map(([, m]) => `<li>${m.icon}<div><b>${m.name}</b>${m.about}</div></li>`).join('')}</ul>
        <p class="after"><b>Then a short game.</b> Get 5 or more right in any of them and you earn a ride on Wren's hand truck. Jump the logs and pick up coal for extra miles.</p></section>
        <section class="learn"><h2>What each year practises</h2><p>Topics follow the National Curriculum in England.</p>
          <div class="years">${YEARS.map((v, n) => `<button type="button" data-year="${n}"><b>Year ${n + 1}</b><span class="line">${LINES[n]}</span><ul>${list(n)}</ul></button>`).join('')}</div></section>
        <section class="feature turn"><img src="src/img/story.jpg" width="1200" height="640" loading="lazy" alt="A lit station with flags, and a person on the platform beside the train">
          <div><h2>36 stations, 36 people</h2><p>The railway closed years ago. Wren the signaller needs a driver who can bring it back. Each person you meet says a sentence or two aloud, and you can skip them at any time.</p></div></section>
        <section class="adults"><h2>For parents and teachers</h2><dl>
          <div><dt>No account and no adverts</dt><dd>Children do not give a name or an email address. Up to four can play here, each with a picture of their own.</dd></div>
          <div><dt>Progress stays in this browser</dt><dd>Nothing is sent anywhere. You can save a copy in a file and put it back here or on another device.</dd></div>
          <div><dt>The level adjusts</dt><dd>Two quick right answers move a topic up a stage. Two mistakes move it down.</dd></div>
          <div><dt>Not sure about the clock?</dt><dd>Today's train and Practice have no timer. They give a tip after each mistake.</dd></div>
          <div><dt>Classroom friendly</dt><dd>Sound can be switched off. Everything works with a keyboard, a mouse or touch.</dd></div>
          <div><dt>Ready for the Year 4 check</dt><dd>From Year 4 the tables check has 25 questions with 6 seconds each, the same as the national one. Younger children get only the tables they have met.</dd></div></dl>
          <div class="row"><button type="button" class="go big" data-act="play">${y === null || Game.many() ? 'Play' : 'Carry on'}</button><button type="button" class="plain" data-act="report">See what they know</button></div></section>
      </div>`);
    scene.setSpeed(38);
  }
  function drift(dt) { // while the front page is open, a station goes by now and then
    if (body.dataset.view === 'landing' && (tour += dt) > 11) { tour = 0; scene.passStation(STOPS[Math.floor(Math.random() * 6)].place, true); }
  }

  Object.assign(Game, { landing, drift });
})(window.Game);
