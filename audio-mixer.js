// Zero-dependency Web Audio 2-Bus Arcade QSound Mixer + Seamless Soundtrack Switcher.
// Manages pure CPS-3 / CPS-2 stage BGM loops layered independently with live match video audio.

export const SOUNDTRACKS = [
  {
    id: 'sf3-jazzy-nyc',
    title: "3rd Strike — Jazzy NYC '99",
    shortTitle: "Jazzy NYC '99",
    badge: '3RD STRIKE',
    kind: 'audio',
    url: './assets/sf3_bgm.mp3',
    bpm: 112,
  },
  {
    id: 'sf3-kobu',
    title: '3rd Strike — Kobu',
    shortTitle: 'Kobu (Ryu Stage)',
    badge: '3RD STRIKE',
    kind: 'audio',
    url: './assets/sf3_kobu_bgm.mp3',
    bpm: 136,
  },
  {
    id: 'spf2tu-stage',
    title: 'Puzzle Fighter — Stage BGM',
    shortTitle: 'Puzzle Fighter Theme',
    badge: 'PUZZLE FIGHTER',
    kind: 'audio',
    url: './assets/spf2tu_bgm.mp3',
    bpm: 138,
  },
  {
    id: 'match-only',
    title: 'Original Match Sound',
    shortTitle: 'Original Match Sound',
    badge: 'VIDEO AUDIO',
    kind: 'match-only',
    url: '',
    bpm: 120,
  },
];

const PREFS_KEY = 'daycade_showcase_audio_v2';

export class ShowcaseAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.compressor = null;
    this.analyser = null;

    this.playing = false;
    this.muted = false;
    this.trackId = 'sf3-jazzy-nyc';
    this.musicVol = 0.82;
    this.sfxVol = 0.36;

    // Decoded MP3 AudioBuffer cache + live source
    this.audioBufCache = new Map();
    this.audioSource = null;
    this.audioStartCtx = 0;
    this.audioOffsetSec = 0;

    // Attached <video> elements
    this.videoNodes = new Map();
    this.activeVideoId = 'sf3';

    this.onStateChange = null;
    this._wasPlayingBeforeHide = false;

    this._loadPrefs();
    this._bindLifecycle();
  }

  _loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (typeof p.musicVol === 'number') this.musicVol = Math.max(0, Math.min(1, p.musicVol));
      if (typeof p.sfxVol === 'number') this.sfxVol = Math.max(0, Math.min(1, p.sfxVol));
      if (typeof p.muted === 'boolean') this.muted = p.muted;
    } catch (_) {
      // Ignore storage failures
    }
  }

  _savePrefs() {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          musicVol: this.musicVol,
          sfxVol: this.sfxVol,
          muted: this.muted,
        })
      );
    } catch (_) {
      // Ignore storage failures
    }
  }

  _bindLifecycle() {
    const pauseForBackground = () => {
      if (!this.ctx) return;
      if (this.playing) {
        this._wasPlayingBeforeHide = true;
        this._snapshotOffsets();
        this._stopMusicSource();
        this.ctx.suspend().catch(() => {});
      }
    };
    const resumeFromBackground = () => {
      if (!this.ctx || !this._wasPlayingBeforeHide) return;
      this._wasPlayingBeforeHide = false;
      this.ctx
        .resume()
        .then(() => {
          if (this.playing) this._startCurrentTrack(true);
        })
        .catch(() => {});
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseForBackground();
      else resumeFromBackground();
    });
    window.addEventListener('pagehide', pauseForBackground);
    window.addEventListener('pageshow', resumeFromBackground);
  }

  ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4;
    this.compressor.attack.value = 0.005;
    this.compressor.release.value = 0.14;

    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 128;
    this.analyser.smoothingTimeConstant = 0.78;

    this.musicGain.connect(this.compressor);
    this.compressor.connect(this.analyser);
    this.analyser.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this._applyGains();
    return this.ctx;
  }

  attachVideo(id, videoEl) {
    this.videoNodes.set(id, { el: videoEl });
    this._syncVideoElementVolumes();
  }

  setActiveVideo(id) {
    this.activeVideoId = id;
    this._syncVideoElementVolumes();
  }

  setVideoElement(videoEl) {
    this.videoNodes.clear();
    if (videoEl) {
      this.videoNodes.set('active', { el: videoEl });
      this.activeVideoId = 'active';
    }
    this._syncVideoElementVolumes();
  }

  _syncVideoElementVolumes() {
    const isMatchOnly = this.trackId === 'match-only';
    const effSfx = this.muted ? 0 : isMatchOnly ? Math.max(0.85, this.sfxVol) : this.sfxVol;
    for (const [id, entry] of this.videoNodes.entries()) {
      const isActive = id === this.activeVideoId;
      if (entry.el) {
        entry.el.muted = !isActive || effSfx <= 0.001 || !this.playing;
        entry.el.volume = isActive ? Math.max(0, Math.min(1, effSfx)) : 0;
      }
    }
  }

  _applyGains() {
    if (this.ctx) {
      const now = this.ctx.currentTime;
      const m = this.muted ? 0 : 1;
      const musicTarget = this.trackId === 'match-only' ? 0 : this.musicVol;
      this.masterGain?.gain.setTargetAtTime(m, now, 0.02);
      this.musicGain?.gain.setTargetAtTime(musicTarget, now, 0.03);
    }
    this._syncVideoElementVolumes();
    this._emit();
  }

  setMusicVolume(v) {
    this.musicVol = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.muted && this.musicVol > 0) this.muted = false;
    this._savePrefs();
    this._applyGains();
  }

  setSfxVolume(v) {
    this.sfxVol = Math.max(0, Math.min(1, Number(v) || 0));
    if (this.muted && this.sfxVol > 0) this.muted = false;
    this._savePrefs();
    this._applyGains();
  }

  toggleMute() {
    this.muted = !this.muted;
    this._savePrefs();
    this._applyGains();
  }

  async start() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.playing = true;
    await this._startCurrentTrack(false);
    this._applyGains();
  }

  pause() {
    this._snapshotOffsets();
    this.playing = false;
    this._stopMusicSource();
    this._syncVideoElementVolumes();
    this._emit();
  }

  async selectTrack(trackId) {
    if (!SOUNDTRACKS.some((t) => t.id === trackId)) return;
    if (this.trackId === trackId && this.playing) return;
    this._snapshotOffsets();
    this.trackId = trackId;
    this._stopMusicSource();

    if (this.playing) {
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'suspended') await ctx.resume();
      await this._startCurrentTrack(false);
    }
    this._applyGains();
  }

  cycleTrack() {
    const idx = SOUNDTRACKS.findIndex((t) => t.id === this.trackId);
    const next = SOUNDTRACKS[(idx + 1) % SOUNDTRACKS.length];
    return this.selectTrack(next.id);
  }

  _snapshotOffsets() {
    if (!this.ctx || !this.audioSource) return;
    const track = SOUNDTRACKS.find((t) => t.id === this.trackId);
    if (!track || track.kind !== 'audio') return;
    const buf = this.audioBufCache.get(track.url);
    if (buf && buf.duration > 0) {
      const elapsed = this.ctx.currentTime - this.audioStartCtx + this.audioOffsetSec;
      this.audioOffsetSec = ((elapsed % buf.duration) + buf.duration) % buf.duration;
    }
  }

  _stopMusicSource() {
    if (this.audioSource) {
      try {
        this.audioSource.stop();
        this.audioSource.disconnect();
      } catch (_) {}
      this.audioSource = null;
    }
  }

  async _startCurrentTrack(resumeOffset) {
    this._stopMusicSource();
    const track = SOUNDTRACKS.find((t) => t.id === this.trackId);
    if (!track || !this.ctx || !this.playing) return;

    if (track.kind === 'match-only') {
      this._applyGains();
      return;
    }

    let audioBuf = this.audioBufCache.get(track.url);
    if (!audioBuf) {
      const res = await fetch(track.url);
      if (!res.ok) throw new Error(`Failed loading BGM ${track.url}`);
      const arr = await res.arrayBuffer();
      audioBuf = await this.ctx.decodeAudioData(arr);
      this.audioBufCache.set(track.url, audioBuf);
    }
    if (!this.playing || this.trackId !== track.id) return;

    const src = this.ctx.createBufferSource();
    src.buffer = audioBuf;
    src.loop = true;
    src.connect(this.musicGain);
    const offset = resumeOffset ? this.audioOffsetSec % audioBuf.duration : 0;
    this.audioOffsetSec = offset;
    this.audioStartCtx = this.ctx.currentTime;
    src.start(0, offset);
    this.audioSource = src;
  }

  getVisualizerBins(outArr) {
    if (!this.analyser || !this.playing || this.muted) {
      outArr.fill(0);
      return outArr;
    }
    this.analyser.getByteFrequencyData(outArr);
    return outArr;
  }

  getBeatPhase() {
    const track = SOUNDTRACKS.find((t) => t.id === this.trackId);
    const bpm = track?.bpm || 112;
    const t = this.ctx ? this.ctx.currentTime : performance.now() / 1000;
    return ((t * bpm) / 60) % 1;
  }

  getState() {
    return {
      playing: this.playing,
      muted: this.muted,
      trackId: this.trackId,
      musicVol: this.musicVol,
      sfxVol: this.sfxVol,
      track: SOUNDTRACKS.find((t) => t.id === this.trackId) || SOUNDTRACKS[0],
    };
  }

  _emit() {
    this.onStateChange?.(this.getState());
  }
}
