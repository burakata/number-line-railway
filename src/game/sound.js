/* Every sound except the story voices, made in the browser with no recordings. */
(function (Game) {
  'use strict';

  const { state } = Game;

  let audio;
  function note(freq, at = 0, len = 0.12, type = 'triangle', vol = 0.16) {
    if (!state.save.sound) return;
    try {
      audio = audio || new AudioContext();
      if (audio.state === 'suspended') audio.resume();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
    } catch { /* no audio device */ }
  }
  function steam() { // a burst of filtered noise
    if (!state.save.sound) return;
    try {
      audio = audio || new AudioContext();
      const len = audio.sampleRate * 0.5, b = audio.createBuffer(1, len, audio.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
      const n = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
      n.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(3200, audio.currentTime); f.frequency.exponentialRampToValueAtTime(240, audio.currentTime + 0.45); g.gain.value = 0.32;
      n.connect(f).connect(g).connect(audio.destination); n.start();
    } catch { /* no audio device */ }
  }
  const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  const sounds = {
    right: (streak) => { const f = 392 * 2 ** (scale[Math.min(streak, 10)] / 12); note(f); note(f * 1.5, 0.05, 0.14); },
    wrong: () => { note(150, 0, 0.25, 'sawtooth', 0.09); note(110, 0.09, 0.3, 'sawtooth', 0.09); },
    station: () => { note(659, 0, 0.45, 'sine', 0.2); note(523, 0.24, 0.7, 'sine', 0.2); },
    light: (i) => note(i === 2 ? 880 : 440, 0, i === 2 ? 0.4 : 0.14, 'square', 0.06),
    horn: () => { for (const f of [311, 370, 466]) note(f, 0, 0.6, 'sawtooth', 0.05); },
    blast: (streak) => { steam(); sounds.right(streak); note(92, 0.14, 0.3, 'sine', 0.3); },
    jump: () => note(330, 0, 0.1, 'sine', 0.12),
    coal: (n) => note(523 * 2 ** (scale[n % 6] / 12), 0, 0.12, 'triangle', 0.13),
    spill: () => { note(98, 0, 0.3, 'sawtooth', 0.1); note(73, 0.06, 0.3, 'sine', 0.25); },
    clank: () => { note(1180, 0, 0.09, 'square', 0.05); note(420, 0.01, 0.16, 'triangle', 0.16); },
    gem: (size, bright) => { steam(); [523, 659, 784, 1047, 1319].slice(0, 3 + size).forEach((f, i) => note(f * (bright ? 1.5 : 1), 0.16 + i * 0.07, 0.5, 'sine', 0.13)); if (bright) note(2637, 0.55, 0.7, 'sine', 0.05); },
    pick: () => note(294, 0, 0.12, 'triangle', 0.16),
    lamp: () => { note(330, 0, 0.18, 'triangle', 0.18); note(247, 0.16, 0.45, 'triangle', 0.18); },
    finish: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.11, 0.35)),
  };

  Object.assign(Game, { note, sounds });
})(window.Game);
