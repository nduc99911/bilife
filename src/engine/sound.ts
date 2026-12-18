import { triggerNativeHaptic } from '../native/androidBridge';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.localStorage.getItem('bilife_muted') === '1';
      } catch {
        this.muted = false;
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('bilife_muted', this.muted ? '1' : '0');
      } catch {
        // Ignore storage quota issues
      }
    }
    if (!this.muted) {
      this.playPop();
    }
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.08,
    delaySec = 0,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public playPop(): void {
    triggerNativeHaptic('tap');
    this.tone(520, 0.065, 'triangle', 0.07, 0);
  }

  public playAgeUp(): void {
    triggerNativeHaptic('age');
    this.tone(440, 0.08, 'triangle', 0.08, 0);
    this.tone(587.33, 0.11, 'triangle', 0.09, 0.055);
  }

  public playCash(): void {
    triggerNativeHaptic('success');
    this.tone(880, 0.07, 'sine', 0.07, 0);
    this.tone(1174.66, 0.14, 'sine', 0.08, 0.055);
  }

  public playSuccess(): void {
    triggerNativeHaptic('success');
    this.tone(523.25, 0.08, 'triangle', 0.08, 0);
    this.tone(659.25, 0.08, 'triangle', 0.08, 0.065);
    this.tone(783.99, 0.16, 'triangle', 0.09, 0.13);
  }

  public playDanger(): void {
    triggerNativeHaptic('danger');
    this.tone(220, 0.12, 'sawtooth', 0.06, 0);
    this.tone(174.61, 0.2, 'sawtooth', 0.06, 0.09);
  }

  public playDeath(): void {
    triggerNativeHaptic('danger');
    this.tone(293.66, 0.22, 'sine', 0.08, 0);
    this.tone(246.94, 0.24, 'sine', 0.08, 0.18);
    this.tone(196.0, 0.42, 'sine', 0.09, 0.38);
  }
}

export const soundFX = new SoundEngine();
