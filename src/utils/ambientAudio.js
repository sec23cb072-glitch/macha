class AmbientMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.volume = 0.42;
    this.stepTimer = null;
    this.stepIndex = 0;
    this.customAudioEl = null;
    this.customUrl = null;
    this.mode = 'synth';
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume * 0.55, this.ctx.currentTime);

      this.warmthFilter = this.ctx.createBiquadFilter();
      this.warmthFilter.type = 'lowpass';
      this.warmthFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);
      this.warmthFilter.Q.setValueAtTime(0.8, this.ctx.currentTime);

      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.setValueAtTime(0.32, this.ctx.currentTime);
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.setValueAtTime(0.24, this.ctx.currentTime);

      this.delayNode.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      this.delayNode.connect(this.masterGain);

      this.warmthFilter.connect(this.masterGain);
      this.warmthFilter.connect(this.delayNode);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      return this.ctx.resume();
    }
    return Promise.resolve();
  }

  _playSoftKick() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  _playGrooveNote(freq, duration = 0.9, velocity = 0.1, type = 'triangle') {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    noteGain.connect(this.warmthFilter);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  _scheduleNextStep() {
    if (!this.isPlaying || this.mode !== 'synth') return;

    const bars = [
      { bass: 87.31, chord: [174.61, 220.0, 261.63, 329.63], arp: [523.25, 659.25, 587.33, 440.0] },
      { bass: 98.0, chord: [196.0, 246.94, 293.66, 329.63], arp: [587.33, 659.25, 493.88, 392.0] },
      { bass: 82.41, chord: [164.81, 196.0, 246.94, 293.66], arp: [493.88, 587.33, 659.25, 392.0] },
      { bass: 110.0, chord: [220.0, 261.63, 329.63, 493.88], arp: [659.25, 587.33, 523.25, 440.0] },
    ];

    const stepInBar = this.stepIndex % 8;
    const bar = bars[Math.floor(this.stepIndex / 8) % bars.length];

    if (stepInBar === 0 || stepInBar === 3 || stepInBar === 4) {
      this._playSoftKick();
    }

    if (stepInBar === 0 || stepInBar === 2 || stepInBar === 5) {
      this._playGrooveNote(bar.bass, 0.45, 0.14, 'triangle');
    }

    if (stepInBar === 0 || stepInBar === 5) {
      bar.chord.forEach((freq) => {
        this._playGrooveNote(freq, stepInBar === 0 ? 1.15 : 0.65, 0.055, 'sine');
      });
    }

    if (stepInBar % 2 === 1) {
      const arpFreq = bar.arp[Math.floor(stepInBar / 2) % bar.arp.length];
      this._playGrooveNote(arpFreq, 0.42, 0.048, 'triangle');
    }

    this.stepIndex += 1;
    this.stepTimer = window.setTimeout(() => this._scheduleNextStep(), 310);
  }

  setCustomTrack(dataUrl) {
    this.stop();
    if (!dataUrl) {
      this.customUrl = null;
      this.mode = 'synth';
      if (this.customAudioEl) {
        this.customAudioEl.pause();
        this.customAudioEl = null;
      }
      return;
    }

    this.customUrl = dataUrl;
    this.mode = 'custom';
    this.customAudioEl = new Audio(dataUrl);
    this.customAudioEl.loop = true;
    this.customAudioEl.volume = this.volume;
  }

  async play() {
    if (this.isPlaying) return;
    if (this.mode === 'custom' && this.customAudioEl) {
      this.customAudioEl.volume = this.volume;
      await this.customAudioEl.play();
      this.isPlaying = true;
      return;
    }

    await this._ensureContext();
    this.isPlaying = true;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.55, this.ctx.currentTime, 0.15);
    }
    this._scheduleNextStep();
  }

  pause() {
    this.isPlaying = false;
    if (this.stepTimer) {
      clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
    }
  }

  stop() {
    this.pause();
    this.stepIndex = 0;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.customAudioEl) {
      this.customAudioEl.volume = this.volume;
    }
    if (this.masterGain && this.ctx && this.isPlaying) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.55, this.ctx.currentTime, 0.1);
    }
  }
}

export const musicEngine = new AmbientMusicEngine();
