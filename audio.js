/* ============================================================
   AUDIO MANAGER (Web Audio API + Custom File Support)
   - Plays custom MP3/WAV files if placed in assets/sounds/ & assets/music/
   - Automatically falls back to gentle Web Audio API synthesized SFX & music
   - Enforces cooldowns, master volume, SFX toggle & Music toggle
   ============================================================ */

class SurpriseAudioManager {
  constructor(config = {}) {
    this.config = config;
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.musicGain = null;

    this.sfxEnabled = true;
    this.musicEnabled = true;
    this.volume = typeof config.defaultVolume === 'number' ? config.defaultVolume : 0.65;
    this.unlocked = false;

    this.lastPlayed = {};
    this.cooldowns = {
      type: 75,
      sparkle: 180,
      pop: 90,
      click: 90,
      whoosh: 350,
      intro: 800,
      flap: 400,
      paper: 400,
      chime: 800,
      confetti: 600
    };

    this.customBuffers = {};
    this.customMusicAudio = null;
    this.synthMusicTimer = null;
    this.synthStep = 0;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();

      this.masterGain.gain.value = this.volume;
      this.sfxGain.gain.value = this.sfxEnabled ? 1 : 0;
      this.musicGain.gain.value = this.musicEnabled ? 0.35 : 0;

      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  unlock() {
    if (this.unlocked) return;
    const ok = this.initContext();
    if (!ok) return;
    this.unlocked = true;
    this.preloadCustomSounds();
    if (this.musicEnabled) {
      this.startMusic();
    }
  }

  preloadCustomSounds() {
    const sounds = (this.config && this.config.sounds) || {};
    Object.keys(sounds).forEach((key) => {
      const url = sounds[key];
      if (!url || !this.ctx) return;
      fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error('missing'))))
        .then((buf) => this.ctx.decodeAudioData(buf))
        .then((decoded) => {
          this.customBuffers[key] = decoded;
        })
        .catch(() => {
          // Graceful fallback to synthesized Web Audio SFX
        });
    });
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number(val)));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
    if (this.customMusicAudio) {
      this.customMusicAudio.volume = this.volume * 0.45;
    }
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? 1 : 0, this.ctx.currentTime, 0.03);
    }
    return this.sfxEnabled;
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.musicEnabled ? 0.35 : 0, this.ctx.currentTime, 0.08);
    }
    if (this.musicEnabled) {
      if (this.unlocked) this.startMusic();
    } else {
      this.stopMusic();
    }
    return this.musicEnabled;
  }

  play(name) {
    if (!this.sfxEnabled) return;
    if (!this.initContext()) return;

    const nowMs = performance.now();
    const minGap = this.cooldowns[name] || 100;
    if (this.lastPlayed[name] && nowMs - this.lastPlayed[name] < minGap) {
      return;
    }
    this.lastPlayed[name] = nowMs;

    if (this.customBuffers[name]) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.customBuffers[name];
      src.connect(this.sfxGain);
      src.start(0);
      return;
    }

    switch (name) {
      case 'intro':
        this.synthArpeggio([523.25, 659.25, 783.99, 987.77, 1046.5], 0.085, 0.16);
        break;
      case 'pop':
        this.synthPop();
        break;
      case 'click':
        this.synthClick();
        break;
      case 'flap':
        this.synthNoiseSweep(650, 1400, 0.24, 0.16);
        break;
      case 'paper':
        this.synthNoiseSweep(1100, 480, 0.34, 0.14);
        break;
      case 'type':
        this.synthTypeTick();
        break;
      case 'sparkle':
        this.synthArpeggio([1318.5, 1567.98, 2093.0], 0.05, 0.08);
        break;
      case 'whoosh':
        this.synthNoiseSweep(320, 960, 0.45, 0.13);
        break;
      case 'chime':
        this.synthChord([523.25, 659.25, 783.99, 987.77, 1174.66], 1.2, 0.13);
        break;
      case 'confetti':
        this.synthArpeggio([783.99, 987.77, 1046.5, 1318.5, 1567.98], 0.055, 0.12);
        break;
      default:
        this.synthClick();
    }
  }

  synthTone(freq, duration = 0.25, type = 'sine', peak = 0.15, delay = 0, target = null) {
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(gain);
    gain.connect(target || this.sfxGain);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  synthPop() {
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, t);
    osc.frequency.exponentialRampToValueAtTime(620, t + 0.08);
    gain.gain.setValueAtTime(0.16, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.11);
  }

  synthClick() {
    this.synthTone(880, 0.09, 'triangle', 0.12, 0);
    this.synthTone(1320, 0.08, 'sine', 0.07, 0.02);
  }

  synthTypeTick() {
    const pitches = [920, 980, 1040, 1100];
    const f = pitches[Math.floor(Math.random() * pitches.length)];
    this.synthTone(f, 0.045, 'sine', 0.04, 0);
  }

  synthArpeggio(freqs, step = 0.07, peak = 0.12) {
    freqs.forEach((f, idx) => {
      this.synthTone(f, 0.36, 'sine', peak, idx * step);
    });
  }

  synthChord(freqs, duration = 1.0, peak = 0.12) {
    freqs.forEach((f, idx) => {
      this.synthTone(f, duration, idx % 2 === 0 ? 'sine' : 'triangle', peak * 0.7, idx * 0.03);
    });
  }

  synthNoiseSweep(startFreq, endFreq, duration = 0.3, peak = 0.14) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.4;
    const t = this.ctx.currentTime;
    filter.frequency.setValueAtTime(startFreq, t);
    filter.frequency.exponentialRampToValueAtTime(endFreq, t + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + duration * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(t);
    src.stop(t + duration + 0.02);
  }

  startMusic() {
    if (!this.musicEnabled || !this.ctx) return;

    const musicUrl = this.config && this.config.musicFile;
    if (musicUrl && !this.customMusicAudio) {
      const audio = new Audio(musicUrl);
      audio.loop = true;
      audio.volume = this.volume * 0.45;
      audio.play()
        .then(() => {
          this.customMusicAudio = audio;
        })
        .catch(() => {
          this.startSynthMusicLoop();
        });
      return;
    }

    if (this.customMusicAudio) {
      this.customMusicAudio.play().catch(() => {});
      return;
    }

    this.startSynthMusicLoop();
  }

  startSynthMusicLoop() {
    if (this.synthMusicTimer) return;
    // Gentle pastel music-box melody (C major 9 / F major 7)
    const melody = [
      523.25, 659.25, 783.99, 987.77,
      880.0, 659.25, 783.99, 587.33,
      440.0, 523.25, 659.25, 783.99,
      698.46, 587.33, 523.25, 392.0
    ];

    const playNextNote = () => {
      if (!this.musicEnabled || !this.ctx) return;
      const freq = melody[this.synthStep % melody.length];
      this.synthTone(freq, 1.35, 'sine', 0.16, 0, this.musicGain);
      if (this.synthStep % 4 === 0) {
        this.synthTone(freq * 0.5, 2.2, 'triangle', 0.09, 0, this.musicGain);
      }
      this.synthStep++;
    };

    playNextNote();
    this.synthMusicTimer = setInterval(playNextNote, 680);
  }

  stopMusic() {
    if (this.customMusicAudio) {
      this.customMusicAudio.pause();
    }
    if (this.synthMusicTimer) {
      clearInterval(this.synthMusicTimer);
      this.synthMusicTimer = null;
    }
  }
}

window.SurpriseAudioManager = SurpriseAudioManager;
