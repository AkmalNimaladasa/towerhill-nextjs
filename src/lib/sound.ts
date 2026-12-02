/**
 * Original, synthesised interface sounds (Web Audio API). No audio files, no licensing.
 * Audio is off until the visitor turns it on; the AudioContext is only created after
 * that explicit click, which also satisfies browser autoplay rules.
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = false;

export const SOUND_KEY = "th-sound";

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (on) ensure();
  try {
    localStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {}
}

export function isSoundEnabled() {
  return enabled;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", peak = 0.5) {
  const c = ensure();
  if (!c || !master) return;
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function air(dur = 0.5, from = 400, to = 2400, peak = 0.22) {
  const c = ensure();
  if (!c || !master) return;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = 1.4;
  const t = c.currentTime;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + dur * 0.4);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master);
  src.start(t);
}

export const sfx = {
  /** Navigation hover/tick */
  tick: () => enabled && tone(1760, 0, 0.06, "sine", 0.18),
  /** Button press */
  press: () => enabled && (tone(520, 0, 0.09, "triangle", 0.35), tone(780, 0.03, 0.08, "sine", 0.2)),
  /** Selection made (programme, filter, option) */
  select: () => enabled && (tone(660, 0, 0.12, "sine", 0.3), tone(990, 0.06, 0.14, "sine", 0.22)),
  /** Page transition */
  whoosh: () => enabled && air(0.45, 300, 1800, 0.12),
  /** Step completed */
  step: () => enabled && (tone(587, 0, 0.14, "sine", 0.3), tone(880, 0.08, 0.18, "sine", 0.25)),
  /** Enquiry ready: a soft major arpeggio */
  chime: () => {
    if (!enabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.9, "sine", 0.26));
  },
};
