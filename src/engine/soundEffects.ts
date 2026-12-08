class SoundController {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  private playTone(freq: number, startOffset: number, duration: number, type: OscillatorType = 'triangle', volume = 0.12) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCorrect(combo = 1) {
    const boost = Math.min(combo - 1, 5) * 35;
    this.playTone(523.25 + boost, 0, 0.12, 'triangle', 0.12);
    this.playTone(659.25 + boost, 0.09, 0.16, 'triangle', 0.14);
    if (combo >= 3) {
      this.playTone(783.99 + boost, 0.18, 0.22, 'sine', 0.14);
    }
  }

  playRetry() {
    this.playTone(310, 0, 0.14, 'sine', 0.1);
    this.playTone(255, 0.12, 0.18, 'sine', 0.09);
  }

  playClick() {
    this.playTone(440, 0, 0.05, 'sine', 0.05);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx * 0.11, 0.24, 'triangle', 0.13);
    });
  }
}

export const soundFx = new SoundController();
