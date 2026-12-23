/* Speaks the story. Every line has a recording in src/voices. If one is missing or
   will not play, a voice already on the device reads it instead. Voices that send
   text to an online service are never used, so nothing leaves the device. */
(function (root) {
  'use strict';

  // Voice names give no other clue to how deep they sound.
  const DEEP = /george|daniel|arthur|oliver|ryan|thomas|david|mark|james|alex|fred|gordon|aaron|\bmale/i;
  const JOKE = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eloquence/i;

  // British voices if there are any, otherwise any other English ones.
  function usable(voices) {
    const english = voices.filter((v) => v.localService && /^en\b/i.test(v.lang.replace('_', '-')) && !JOKE.test(v.name));
    const british = english.filter((v) => /^en-gb/i.test(v.lang.replace('_', '-')));
    return british.length ? british : english;
  }

  /* Gives each person the same voice every time: a real voice of the right depth,
     then a small shift in pitch and pace so neighbours do not sound alike. */
  function cast(who, deep, voices) {
    const list = usable(voices);
    if (!list.length) return null;
    const seed = [...who].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
    const fits = list.filter((v) => DEEP.test(v.name) === deep);
    const from = fits.length ? fits : list;
    const shift = ((seed % 7) - 3) * 0.05;
    const base = fits.length ? 1.05 : deep ? 0.8 : 1.3; // no voice of that depth: bend the pitch instead
    return { voice: from[seed % from.length], pitch: +(base + shift).toFixed(2), rate: 0.9 + (Math.floor(seed / 7) % 3) * 0.04 };
  }

  // The name depends on the words, so a changed line can never play an old recording.
  function fileFor(who, words) {
    let h = 5381;
    for (const c of words) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
    return `${who.toLowerCase().replace(/[^a-z]+/g, '-')}-${h.toString(36)}.mp3`;
  }

  const synth = root.speechSynthesis;
  let timer, clip, ahead, turn = 0;
  if (synth) synth.getVoices(); // the first call starts loading the list

  function stop() {
    turn++;
    clearTimeout(timer);
    if (clip) { clip.pause(); clip = null; }
    if (synth) synth.cancel();
  }

  const recording = (who, words) => { const a = new Audio(`src/voices/${fileFor(who, words)}`); a.preload = 'auto'; return a; };
  // Fetches the next line early so it starts at once.
  function prepare(who, words) { ahead = { words, sound: recording(who, words) }; }

  // talking(true/false) reports when the voice really starts and ends.
  function say(who, deep, words, { wait = 0, talking = () => {} } = {}) {
    stop();
    const mine = turn;
    const sound = ahead && ahead.words === words ? ahead.sound : recording(who, words);
    ahead = null;
    clip = sound;
    timer = setTimeout(() => {
      sound.onplaying = () => mine === turn && talking(true);
      sound.onended = () => mine === turn && talking(false);
      sound.play().catch((e) => {
        // Not allowed yet or stopped on purpose: stay quiet. Anything else: use a device voice.
        if (mine === turn && e.name !== 'NotAllowedError' && e.name !== 'AbortError') device(who, deep, words, talking);
      });
    }, wait);
  }

  function device(who, deep, words, talking) {
    if (!synth) return;
    const mine = turn;
    // A short gap: some browsers drop speech that directly follows a cancel.
    timer = setTimeout(() => {
      const part = cast(who, deep, synth.getVoices());
      if (!part) return;
      const u = new SpeechSynthesisUtterance(words);
      Object.assign(u, { voice: part.voice, lang: part.voice.lang, pitch: part.pitch, rate: part.rate });
      u.onstart = () => mine === turn && talking(true);
      u.onend = u.onerror = () => mine === turn && talking(false);
      synth.speak(u);
    }, 80);
  }

  const api = { usable, cast, fileFor, prepare, say, stop };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Voice = api;
})(typeof window !== 'undefined' ? window : globalThis);
