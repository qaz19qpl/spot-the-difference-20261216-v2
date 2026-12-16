// audio.js — tiny WebAudio chimes, no sound files needed.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(gain, t + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sfx = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  find(combo = 1) {
    const base = 660 + Math.min(combo, 8) * 55;
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
  },
  wrong() { tone(180, 0, 0.22, 'triangle', 0.14); tone(140, 0.08, 0.26, 'triangle', 0.12); },
  hint() { tone(1180, 0, 0.35, 'sine', 0.1); tone(1560, 0.12, 0.4, 'sine', 0.08); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.5, 'sine', 0.16)); },
  click() { tone(880, 0, 0.08, 'sine', 0.07); },
};
