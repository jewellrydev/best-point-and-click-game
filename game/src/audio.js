// audio.js — all sound is synthesized with WebAudio: no audio files ship in the
// game. A soft wind bed, a click blip, a success chime and a gull's cry.

let actx = null;
let windNodes = null;
let muted = false;

function ensureCtx() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
  }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}

// Unlock audio on the first user gesture; also starts the wind bed.
export function unlockAudio() {
  const ctx = ensureCtx();
  if (!ctx || windNodes) return;
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    last = last * 0.98 + (Math.random() * 2 - 1) * 0.02;
    data[i] = last * 3;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const filt = ctx.createBiquadFilter();
  filt.type = 'lowpass';
  filt.frequency.value = 320;
  const gain = ctx.createGain();
  gain.gain.value = 0.05;
  src.connect(filt);
  filt.connect(gain);
  gain.connect(ctx.destination);
  src.start();
  windNodes = { src, gain };
  // slow swell, like weather coming in off the sea
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.02;
  lfo.connect(lfoGain);
  lfoGain.connect(gain.gain);
  lfo.start();
}

function tone(freq, dur, type, vol, when = 0) {
  const ctx = ensureCtx();
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + when;
  const o = ctx.createOscillator();
  o.type = type || 'sine';
  o.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

export function playClick() {
  tone(620, 0.07, 'triangle', 0.05);
}

export function playPickup() {
  tone(523, 0.12, 'sine', 0.07);
  tone(784, 0.16, 'sine', 0.06, 0.07);
}

export function playSuccess() {
  tone(523, 0.2, 'sine', 0.07);
  tone(659, 0.2, 'sine', 0.07, 0.09);
  tone(784, 0.34, 'sine', 0.08, 0.18);
}

export function playGull() {
  const ctx = ensureCtx();
  if (!ctx || muted) return;
  const t0 = ctx.currentTime;
  const o = ctx.createOscillator();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(1400, t0);
  o.frequency.exponentialRampToValueAtTime(900, t0 + 0.18);
  o.frequency.exponentialRampToValueAtTime(1500, t0 + 0.3);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(0.03, t0 + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(t0);
  o.stop(t0 + 0.35);
}

export function playLampLit() {
  tone(392, 0.5, 'sine', 0.07);
  tone(587, 0.6, 'sine', 0.06, 0.12);
  tone(784, 0.9, 'sine', 0.07, 0.24);
}

export function toggleMute() {
  muted = !muted;
  if (windNodes) windNodes.gain.gain.value = muted ? 0 : 0.05;
  return muted;
}
