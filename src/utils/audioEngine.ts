export type SfxKind = 'chime' | 'pop' | 'door' | 'fanfare' | 'sparkle' | 'candle';

const DREAMY_MELODY = [
  523.25, 659.25, 783.99, 987.77, 783.99, 659.25,
  587.33, 698.46, 880.00, 1046.50, 880.00, 698.46,
  440.00, 523.25, 659.25, 783.99, 659.25, 523.25,
  392.00, 493.88, 587.33, 783.99, 587.33, 493.88,
];

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: ReturnType<typeof setInterval> | null = null;
  private melodyStep = 0;
  private musicOn = true;
  private sfxOn = true;
  private started = false;

  public init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.started) {
      this.started = true;
      if (this.musicOn) {
        this.startMusicLoop();
      }
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicOn = enabled;
    if (enabled) {
      this.init();
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxOn = enabled;
  }

  private playTone(freq: number, duration = 0.25, type: OscillatorType = 'sine', gainVal = 0.08, delay = 0) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public startMusicLoop() {
    this.stopMusicLoop();
    if (!this.musicOn || !this.ctx) return;
    this.musicTimer = setInterval(() => {
      if (!this.musicOn || !this.ctx || this.ctx.state !== 'running') return;
      const note = DREAMY_MELODY[this.melodyStep % DREAMY_MELODY.length];
      this.playTone(note, 0.75, 'sine', 0.032);
      if (this.melodyStep % 6 === 0) {
        this.playTone(note / 2, 1.2, 'triangle', 0.024);
      }
      this.melodyStep++;
    }, 460);
  }

  public stopMusicLoop() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playSfx(kind: SfxKind) {
    if (!this.sfxOn) return;
    this.init();
    if (!this.ctx) return;
    switch (kind) {
      case 'chime':
        this.playTone(784, 0.2, 'sine', 0.09, 0);
        this.playTone(1046.5, 0.32, 'sine', 0.08, 0.07);
        break;
      case 'pop':
        this.playTone(420, 0.08, 'triangle', 0.11, 0);
        this.playTone(760, 0.12, 'sine', 0.07, 0.03);
        break;
      case 'door':
        this.playTone(330, 0.35, 'triangle', 0.08, 0);
        this.playTone(440, 0.35, 'sine', 0.08, 0.12);
        this.playTone(659.25, 0.55, 'sine', 0.09, 0.24);
        break;
      case 'fanfare':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          this.playTone(f, 0.45, 'triangle', 0.09, idx * 0.1);
        });
        break;
      case 'sparkle':
        this.playTone(987.77, 0.16, 'sine', 0.06, 0);
        this.playTone(1318.5, 0.24, 'sine', 0.06, 0.06);
        break;
      case 'candle':
        this.playTone(659.25, 0.14, 'sine', 0.07, 0);
        this.playTone(880, 0.22, 'sine', 0.06, 0.04);
        break;
    }
  }
}

export const audioEngine = new BirthdayAudioEngine();
