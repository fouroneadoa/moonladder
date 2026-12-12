// MOONLADDER sound: tiny WebAudio synth, no assets. Bamboo knocks
// for rungs, a coin arpeggio for banks, a saw buzz for cuts.
let ctx = null;
let muted = false;

function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.12, when = 0, slideTo = null) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export const sfx = {
  rung(height) {
    const base = 320 + Math.min(480, height * 4);
    tone(base, 0.14, "triangle", 0.16);
    tone(base * 2, 0.08, "sine", 0.06, 0.02);
  },
  hit() {
    tone(180, 0.16, "square", 0.08, 0, 90);
    tone(720, 0.07, "triangle", 0.1, 0.01);
  },
  block() {
    tone(240, 0.12, "triangle", 0.12);
    tone(360, 0.1, "triangle", 0.08, 0.05);
  },
  bank() {
    [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0.16, "sine", 0.12, i * 0.07));
  },
  saw() {
    tone(1400, 0.3, "sawtooth", 0.05, 0, 500);
    tone(1500, 0.3, "sawtooth", 0.04, 0.05, 620);
  },
  hurt() {
    tone(220, 0.22, "square", 0.09, 0, 130);
  },
  draft() {
    tone(520, 0.12, "triangle", 0.12);
    tone(780, 0.16, "triangle", 0.12, 0.08);
  },
  win() {
    [523, 659, 784, 1046, 1318].forEach((f, i) =>
      tone(f, 0.3, "triangle", 0.13, i * 0.11));
  },
  lose() {
    [392, 330, 262, 196].forEach((f, i) => tone(f, 0.32, "triangle", 0.12, i * 0.14));
  },
  click() {
    tone(600, 0.05, "sine", 0.07);
  },
};
