import {COUPLE} from '../data/weddingData';

/**
 * Dual-layer romantic audio engine:
 * 1. Attempts to stream the configured royalty-free classical piano audio URL.
 * 2. Seamlessly falls back to a warm Web Audio API ambient romantic harp/piano
 *    arpeggio if the external stream is blocked or offline, guaranteeing instant
 *    playback upon user interaction with the wax seal.
 */
class RomanticAudioEngine {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthTimer: number | null = null;
  private usingSynth = false;
  private isPlayingState = false;
  private stepIndex = 0;

  // Romantic major-7th / add9 progression in F major (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
    [130.81, 196.0, 261.63, 293.66, 329.63], // C6add9
  ];

  public start(): Promise<boolean> {
    if (this.isPlayingState) {
      return Promise.resolve(true);
    }

    // Attempt HTMLAudioElement first synchronously inside the user gesture
    if (!this.audioEl) {
      const audio = new Audio(COUPLE.audioUrl);
      audio.loop = true;
      audio.volume = 0.35;
      audio.crossOrigin = 'anonymous';
      audio.preload = 'auto';
      audio.addEventListener('error', () => {
        if (this.isPlayingState && !this.usingSynth) {
          this.startSynthFallback();
        }
      });
      this.audioEl = audio;
    }

    this.isPlayingState = true;

    const playPromise = this.audioEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      return playPromise
        .then(() => {
          this.usingSynth = false;
          return true;
        })
        .catch(() => {
          // External URL blocked or unsupported -> engage lush ambient Web Audio pad
          this.startSynthFallback();
          return true;
        });
    }

    return Promise.resolve(true);
  }

  public setMuted(muted: boolean): void {
    if (muted) {
      this.isPlayingState = false;
      if (this.audioEl) {
        this.audioEl.pause();
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
      }
      if (this.synthTimer !== null) {
        window.clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
    } else {
      this.isPlayingState = true;
      if (this.usingSynth) {
        this.startSynthFallback();
      } else if (this.audioEl) {
        this.audioEl.play().catch(() => {
          this.startSynthFallback();
        });
      } else {
        void this.start();
      }
    }
  }

  private startSynthFallback(): void {
    this.usingSynth = true;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.16;

      // Warm low-pass filter to give felt-piano softness
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1150;

      this.masterGain.connect(filter);
      filter.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.18, this.ctx.currentTime, 0.4);
    }

    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
    }

    // Play an initial gentle chord immediately, then arpeggiate every 750ms
    this.playNextNote();
    this.synthTimer = window.setInterval(() => {
      if (this.isPlayingState) {
        this.playNextNote();
      }
    }, 780);
  }

  private playNextNote(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chordIdx = Math.floor(this.stepIndex / 5) % this.chords.length;
    const noteIdx = this.stepIndex % 5;
    const freq = this.chords[chordIdx][noteIdx];

    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 2, now);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.14;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 3.1);

    osc.connect(env);
    subOsc.connect(subGain);
    subGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 3.2);
    subOsc.stop(now + 3.2);

    this.stepIndex += 1;
  }
}

export const audioEngine = new RomanticAudioEngine();
