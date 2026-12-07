// Sound bank for Sate Terakhir: tiny WebAudio bleeps, no audio files, no network.
// Every sound is synthesized on the spot, so the game stays fully offline.
export function createSoundBank() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (!ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
      } catch {
        ctx = null;
      }
    }
    if (ctx && ctx.state === 'suspended') void ctx.resume();
    return ctx;
  }

  // One short oscillator note.
  function tone(freq, dur, type, vol, delay) {
    if (muted) return;
    const ac = ensureContext();
    if (!ac) return;
    const t0 = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  // Filtered noise burst, for fire and sizzle.
  function noiseBurst(dur, vol, lowFreq) {
    if (muted) return;
    const ac = ensureContext();
    if (!ac) return;
    const len = Math.floor(ac.sampleRate * dur);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = lowFreq || 1200;
    const gain = ac.createGain();
    gain.gain.value = vol || 0.1;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  }

  return {
    // Call from the first user gesture so the browser unlocks audio.
    unlock() { ensureContext(); },
    toggleMute() { muted = !muted; return muted; },
    isMuted() { return muted; },
    click() { tone(660, 0.07, 'triangle', 0.08); },
    pickup() { tone(523, 0.1, 'sine', 0.12); tone(784, 0.14, 'sine', 0.12, 0.08); },
    denied() { tone(196, 0.16, 'square', 0.06); tone(147, 0.2, 'square', 0.06, 0.1); },
    lightFire() { noiseBurst(0.5, 0.16, 900); tone(220, 0.25, 'sawtooth', 0.05); },
    sizzle() { noiseBurst(0.9, 0.07, 3200); },
    unlockDrawer() { tone(392, 0.09, 'triangle', 0.1); tone(587, 0.12, 'triangle', 0.1, 0.09); },
    win() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, 'sine', 0.13, i * 0.13));
      tone(1319, 0.5, 'sine', 0.1, 0.55);
    },
  };
}
