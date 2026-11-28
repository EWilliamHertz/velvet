// Zero-dependency Web Audio API ambient soundscape & subtle UI chimes
class VelvetAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public toggleAmbient(): boolean {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    }
    this.startAmbient();
    return true;
  }

  public startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.5);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Soft filtered pink-ish rain noise
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 1.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 650;
    rainFilter.Q.value = 0.6;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.35;

    noise.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(master);
    noise.start();
    this.noiseSource = noise;

    // Warm low velvet pad (D minor 9th undertone)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 110; // A2

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 164.81; // E3

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 320;

    const padGain = ctx.createGain();
    padGain.gain.value = 0.14;

    osc1.connect(padFilter);
    osc2.connect(padFilter);
    padFilter.connect(padGain);
    padGain.connect(master);

    osc1.start();
    osc2.start();
    this.osc1 = osc1;
    this.osc2 = osc2;
    this.isPlaying = true;
  }

  public stopAmbient(): void {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value || 0.1, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
    const noise = this.noiseSource;
    const o1 = this.osc1;
    const o2 = this.osc2;
    setTimeout(() => {
      try {
        noise?.stop();
        o1?.stop();
        o2?.stop();
      } catch {
        // Ignore already-stopped nodes
      }
    }, 450);

    this.noiseSource = null;
    this.osc1 = null;
    this.osc2 = null;
    this.masterGain = null;
    this.isPlaying = false;
  }

  public playMessagePing(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(784, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  }

  public playPhoneVibrate(): void {
    if (typeof window === 'undefined') return;
    try {
      const audio = new Audio('./audio/phone-vibrate.mp3');
      audio.volume = 0.65;
      void audio.play().catch(() => {});
      window.setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, 1500);
    } catch {
      // Ignore audio errors
    }
  }
}

export const audioEngine = new VelvetAudioEngine();
