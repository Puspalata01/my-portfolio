/**
 * Tactile Web Audio API sound engine for Puspalata's portfolio.
 * - Zero external audio files (instant, offline-ready, crisp foley).
 * - SFX defaults to ON (arms silently on first user gesture per browser autoplay rules).
 * - Ambient lo-fi studio chord bed is one click away in the navbar.
 */

const SFX_KEY = 'pp_portfolio_sfx';
const MUSIC_KEY = 'pp_portfolio_music';

let audioCtx = null;
let noiseBuffer = null;
let lastHoverTime = 0;

// Ambient music state
let musicGain = null;
let musicTimer = null;
let chordIndex = 0;
let musicActive = false;

const listeners = new Set();

function readStored(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    if (val === null) return fallback;
    return val === 'true';
  } catch {
    return fallback;
  }
}

function writeStored(key, val) {
  try {
    localStorage.setItem(key, String(val));
  } catch {
    // ignore storage errors
  }
}

let sfxEnabled = typeof window !== 'undefined' ? readStored(SFX_KEY, true) : true;
let musicEnabled = false; // Always starts paused until user clicks music button (clean UX)

function emit() {
  const snapshot = { sfxEnabled, musicEnabled };
  listeners.forEach((fn) => fn(snapshot));
}

export function subscribeAudioState(fn) {
  listeners.add(fn);
  fn({ sfxEnabled, musicEnabled });
  return () => listeners.delete(fn);
}

export function getAudioState() {
  return { sfxEnabled, musicEnabled };
}

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.4);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

/** Unlock AudioContext cleanly on the very first user interaction */
export function unlockAudio() {
  if (!sfxEnabled && !musicEnabled) return;
  getContext();
}

/** Delicate papery micro-tick on hover (throttled) */
export function playHover() {
  if (!sfxEnabled) return;
  const nowMs = performance.now();
  if (nowMs - lastHoverTime < 85) return;
  lastHoverTime = nowMs;

  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(1180, now);
  osc.frequency.exponentialRampToValueAtTime(860, now + 0.022);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.018, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.032);
}

/** Crisp tactile mechanical key-cap click */
export function playClick() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(560, now);
  osc.frequency.exponentialRampToValueAtTime(210, now + 0.045);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.055, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.06);
}

/** Soft airy whoosh + tiny metallic clasp clink for the hanging ID badge */
export function playSwing() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Airy lanyard whoosh
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 1.6;
  filter.frequency.setValueAtTime(380, now);
  filter.frequency.exponentialRampToValueAtTime(1100, now + 0.14);
  filter.frequency.exponentialRampToValueAtTime(340, now + 0.3);

  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.0001, now);
  nGain.gain.linearRampToValueAtTime(0.045, now + 0.08);
  nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.34);

  // Subtle metallic clasp ring
  [1760, 2637].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const start = now + idx * 0.018;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(idx === 0 ? 0.022 : 0.012, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.24);
  });
}

/** Soft paper folder flip when opening a project case file */
export function playFolderOpen() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Filtered paper rustle
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 1.2;
  filter.frequency.setValueAtTime(750, now);
  filter.frequency.exponentialRampToValueAtTime(2100, now + 0.14);

  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.0001, now);
  nGain.gain.linearRampToValueAtTime(0.05, now + 0.025);
  nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.2);

  // Soft warm pop underneath
  const osc = ctx.createOscillator();
  const oGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now + 0.02);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);

  oGain.gain.setValueAtTime(0.0001, now + 0.02);
  oGain.gain.linearRampToValueAtTime(0.032, now + 0.03);
  oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

  osc.connect(oGain);
  oGain.connect(ctx.destination);
  osc.start(now + 0.02);
  osc.stop(now + 0.14);
}

/** Crisp file-tab snap inside the project modal */
export function playTabSwitch() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(780, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.038);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.04, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/** Sticky note peel / grab lift */
export function playGrab() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(440, now + 0.055);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.042, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}

/** Soft tactile settle / thud when dropping a sticky note or desk card */
export function playDrop() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(200, now);
  osc.frequency.exponentialRampToValueAtTime(92, now + 0.075);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.05, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

/** Warm two-note sparkle chime (email copied, confirmation) */
export function playChime() {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // C6 -> E6 warm bell interval
  [
    { freq: 1046.5, delay: 0, dur: 0.36, vol: 0.045 },
    { freq: 1318.5, delay: 0.085, dur: 0.48, vol: 0.04 },
  ].forEach(({ freq, delay, dur, vol }) => {
    const t = now + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  });
}

function playToggleFeedback(enabled) {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  if (enabled) {
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.1);
  } else {
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.1);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.042, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

export function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  writeStored(SFX_KEY, sfxEnabled);
  playToggleFeedback(sfxEnabled);
  emit();
  return sfxEnabled;
}

// --- Dreamy Lo-Fi Rhodes Ambient Chord Pad ---
// Soft warm progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7
const AMBIENT_CHORDS = [
  [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  [164.81, 196.0, 246.94, 293.66, 392.0], // Em7
  [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
  [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
];

function scheduleAmbientChord() {
  if (!musicActive) return;
  const ctx = getContext();
  if (!ctx || !musicGain) return;

  const chord = AMBIENT_CHORDS[chordIndex % AMBIENT_CHORDS.length];
  chordIndex += 1;

  const now = ctx.currentTime;
  const duration = 5.4;

  // Gentle staggered electric-piano arpeggio strum
  chord.forEach((freq, i) => {
    const start = now + i * 0.11;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const noteGain = ctx.createGain();

    osc.type = i === 0 ? 'sine' : 'triangle';
    // Tiny organic detune for warmth
    osc.detune.value = (i - 2) * 2.2;
    osc.frequency.setValueAtTime(freq, start);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520 + i * 60, start);
    filter.frequency.exponentialRampToValueAtTime(340, start + duration);

    const peak = i === 0 ? 0.24 : 0.12;
    noteGain.gain.setValueAtTime(0.0001, start);
    noteGain.gain.linearRampToValueAtTime(peak, start + 0.65);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(musicGain);

    osc.start(start);
    osc.stop(start + duration + 0.08);
  });

  // Occasional soft high music-box sparkle note
  if (chordIndex % 2 === 0) {
    const sparkleFreq = chord[chord.length - 1] * 2;
    const t = now + 2.2;
    const osc = ctx.createOscillator();
    const sGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(sparkleFreq, t);
    sGain.gain.setValueAtTime(0.0001, t);
    sGain.gain.linearRampToValueAtTime(0.045, t + 0.04);
    sGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
    osc.connect(sGain);
    sGain.connect(musicGain);
    osc.start(t);
    osc.stop(t + 2.3);
  }
}

export function startAmbientMusic() {
  const ctx = getContext();
  if (!ctx) return;

  if (!musicGain) {
    musicGain = ctx.createGain();
    musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    musicGain.connect(ctx.destination);
  }

  musicActive = true;
  musicEnabled = true;
  writeStored(MUSIC_KEY, true);

  // Smooth fade in
  const now = ctx.currentTime;
  musicGain.gain.cancelScheduledValues(now);
  musicGain.gain.setValueAtTime(Math.max(musicGain.gain.value, 0.0001), now);
  musicGain.gain.exponentialRampToValueAtTime(0.11, now + 1.1);

  if (musicTimer) clearInterval(musicTimer);
  scheduleAmbientChord();
  musicTimer = setInterval(scheduleAmbientChord, 4600);
  emit();
}

export function stopAmbientMusic() {
  musicActive = false;
  musicEnabled = false;
  writeStored(MUSIC_KEY, false);

  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }

  if (audioCtx && musicGain) {
    const now = audioCtx.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setValueAtTime(Math.max(musicGain.gain.value, 0.0001), now);
    musicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  }
  emit();
}

export function toggleMusic() {
  if (musicEnabled) {
    stopAmbientMusic();
  } else {
    startAmbientMusic();
  }
  return musicEnabled;
}
