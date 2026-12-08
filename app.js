// DayCade Interactive GitHub Pages Showcase Controller
// Strict DOM safety: nodes built exclusively via createElement/textContent/replaceChildren.

import { SOUNDTRACKS, ShowcaseAudioEngine } from './audio-mixer.js';

const TITLES = {
  sf3: {
    id: 'sf3',
    name: 'Street Fighter III: 3rd Strike',
    hwBadge: 'CPS-3 · QSOUND · 60 HZ',
    modelTag: 'sfiii3ws_latest (1.50 MB) + sfiii3ws_daigo (660 KB)',
    tier: 'S+ APEX',
    dossierName: '3rd Strike Apex Boss & Evo #37 Specialist',
    desc: 'A 30 Hz recurrent neural brain picks from 28 tactical intents while a 60 Hz execution core handles frame-exact parries, hit-confirms, option selects, and combos across all 19 characters.',
    fps: 60,
    stats: [
      { val: '3 / 3', key: 'Arcade Diff-8 1CC' },
      { val: '10 / 10', key: '15-Parry Evo #37 KOs' },
      { val: '100%', key: 'vs. CPU & Inhuman HK' },
      { val: '1.50 MB', key: 'Exported Browser Brain' },
    ],
    chapters: [
      { time: 0.0, label: 'Act 1 · Stakes Brief', intent: 'CONTEXT · 1-PIXEL HP · ZERO CHIP SURVIVAL' },
      { time: 15.2, label: 'Act 2 · 15-Hit Parry', intent: 'BRAIN: PARRY_HIGH_COMMIT → HANDS: 60Hz PARRY' },
      { time: 26.2, label: 'Act 2 · Air Parry #15', intent: 'BRAIN: AIR_PARRY_15 → HANDS: LAND FRAME-1 PUNISH' },
      { time: 29.5, label: 'Act 2 · 12-Hit Super K.O.', intent: 'BRAIN: OPTIMAL_PUNISH → HANDS: j.HK > cr.MK xx SHIPPU' },
      { time: 37.5, label: 'Act 3 · 0.35× Slow-Mo', intent: 'DETERMINISTIC 0.35× FRAME-EXACT ENGINE BREAKDOWN' },
    ],
  },
  spf2tu: {
    id: 'spf2tu',
    name: 'Super Puzzle Fighter II Turbo',
    hwBadge: 'CPS-2 · QSOUND · 60 HZ',
    modelTag: 'spf2tu_latest (912 KB) · 2-Ply Lookahead + Neural Residual',
    tier: 'S+ APEX',
    dossierName: 'Puzzle Fighter 2-Ply Hybrid (60 Hz)',
    desc: 'Reads the full 6×13 gem board + falling/next pair straight from CPS-2 RAM, evaluates all 24 column/rotation placements via a 2-ply chain simulator, and blends in a 912 KB LSTM residual.',
    fps: 60,
    stats: [
      { val: '8 / 8', key: 'vs. Arcade CPU' },
      { val: '8 / 8', key: 'Det. vs. Grandmaster' },
      { val: '912 KB', key: 'Exported Browser Brain' },
      { val: '2-PLY', key: '60 Hz Chain Lookahead' },
    ],
    chapters: [
      { time: 0.0, label: 'Act 1 · Hybrid AI vs CPU', intent: '2-PLY SOLVER + LSTM · BUILDING POWER GEMS' },
      { time: 11.0, label: 'Act 1 · Crash Chain Surge', intent: 'CRASH TRIGGER · SENDING COUNTER GEMS' },
      { time: 22.0, label: 'Act 2 · Hybrid vs 2-Ply Mirror', intent: 'HIGH-SPEED MIRROR · COUNTER-GEM DEFENSE' },
      { time: 33.0, label: 'Act 2 · High-Board Survival', intent: '60 HZ PLACEMENT · GARBAGE CLEAR & COUNTER' },
    ],
  },
};

const EXPLAIN_CONTENT = {
  normie: {
    pipeline: [
      {
        step: 'STEP 01 · EYES',
        title: "Reads the Game's Mind, Not Pixels",
        body: 'Instead of squinting at screenshots, it reads exact coordinates, health, super meter, fireballs, and invisible hitboxes straight from arcade memory—and peeks ahead in animation tables to know the exact frame a punch lands.',
        code: '192 live numbers → positions · hitboxes · frame advantage · opponent habits',
      },
      {
        step: 'STEP 02 · BRAIN (30 HZ)',
        title: 'Tiny AI Picks the Game Plan',
        body: 'A compact neural net with short-term memory picks one of 28 clear tactics 30 times a second (poke, throw, anti-air, parry, punish, Super). Common-sense guardrails cross out impossible moves first.',
        code: '1.50 MB brain → 28 tactics (throws, parries, pokes, anti-airs, supers)',
      },
      {
        step: 'STEP 03 · HANDS (60 HZ)',
        title: 'Robot Hands Hit Every Input Cleanly',
        body: 'A deterministic 60 FPS execution engine converts the Brain’s call into frame-exact stick motions, parries, charge timing, hit-confirms, and verified combos—identical in Python and browser JS.',
        code: '60 Hz inputs → dynamic 19-char parries · option selects · zero-drop combos',
      },
    ],
    trainingTitle: 'Time-Travel Drills + Fight Club',
    trainingSteps: [
      ['Time-Travel Practice: ', 'Paused tense moments, saved the emulator state, tested 8 different choices in parallel, and taught the AI whichever move actually won the exchange.'],
      ['Training-Only Coach: ', 'Used a bigger judge network during practice to speed up learning, then threw it away before export so the browser model stays 1.50 MB.'],
      ['Fight Club League: ', 'Trained against arcade CPU, copies of itself, older versions, and 5 nasty anti-human cheese bots (parry baiters, fireball spammers, throw traps).'],
      ['Banned Villain Bot: ', 'Trained a dedicated exploiter bot to find holes in our main AI, forced our main AI to close those holes, and permanently locked the villain out of shipping.'],
    ],
  },
  spec: {
    pipeline: [
      {
        step: 'STAGE 01 · ADAPTER',
        title: 'SFIII3WSAdapter (sfiii3ws-v2-192)',
        body: 'Batched CPS-3 RAM + ROM reads decode 4-box hurtbox/hitbox geometry, 80-slot projectile pool TTC, 20-char + 3-SA one-hot vectors, parry cooldowns, opponent habit EMAs, and a 24-step ROM animation oracle.',
        code: 'obs_dim=192 | _walk_anim_oracle -> (startup, active_left, recovery, next_hit_eta)',
      },
      {
        step: 'STAGE 02 · POLICY',
        title: 'DayCadePolicy (Asymmetric Actor-Critic)',
        body: 'Exported actor is 192→192→192→LSTM(192)→Discrete(28) (375,196 f32 params) with exact -1e8 kinematic action masking. Training uses a decoupled 256-unit critic (220→256→256→LSTM(256)→1) stripped at export.',
        code: 'packed_obs=[obs_192, mask_28, flag_1] | KL(pi_ref || pi_theta) + 3-state loss gate',
      },
      {
        step: 'STAGE 03 · EXEC CORE',
        title: 'SF3ExecutionCore (1:1 Python / JS Parity)',
        body: '60 Hz execution engine with Int32Array(128) rollback snapshots & Mulberry32 PRNG: universal 19-char multi-hit parry, 1f-neutral Red Parry, Air-Parry land-cancel punish, Matrix Footsies, and beam-searched routes.',
        code: 'sfiii3ws_latest: 14/14 gates | 3/3 Diff-8 1CC | 82.3% punish | 21.7% whiff',
      },
    ],
    trainingTitle: 'Counterfactual Rollback DAgger → KL-Anchored PFSP PPO',
    trainingSteps: [
      ['Stage 0 (Counterfactual DAgger): ', '12 parallel native FBNeo workers fork 1.91 MB opt_mode savestates on high-leverage frames, roll out 8 legal intents for 7 steps, and mine soft Q-targets to build frozen pi_ref.'],
      ['Stage 1 (KL Bootcamp): ', '3-state masked PPO (actionable: full loss; frozen/hitstun: critic-only; overridden P2: ignored) with 2-epoch critic warmup vs CPU, sparring, pro_punish, V2 ref, and 5 Human-Killer bots.'],
      ['Stage 2–3 (Mixed Self-Play + Exploiter): ', '70/30 live mirror + PFSP historical mains, followed by an Exploiter sparring branch (hard-banned via assert_promotable_candidate) and Main league response.'],
      ['Stage 4 (Clinical Lock + Companion Models): ', 'Low/zero-shaping lock (sfiii3ws_v8_lock_final → sfiii3ws_latest) plus standalone 60 Hz Evo #37 Daigo LSTM (10/10 15-parry KOs) and 60 Hz Combo Skill (100% holdout conversion).'],
    ],
  },
};

const EXEC_PROFILES = [
  {
    id: 'inhuman',
    label: 'Inhuman',
    summary: 'Zero-frame cold reaction, 100% universal multi-hit parries, 1-pixel Matrix Footsies spacing, wakeup Guard-Jump OS, and frame-1 max punishes.',
    metrics: ['0f Cold Delay', '100% Parry Rate', '100% Throw Tech', 'Matrix Footsies ON'],
  },
  {
    id: 'cracked',
    label: 'Cracked',
    summary: 'Top-end arcade boss feel: 0f cold reaction and near-perfect parries on medium/heavy attacks and supers, without 1-pixel Matrix Footsies micro-dancing.',
    metrics: ['0f Cold Delay', '92–100% Parry', '100% Throw Tech', 'Wakeup OS ON'],
  },
  {
    id: 'tournament',
    label: 'Tournament',
    summary: 'Evo Top-8 human champion tuning: 2-frame cold delay, realistic light-poke parry rates (24%), sharp jump/super parries (95%), and 90% win rate vs. our Human-Killer suite.',
    metrics: ['2f Cold Delay', '24–95% Parry', '84% Throw Tech', '90% HK Suite WR'],
  },
  {
    id: 'human_like',
    label: 'Human-Like',
    summary: 'Relaxed sparring partner: 8-frame reaction delay, jittered parry windows, occasional missed hit-confirms (85%), and auto-reflexes turned off.',
    metrics: ['8f Cold Delay', '8–65% Parry', '55% Throw Tech', 'Auto-Reflex OFF'],
  },
];

const THEMES = [
  { id: 'dark', label: 'Dark' },
  { id: 'paper', label: 'Paper' },
];

function fmtTime(sec) {
  const s = Number.isFinite(sec) && sec > 0 ? sec : 0;
  const mins = Math.floor(s / 60);
  const rem = s - mins * 60;
  const whole = Math.floor(rem);
  const cs = Math.floor((rem - whole) * 100);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

class DayCadeShowcaseApp {
  constructor() {
    this.activeTitleId = 'sf3';
    this.syncSwap = false; // false = resume each title's slot, true = sync timeline %
    this.explainMode = 'normie';
    this.activeProfileId = 'inhuman';
    this.themeIdx = 0;
    this.launched = false;
    this.playbackRate = 1.0;
    this.scrubbing = false;

    this.audio = new ShowcaseAudioEngine();
    this.videos = {
      sf3: document.getElementById('video-sf3'),
      spf2tu: document.getElementById('video-spf2tu'),
    };
    this.audio.attachVideo('sf3', this.videos.sf3);
    this.audio.attachVideo('spf2tu', this.videos.spf2tu);

    this.eqCanvas = document.getElementById('eqCanvas');
    this.eqCtx = this.eqCanvas.getContext('2d');
    this.eqBins = new Uint8Array(64);
    this.eqSmooth = new Float32Array(24);

    this._loadTheme();
    this._bindDom();
    this._renderTracks();
    this._renderTitleMeta();
    this._renderExplain();
    this._renderProfiles();
    this._syncAudioUi(this.audio.getState());

    this.audio.onStateChange = (st) => this._syncAudioUi(st);
    this._startRafLoop();
  }

  _loadTheme() {
    try {
      const saved = localStorage.getItem('daycade_showcase_theme_v1');
      const idx = THEMES.findIndex((t) => t.id === saved);
      if (idx >= 0) this.themeIdx = idx;
    } catch (_) {}
    this._applyTheme();
  }

  _applyTheme() {
    const t = THEMES[this.themeIdx];
    document.documentElement.setAttribute('data-theme', t.id);
    const lbl = document.getElementById('themeLabel');
    if (lbl) lbl.textContent = t.label;
    try {
      localStorage.setItem('daycade_showcase_theme_v1', t.id);
    } catch (_) {}
  }

  _bindDom() {
    // Topbar title tabs
    document.querySelectorAll('[data-title-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchTitle(btn.getAttribute('data-title-switch'));
      });
    });

    document.getElementById('swapNowBtn')?.addEventListener('click', () => {
      this.switchTitle(this.activeTitleId === 'sf3' ? 'spf2tu' : 'sf3');
    });

    document.getElementById('syncModeBtn')?.addEventListener('click', (e) => {
      this.syncSwap = !this.syncSwap;
      e.currentTarget.textContent = this.syncSwap ? 'Slot: Sync %' : 'Slot: Resume';
    });

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      this.themeIdx = (this.themeIdx + 1) % THEMES.length;
      this._applyTheme();
    });

    // Launch curtain
    document.getElementById('launchPrimaryBtn')?.addEventListener('click', () => {
      this.launch('sf3-jazzy-nyc');
    });
    document.getElementById('launchGameAudioBtn')?.addEventListener('click', () => {
      this.launch('match-only');
    });

    // Transport controls
    document.getElementById('playPauseBtn')?.addEventListener('click', () => this.togglePlay());
    document.getElementById('stepBackBtn')?.addEventListener('click', () => this.stepFrames(-1));
    document.getElementById('stepFwdBtn')?.addEventListener('click', () => this.stepFrames(1));

    document.querySelectorAll('[data-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.getAttribute('data-speed')) || 1;
        this.setPlaybackSpeed(rate);
      });
    });

    const scrubber = document.getElementById('videoScrubber');
    scrubber?.addEventListener('pointerdown', () => {
      this.scrubbing = true;
    });
    scrubber?.addEventListener('input', () => {
      const v = this.getActiveVideo();
      if (v && Number.isFinite(v.duration) && v.duration > 0) {
        v.currentTime = (Number(scrubber.value) / 1000) * v.duration;
      }
    });
    const endScrub = () => {
      this.scrubbing = false;
    };
    scrubber?.addEventListener('pointerup', endScrub);
    scrubber?.addEventListener('change', endScrub);

    // Mixer controls
    document.getElementById('muteBtn')?.addEventListener('click', () => this.audio.toggleMute());
    const musicSlider = document.getElementById('musicSlider');
    const sfxSlider = document.getElementById('sfxSlider');
    musicSlider?.addEventListener('input', () => this.audio.setMusicVolume(Number(musicSlider.value) / 100));
    sfxSlider?.addEventListener('input', () => this.audio.setSfxVolume(Number(sfxSlider.value) / 100));

    let prevMusic = 0.82;
    document.getElementById('musicMuteBtn')?.addEventListener('click', () => {
      if (this.audio.musicVol > 0.01) {
        prevMusic = this.audio.musicVol;
        this.audio.setMusicVolume(0);
      } else {
        this.audio.setMusicVolume(prevMusic || 0.82);
      }
    });

    let prevSfx = 0.36;
    document.getElementById('sfxMuteBtn')?.addEventListener('click', () => {
      if (this.audio.sfxVol > 0.01) {
        prevSfx = this.audio.sfxVol;
        this.audio.setSfxVolume(0);
      } else {
        this.audio.setSfxVolume(prevSfx || 0.36);
      }
    });

    // Explain mode toggle
    document.querySelectorAll('[data-explain-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.explainMode = btn.getAttribute('data-explain-mode') || 'normie';
        document.querySelectorAll('[data-explain-mode]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        this._renderExplain();
      });
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.togglePlay();
      } else if (e.code === 'Tab') {
        e.preventDefault();
        this.switchTitle(this.activeTitleId === 'sf3' ? 'spf2tu' : 'sf3');
      } else if (e.key === '1') {
        this.switchTitle('sf3');
      } else if (e.key === '2') {
        this.switchTitle('spf2tu');
      } else if (e.key === 's' || e.key === 'S') {
        this.audio.cycleTrack();
      } else if (e.key === 'm' || e.key === 'M') {
        this.audio.toggleMute();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        this.stepFrames(-1);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        this.stepFrames(1);
      }
    });
  }

  getActiveVideo() {
    return this.videos[this.activeTitleId];
  }

  async launch(initialTrackId) {
    this.launched = true;
    document.getElementById('launchCurtain')?.classList.add('is-hidden');
    await this.audio.selectTrack(initialTrackId);
    await this.audio.start();
    const v = this.getActiveVideo();
    if (v) {
      v.playbackRate = this.playbackRate;
      v.play().catch(() => {});
    }
    this._updatePlayBtn();
  }

  async togglePlay() {
    if (!this.launched) {
      await this.launch(this.audio.trackId);
      return;
    }
    const v = this.getActiveVideo();
    if (!v) return;
    if (v.paused) {
      await this.audio.start();
      v.playbackRate = this.playbackRate;
      v.play().catch(() => {});
    } else {
      v.pause();
      this.audio.pause();
    }
    this._updatePlayBtn();
  }

  stepFrames(deltaFrames) {
    if (!this.launched) {
      this.launched = true;
      document.getElementById('launchCurtain')?.classList.add('is-hidden');
    }
    const v = this.getActiveVideo();
    if (!v) return;
    if (!v.paused) {
      v.pause();
      this.audio.pause();
    }
    const fps = TITLES[this.activeTitleId].fps || 60;
    const nextT = Math.max(0, Math.min(v.duration || 999, v.currentTime + deltaFrames / fps));
    v.currentTime = nextT;
    this._updatePlayBtn();
  }

  setPlaybackSpeed(rate) {
    this.playbackRate = rate;
    for (const v of Object.values(this.videos)) {
      if (v) v.playbackRate = rate;
    }
    document.querySelectorAll('[data-speed]').forEach((b) => {
      b.classList.toggle('is-active', Number(b.getAttribute('data-speed')) === rate);
    });
  }

  switchTitle(nextId) {
    if (!TITLES[nextId] || nextId === this.activeTitleId) return;
    const prevVideo = this.getActiveVideo();
    const wasPlaying = prevVideo ? !prevVideo.paused : false;
    const prevPct =
      prevVideo && Number.isFinite(prevVideo.duration) && prevVideo.duration > 0
        ? prevVideo.currentTime / prevVideo.duration
        : 0;

    if (prevVideo) {
      prevVideo.pause();
      prevVideo.classList.remove('is-active');
    }

    this.activeTitleId = nextId;
    const nextVideo = this.getActiveVideo();
    this.audio.setActiveVideo(nextId);

    if (nextVideo) {
      nextVideo.playbackRate = this.playbackRate;
      if (this.syncSwap && Number.isFinite(nextVideo.duration) && nextVideo.duration > 0) {
        nextVideo.currentTime = prevPct * nextVideo.duration;
      }
      nextVideo.classList.add('is-active');
      if (wasPlaying) {
        nextVideo.play().catch(() => {});
      }
    }

    document.querySelectorAll('[data-title-switch]').forEach((btn) => {
      const active = btn.getAttribute('data-title-switch') === nextId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    this._renderTitleMeta();
    this._updatePlayBtn();
  }

  _updatePlayBtn() {
    const v = this.getActiveVideo();
    const btn = document.getElementById('playPauseBtn');
    if (btn) btn.textContent = v && !v.paused ? '❚❚' : '▶';
  }

  _renderTitleMeta() {
    const meta = TITLES[this.activeTitleId];
    document.getElementById('activeHwBadge').textContent = meta.hwBadge;
    document.getElementById('activeTitleHeading').textContent = meta.name;
    document.getElementById('hudModelTag').textContent = meta.modelTag;
    document.getElementById('dossierTier').textContent = meta.tier;
    document.getElementById('dossierName').textContent = meta.dossierName;
    document.getElementById('dossierDesc').textContent = meta.desc;

    // Render stats safely
    const statsEl = document.getElementById('dossierStats');
    const statNodes = meta.stats.map((st) => {
      const tile = document.createElement('div');
      tile.className = 'stat-tile';
      const v = document.createElement('span');
      v.className = 'stat-val';
      v.textContent = st.val;
      const k = document.createElement('span');
      k.className = 'stat-key';
      k.textContent = st.key;
      tile.append(v, k);
      return tile;
    });
    statsEl.replaceChildren(...statNodes);

    // Render chapter pills safely
    const chapRow = document.getElementById('chaptersRow');
    const chapNodes = meta.chapters.map((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-pill';
      btn.dataset.chapIdx = String(idx);

      const tSpan = document.createElement('span');
      tSpan.className = 'chapter-time';
      tSpan.textContent = fmtTime(ch.time).slice(0, 5);

      const lblSpan = document.createElement('span');
      lblSpan.textContent = ch.label;

      btn.append(tSpan, lblSpan);
      btn.addEventListener('click', async () => {
        if (!this.launched) {
          await this.launch(this.audio.trackId);
        }
        const v = this.getActiveVideo();
        if (v) {
          v.currentTime = ch.time;
          if (v.paused) {
            await this.audio.start();
            v.play().catch(() => {});
            this._updatePlayBtn();
          }
        }
      });
      return btn;
    });
    chapRow.replaceChildren(...chapNodes);
  }

  _renderTracks() {
    const list = document.getElementById('trackList');
    const nodes = SOUNDTRACKS.map((tr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'track-btn';
      btn.dataset.trackId = tr.id;
      btn.setAttribute('role', 'radio');

      const main = document.createElement('span');
      main.className = 'track-btn-main';
      const title = document.createElement('span');
      title.className = 'track-btn-title';
      title.textContent = tr.title;
      const sub = document.createElement('span');
      sub.className = 'track-btn-sub';
      sub.textContent = tr.subtitle;
      main.append(title, sub);

      const badge = document.createElement('span');
      badge.className = 'track-btn-badge';
      badge.textContent = tr.badge;

      btn.append(main, badge);
      btn.addEventListener('click', async () => {
        if (!this.launched) {
          await this.launch(tr.id);
        } else {
          await this.audio.selectTrack(tr.id);
        }
      });
      return btn;
    });
    list.replaceChildren(...nodes);
  }

  _syncAudioUi(st) {
    document.getElementById('nowPlayingTitle').textContent = st.track.title;
    document.getElementById('nowPlayingSub').textContent = st.track.subtitle;
    document.getElementById('eqBadge').textContent = `${st.track.badge} · ${st.track.bpm} BPM`;
    document.getElementById('eqStatus').textContent = !st.playing
      ? 'PAUSED'
      : st.muted
        ? 'MUTED'
        : 'LIVE MIX';
    document.getElementById('muteIcon').textContent = st.muted ? '🔇' : '🔊';

    const mPct = Math.round(st.musicVol * 100);
    const sPct = Math.round(st.sfxVol * 100);
    const ms = document.getElementById('musicSlider');
    const ss = document.getElementById('sfxSlider');
    if (ms) ms.value = String(mPct);
    if (ss) ss.value = String(sPct);
    document.getElementById('musicVal').textContent = `${mPct}%`;
    document.getElementById('sfxVal').textContent = `${sPct}%`;

    document.querySelectorAll('.track-btn').forEach((b) => {
      const active = b.dataset.trackId === st.trackId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-checked', active ? 'true' : 'false');
    });
  }

  _renderExplain() {
    const cfg = EXPLAIN_CONTENT[this.explainMode] || EXPLAIN_CONTENT.normie;
    const grid = document.getElementById('pipelineGrid');
    const cards = cfg.pipeline.map((p) => {
      const card = document.createElement('article');
      card.className = 'pipe-card';

      const step = document.createElement('span');
      step.className = 'pipe-step-tag';
      step.textContent = p.step;

      const h3 = document.createElement('h3');
      h3.className = 'pipe-title';
      h3.textContent = p.title;

      const body = document.createElement('p');
      body.className = 'pipe-body';
      body.textContent = p.body;

      const code = document.createElement('div');
      code.className = 'pipe-code';
      code.textContent = p.code;

      card.append(step, h3, body, code);
      return card;
    });
    grid.replaceChildren(...cards);

    document.getElementById('trainingTitle').textContent = cfg.trainingTitle;
    const stepsList = document.getElementById('trainingSteps');
    const stepItems = cfg.trainingSteps.map(([lead, rest]) => {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = lead;
      li.append(strong, document.createTextNode(rest));
      return li;
    });
    stepsList.replaceChildren(...stepItems);
  }

  _renderProfiles() {
    const pills = document.getElementById('profilePills');
    const nodes = EXEC_PROFILES.map((pr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'profile-pill' + (pr.id === this.activeProfileId ? ' is-active' : '');
      btn.textContent = pr.label;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', pr.id === this.activeProfileId ? 'true' : 'false');
      btn.addEventListener('click', () => {
        this.activeProfileId = pr.id;
        this._renderProfiles();
      });
      return btn;
    });
    pills.replaceChildren(...nodes);

    const active = EXEC_PROFILES.find((p) => p.id === this.activeProfileId) || EXEC_PROFILES[0];
    const box = document.getElementById('profileReadout');
    const p = document.createElement('p');
    p.className = 'profile-summary';
    p.textContent = active.summary;

    const chips = document.createElement('div');
    chips.className = 'profile-metrics';
    for (const m of active.metrics) {
      const chip = document.createElement('span');
      chip.className = 'profile-chip';
      chip.textContent = m;
      chips.appendChild(chip);
    }
    box.replaceChildren(p, chips);
  }

  _startRafLoop() {
    const tick = () => {
      this._updateTelemetry();
      this._drawEqualizer();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  _updateTelemetry() {
    const v = this.getActiveVideo();
    const meta = TITLES[this.activeTitleId];
    if (!v || !meta) return;

    const cur = Number.isFinite(v.currentTime) ? v.currentTime : 0;
    const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 0;
    const frameNum = Math.floor(cur * meta.fps);

    document.getElementById('frameCounter').textContent =
      `FRAME ${String(frameNum).padStart(5, '0')} @ ${meta.fps}Hz`;
    document.getElementById('timeReadout').textContent =
      `${fmtTime(cur)} / ${fmtTime(dur)}`;

    if (!this.scrubbing && dur > 0) {
      const sc = document.getElementById('videoScrubber');
      if (sc) sc.value = String(Math.round((cur / dur) * 1000));
    }

    // Highlight active chapter + intent pill
    let activeIdx = 0;
    for (let i = 0; i < meta.chapters.length; i += 1) {
      if (cur >= meta.chapters[i].time - 0.15) activeIdx = i;
    }
    const intentPill = document.getElementById('hudIntentPill');
    if (intentPill) {
      intentPill.textContent = this.launched ? meta.chapters[activeIdx].intent : 'READY · PRESS LAUNCH';
    }
    document.querySelectorAll('.chapter-pill').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.chapIdx) === activeIdx);
    });
  }

  _drawEqualizer() {
    const ctx = this.eqCtx;
    if (!ctx) return;
    const w = this.eqCanvas.width;
    const h = this.eqCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const st = this.audio.getState();
    const beatPhase = this.audio.getBeatPhase();
    const beatPulse = st.playing && !st.muted ? Math.pow(1 - beatPhase, 3) : 0;

    const dot = document.getElementById('beatDot');
    if (dot) {
      dot.style.transform = `scale(${1 + beatPulse * 0.45})`;
    }

    this.audio.getVisualizerBins(this.eqBins);
    const barCount = this.eqSmooth.length;
    const gap = 3;
    const barW = (w - gap * (barCount - 1)) / barCount;

    for (let i = 0; i < barCount; i += 1) {
      let target = 0.08;
      if (st.playing && !st.muted) {
        if (st.trackId === 'match-only') {
          // Subtle beat-reactive arcade activity bars when routing direct video audio
          const wave = Math.abs(Math.sin(performance.now() * 0.004 + i * 0.55));
          target = 0.18 + wave * 0.45 + beatPulse * 0.25;
        } else {
          const binIdx = Math.min(this.eqBins.length - 1, Math.floor(i * 1.6));
          target = Math.max(0.08, this.eqBins[binIdx] / 255);
        }
      }
      this.eqSmooth[i] += (target - this.eqSmooth[i]) * 0.28;
      const barH = Math.max(4, this.eqSmooth[i] * (h - 6));
      const x = i * (barW + gap);
      const y = h - barH;

      const grad = ctx.createLinearGradient(0, y, 0, h);
      if (st.trackId === 'sf3-jazzy-nyc') {
        grad.addColorStop(0, '#f59e0b');
        grad.addColorStop(1, '#d97706');
      } else if (st.trackId === 'sf3-kobu') {
        grad.addColorStop(0, '#34d399');
        grad.addColorStop(1, '#059669');
      } else {
        grad.addColorStop(0, '#38bdf8');
        grad.addColorStop(1, '#0284c7');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barW, barH);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__daycadeShowcase = new DayCadeShowcaseApp();
});
