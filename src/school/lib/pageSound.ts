/**
 * Page-turn sound, synthesised with WebAudio (no audio file, no licensing):
 * a short paper "riffle" (band-passed noise sweeping down) plus a soft settle.
 * Plays only after a user gesture has unlocked audio.
 */
let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

export function unlockAudio() {
  if (typeof window === "undefined") return;
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
  } catch {
    ctx = null;
  }
}

function getNoise(c: AudioContext) {
  if (noise) return noise;
  const len = Math.floor(c.sampleRate * 0.6);
  noise = c.createBuffer(1, len, c.sampleRate);
  const d = noise.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    // slightly brown noise reads as paper rather than hiss
    last = (last + 0.06 * (Math.random() * 2 - 1)) / 1.06;
    d[i] = last * 3.2 + (Math.random() * 2 - 1) * 0.25;
  }
  return noise;
}

export function pageSound(volume = 0.5) {
  if (!ctx || ctx.state !== "running") return;
  const c = ctx;
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = getNoise(c);
  src.playbackRate.value = 0.9 + Math.random() * 0.25;

  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(3800, t);
  bp.frequency.exponentialRampToValueAtTime(900, t + 0.42);

  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 260;

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume, t + 0.05);
  g.gain.setValueAtTime(volume * 0.8, t + 0.18);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);

  src.connect(bp).connect(hp).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + 0.55);

  // the page landing: a soft low tap
  const o = c.createOscillator();
  const og = c.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(140, t + 0.42);
  o.frequency.exponentialRampToValueAtTime(70, t + 0.52);
  og.gain.setValueAtTime(0.0001, t + 0.42);
  og.gain.exponentialRampToValueAtTime(volume * 0.35, t + 0.44);
  og.gain.exponentialRampToValueAtTime(0.0001, t + 0.56);
  o.connect(og).connect(c.destination);
  o.start(t + 0.42);
  o.stop(t + 0.6);
}
