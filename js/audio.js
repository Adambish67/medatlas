// Tiny square-wave chiptune effects. No audio files.
import { load, save } from './store.js';

let ctx;
function ac() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export const sound = {
  get on() { return load().sound; },
  toggle() { const s = load(); s.sound = !s.sound; save(); if (s.sound) sfx.select(); return s.sound; },
};

function tone(freq, dur = 0.08, { type = 'square', vol = 0.05, delay = 0, slide = 0 } = {}) {
  if (!sound.on) return;
  const a = ac(); if (!a) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
const seq = (notes, step = 0.07, opts = {}) =>
  notes.forEach((f, i) => f && tone(f, step * 1.1, { ...opts, delay: i * step }));

const N = { C4: 262, D4: 294, E4: 330, F4: 349, G4: 392, A4: 440, B4: 494, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784, A5: 880, B5: 988, C6: 1047, E6: 1319, G6: 1568 };

export const sfx = {
  hover: () => tone(1200, 0.025, { vol: 0.015 }),
  select: () => tone(880, 0.05, { vol: 0.04, slide: 300 }),
  pin: () => { tone(660, 0.05); tone(990, 0.07, { delay: 0.05 }); },
  lock: () => seq([N.G4, N.C5], 0.06),
  start: () => seq([N.C5, N.E5, N.G5, N.C6, 0, N.G5, N.C6], 0.08),
  coin: () => { tone(988, 0.07); tone(1319, 0.25, { delay: 0.07 }); },
  miss: () => { tone(220, 0.18, { type: 'sawtooth', vol: 0.04, slide: -120 }); tone(147, 0.25, { type: 'sawtooth', vol: 0.04, delay: 0.16, slide: -60 }); },
  tier: name => ({
    familiar: () => seq([N.C5, N.E5, N.G5], 0.07),
    uncommon: () => seq([N.C5, N.E5, N.G5, N.C6], 0.07),
    rare: () => seq([N.E5, N.G5, N.B5, N.E6], 0.07, { vol: 0.055 }),
    legendary: () => { seq([N.C5, N.E5, N.G5, N.C6, N.E6, N.G6], 0.06, { vol: 0.06 }); seq([N.C4, 0, N.G4, 0, N.C5], 0.07, { type: 'triangle', vol: 0.08 }); },
  }[name] || (() => {}))(),
  warm: p => tone(300 + p * 7, 0.12, { vol: 0.045, slide: p > 50 ? 200 : -100 }),
  clue: () => seq([N.A4, N.D5], 0.05, { type: 'triangle', vol: 0.07 }),
  win: () => { seq([N.G4, N.C5, N.E5, N.G5, 0, N.E5, N.G5, N.C6], 0.09, { vol: 0.055 }); seq([N.C4, 0, N.E4, 0, N.G4, 0, N.C5], 0.09, { type: 'triangle', vol: 0.08 }); },
  lose: () => seq([N.G4, N.F4, N.E4, N.D4, N.C4], 0.14, { type: 'triangle', vol: 0.09 }),
  fanfare: () => { seq([N.C5, N.C5, N.C5, N.C5, 0, N.A4, 0, N.B4, 0, N.C5, 0, N.B4, N.C5], 0.075, { vol: 0.05 }); },
  tick: () => tone(1500, 0.015, { vol: 0.012 }),
};
