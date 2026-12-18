"use client";

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Realistic gentle breathy candle blow-out whoosh + soft warm celebration shimmer.
 */
export function playCandleBlowSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 1.05;

  // 1. Pink-ish noise buffer for natural breath air-stream
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const noiseBuffer = ctx.createBuffer(1, length, sampleRate);
  const data = noiseBuffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = (b0 + b1 + b2 + white * 0.14) * 1.4;
  }

  // Primary airy breath whoosh (sweeping bandpass)
  const breathSrc = ctx.createBufferSource();
  breathSrc.buffer = noiseBuffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.setValueAtTime(980, now);
  bandpass.frequency.exponentialRampToValueAtTime(340, now + 0.55);
  bandpass.frequency.exponentialRampToValueAtTime(210, now + duration);
  bandpass.Q.setValueAtTime(1.4, now);

  const breathGain = ctx.createGain();
  breathGain.gain.setValueAtTime(0.001, now);
  breathGain.gain.linearRampToValueAtTime(0.42, now + 0.12);
  breathGain.gain.exponentialRampToValueAtTime(0.24, now + 0.45);
  breathGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

  breathSrc.connect(bandpass);
  bandpass.connect(breathGain);
  breathGain.connect(ctx.destination);
  breathSrc.start(now);
  breathSrc.stop(now + duration);

  // 2. Soft low-end puff of air hitting the flames
  const puffSrc = ctx.createBufferSource();
  puffSrc.buffer = noiseBuffer;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.setValueAtTime(240, now);
  lowpass.frequency.exponentialRampToValueAtTime(90, now + 0.5);

  const puffGain = ctx.createGain();
  puffGain.gain.setValueAtTime(0.001, now);
  puffGain.gain.linearRampToValueAtTime(0.32, now + 0.09);
  puffGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

  puffSrc.connect(lowpass);
  lowpass.connect(puffGain);
  puffGain.connect(ctx.destination);
  puffSrc.start(now);
  puffSrc.stop(now + 0.6);

  // 3. Delicate magical chime shimmer as the wish lifts with the smoke
  const chimeNotes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  chimeNotes.forEach((freq, idx) => {
    const startAt = now + 0.36 + idx * 0.065;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startAt);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.0001, startAt);
    oscGain.gain.linearRampToValueAtTime(0.045, startAt + 0.04);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.9);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + 0.95);
  });
}

/**
 * Crisp, warm tactile texting / key-press sound for fill boxes.
 * Subtle random pitch micro-variation keeps fast typing feeling organic.
 */
export function playTactileKeySound(isBackspace = false) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const jitter = 0.94 + Math.random() * 0.12; // ±6% natural variation

  // 1. Short crisp tactile click transient (filtered noise burst)
  const clickLen = Math.floor(ctx.sampleRate * 0.014);
  const clickBuf = ctx.createBuffer(1, clickLen, ctx.sampleRate);
  const clickData = clickBuf.getChannelData(0);
  for (let i = 0; i < clickLen; i++) {
    const env = Math.pow(1 - i / clickLen, 2.4);
    clickData[i] = (Math.random() * 2 - 1) * env;
  }

  const clickSrc = ctx.createBufferSource();
  clickSrc.buffer = clickBuf;

  const clickFilter = ctx.createBiquadFilter();
  clickFilter.type = "bandpass";
  clickFilter.frequency.setValueAtTime(
    (isBackspace ? 1450 : 2300) * jitter,
    now
  );
  clickFilter.Q.setValueAtTime(1.8, now);

  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(isBackspace ? 0.12 : 0.16, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.014);

  clickSrc.connect(clickFilter);
  clickFilter.connect(clickGain);
  clickGain.connect(ctx.destination);
  clickSrc.start(now);

  // 2. Warm subtle "thock" body resonance
  const bodyOsc = ctx.createOscillator();
  bodyOsc.type = "triangle";
  bodyOsc.frequency.setValueAtTime((isBackspace ? 150 : 210) * jitter, now);
  bodyOsc.frequency.exponentialRampToValueAtTime(
    (isBackspace ? 72 : 98) * jitter,
    now + 0.024
  );

  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(isBackspace ? 0.08 : 0.095, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.026);

  bodyOsc.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  bodyOsc.start(now);
  bodyOsc.stop(now + 0.03);
}
