// Web Audio API procedural mechanical switch & tactile sound effects
// 100% synthesized: 0 external audio files, 0 network latency, zero dependencies.

const SOUND_MUTE_KEY = "v5:sound-muted";
export const SOUND_TOGGLE_EVENT = "v5:sound-toggle";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundMuted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(SOUND_MUTE_KEY) === "true";
  } catch {
    return false;
  }
}

export function toggleSoundMuted(): boolean {
  if (typeof window === "undefined") return false;
  const current = isSoundMuted();
  const next = !current;
  try {
    localStorage.setItem(SOUND_MUTE_KEY, next ? "true" : "false");
    window.dispatchEvent(
      new CustomEvent(SOUND_TOGGLE_EVENT, { detail: { muted: next } }),
    );
  } catch {}
  if (!next) {
    // Play a confirmation click when unmuting
    playSwitch();
  }
  return next;
}

/**
 * Mechanical Keyboard Keypress (Clack)
 * Simulates a Cherry MX / tactile mechanical switch with randomized micro-pitch
 */
export function playKeyClick() {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const jitter = 0.94 + Math.random() * 0.12;

  // 1. Noise transient (the mechanical snap / actuation)
  const bufferSize = Math.floor(ctx.sampleRate * 0.015);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.playbackRate.setValueAtTime(jitter, now);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(2200 * jitter, now);
  filter.Q.setValueAtTime(3.5, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.08, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);

  // 2. Body resonance (the keycap plastic bottom-out)
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(380 * jitter, now);
  osc.frequency.exponentialRampToValueAtTime(140 * jitter, now + 0.018);

  oscGain.gain.setValueAtTime(0.06, now);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.02);
}

/**
 * Tactile Switch Toggle / Navigation Click
 * A punchy mechanical toggle click for buttons, pills, and filter tabs
 */
export function playSwitch() {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // High snap
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = "triangle";
  osc1.frequency.setValueAtTime(1200, now);
  osc1.frequency.exponentialRampToValueAtTime(320, now + 0.025);

  gain1.gain.setValueAtTime(0.12, now);
  gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + 0.03);

  // Low mechanical thud
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(180, now);
  osc2.frequency.exponentialRampToValueAtTime(60, now + 0.035);

  gain2.gain.setValueAtTime(0.15, now);
  gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(now);
  osc2.stop(now + 0.04);
}

/**
 * Rotary Dial / Knob Tick
 * Ultra-short detent click for frequency tuner knobs and dials
 */
export function playKnobTick() {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(2800 + Math.random() * 400, now);

  gain.gain.setValueAtTime(0.07, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.008);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.01);
}

/**
 * Retro Terminal CRT Beep
 * Classic command line acknowledgement chirp
 */
export function playBeep() {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "square";
  osc.frequency.setValueAtTime(780, now);
  osc.frequency.exponentialRampToValueAtTime(390, now + 0.05);

  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.06);
}

/**
 * Stamp / Ledger Seal Clack
 * Heavier physical punch for signing guestbook or locking in actions
 */
export function playStamp() {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Impact snap
  const snap = ctx.createOscillator();
  const snapGain = ctx.createGain();
  snap.type = "triangle";
  snap.frequency.setValueAtTime(600, now);
  snap.frequency.exponentialRampToValueAtTime(80, now + 0.06);

  snapGain.gain.setValueAtTime(0.2, now);
  snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

  snap.connect(snapGain);
  snapGain.connect(ctx.destination);
  snap.start(now);
  snap.stop(now + 0.07);

  // Sub thud
  const thud = ctx.createOscillator();
  const thudGain = ctx.createGain();
  thud.type = "sine";
  thud.frequency.setValueAtTime(110, now);
  thud.frequency.exponentialRampToValueAtTime(30, now + 0.12);

  thudGain.gain.setValueAtTime(0.25, now);
  thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

  thud.connect(thudGain);
  thudGain.connect(ctx.destination);
  thud.start(now);
  thud.stop(now + 0.13);
}

/**
 * Victory / Success Chime
 * Warm pentatonic chord for game victories and achievements
 */
export function playChime() {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

  notes.forEach((freq, idx) => {
    const noteTime = now + idx * 0.06;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, noteTime);

    gain.gain.setValueAtTime(0.05, noteTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteTime + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(noteTime);
    osc.stop(noteTime + 0.4);
  });
}
