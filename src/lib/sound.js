/**
 * Zero-dependency Web Audio API tactile sound synthesizer.
 * Generates instant, low-latency mechanical clicks, telemetry blips,
 * and ambient resonant sweeps without any external audio files.
 * Includes localStorage persistence and reactive listener support.
 */

let audioCtx = null;
let soundEnabled = typeof window !== "undefined"
  ? window.localStorage?.getItem("mg_sound_enabled") === "true"
  : false;

const listeners = new Set();

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn(soundEnabled);
    } catch {
      // Ignore listener error
    }
  });
}

function getContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function subscribeSound(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  if (typeof window !== "undefined") {
    try {
      window.localStorage?.setItem("mg_sound_enabled", String(soundEnabled));
    } catch {
      // Storage unavailable
    }
  }
  notifyListeners();
  if (soundEnabled) {
    getContext();
    playBlip(660);
  }
  return soundEnabled;
}

export function setSoundEnabled(val) {
  soundEnabled = Boolean(val);
  if (typeof window !== "undefined") {
    try {
      window.localStorage?.setItem("mg_sound_enabled", String(soundEnabled));
    } catch {
      // Storage unavailable
    }
  }
  notifyListeners();
  if (soundEnabled) getContext();
}

/**
 * Crisp physical tactile click (relay micro-switch)
 */
export function playClick() {
  if (!soundEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.035);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.04);
  } catch {
    // Audio context safe fallback
  }
}

/**
 * Futuristic telemetry blip
 */
export function playBlip(freq = 880) {
  if (!soundEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.07);
  } catch {
    // Safe
  }
}

/**
 * Sub-harmonic pulse for mode switches
 */
export function playPulse() {
  if (!soundEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(90, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.18);

    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.19);
  } catch {
    // Safe
  }
}

/**
 * High-tech chirp for packet relay routing
 */
export function playPacketHop() {
  if (!soundEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(2200, ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // Safe
  }
}
