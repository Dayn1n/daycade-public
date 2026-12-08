// DayCade Interactive GitHub Pages Showcase Controller
// Strict DOM safety: nodes built exclusively via createElement/textContent/replaceChildren.

import { SOUNDTRACKS, ShowcaseAudioEngine } from './audio-mixer.js';

const TITLE_ORDER = ['sf3', 'spf2tu', 'ai-vs-ai'];

const TITLES = {
  sf3: {
    id: 'sf3',
    name: 'Street Fighter III: 3rd Strike',
    statsLabel: '3RD STRIKE 1CC',
    modelTag: 'sfiii3ws_latest (1.50 MB) · Full 12-Stage Arcade Clear from Fighter Select',
    fps: 30,
    stats: [
      { val: '12 / 12', key: 'Full Arcade 1CC Clear' },
      { val: '3.06M', key: 'Final Arcade Score' },
      { val: '61+', key: 'Live Parries (Incl. Gill)' },
      { val: '1.50 MB', key: 'Browser AI Brain' },
    ],
    chapters: [
      { time: 0.0, label: 'Fighter Select', intent: 'COIN-IN · PICKING KEN + SUPER ART I' },
      { time: 16.03, label: 'S1 · Yang', intent: 'STAGE 1/12 · KEN vs YANG' },
      { time: 78.58, label: 'S2 · Alex', intent: 'STAGE 2/12 · KEN vs ALEX' },
      { time: 140.82, label: 'S3 · Oro', intent: 'STAGE 3/12 · KEN vs ORO' },
      { time: 213.3, label: 'S4 · Ken', intent: 'STAGE 4/12 · KEN MIRROR MATCH' },
      { time: 299.97, label: 'S5 · Dudley', intent: 'STAGE 5/12 · KEN vs DUDLEY' },
      { time: 377.25, label: 'S6 · Elena', intent: 'STAGE 6/12 · KEN vs ELENA' },
      { time: 454.87, label: 'S7 · Ryu', intent: 'STAGE 7/12 · KEN vs RYU' },
      { time: 521.23, label: 'S8 · Sean', intent: 'STAGE 8/12 · KEN vs SEAN' },
      { time: 574.92, label: 'S9 · Twelve', intent: 'STAGE 9/12 · KEN vs TWELVE' },
      { time: 638.78, label: 'S10 · Makoto', intent: 'STAGE 10/12 · KEN vs MAKOTO' },
      { time: 707.68, label: 'S11 · Urien', intent: 'STAGE 11/12 · KEN vs URIEN' },
      { time: 778.12, label: 'Boss · Gill', intent: 'FINAL BOSS · KEN vs GILL' },
      { time: 828.33, label: '1CC Clear!', intent: 'ARCADE 1CC COMPLETE · 12/12 WINS' },
    ],
  },
  spf2tu: {
    id: 'spf2tu',
    name: 'Super Puzzle Fighter II Turbo',
    statsLabel: 'PUZZLE FIGHTER HARD 1CC',
    modelTag: 'spf2tu_latest (912 KB) · Morrigan Full 9-Stage HARD Mode 1CC from Level Select',
    fps: 30,
    stats: [
      { val: '9 / 9', key: 'HARD Mode Arcade 1CC' },
      { val: '334K', key: 'Final HARD Score' },
      { val: '912 KB', key: 'Browser AI Brain' },
      { val: '60 Hz', key: '2-Ply Chain Solver' },
    ],
    chapters: [
      { time: 0.0, label: 'HARD + Morrigan', intent: 'COIN-IN · SELECTING HARD MODE + MORRIGAN' },
      { time: 23.93, label: 'Stage 1', intent: 'HARD STAGE 1/9 · MORRIGAN · 2-PLY + LSTM HYBRID' },
      { time: 81.87, label: 'Stage 2', intent: 'HARD STAGE 2/9 · BUILDING POWER GEMS' },
      { time: 138.77, label: 'Stage 3', intent: 'HARD STAGE 3/9 · CRASH CHAIN SURGE' },
      { time: 186.43, label: 'Stage 4', intent: 'HARD STAGE 4/9 · COUNTER-GEM DEFENSE' },
      { time: 341.1, label: 'Stage 5', intent: 'HARD STAGE 5/9 · HIGH-SPEED PLACEMENT' },
      { time: 428.0, label: 'Stage 6', intent: 'HARD STAGE 6/9 · CHAIN LOOKAHEAD' },
      { time: 496.2, label: 'Stage 7', intent: 'HARD STAGE 7/9 · GARBAGE CLEAR' },
      { time: 555.07, label: 'Stage 8', intent: 'HARD STAGE 8/9 · PRE-BOSS MATCH' },
      { time: 780.73, label: 'Final Boss', intent: 'HARD STAGE 9/9 · FINAL BOSS MATCH' },
      { time: 867.8, label: 'HARD 1CC Clear!', intent: 'HARD MODE 1CC COMPLETE · MORRIGAN 9/9 · 334K' },
    ],
  },
  'ai-vs-ai': {
    id: 'ai-vs-ai',
    name: 'AI vs AI — Model Showcase',
    statsLabel: 'AI VS AI SHOWCASE',
    modelTag: 'sfiii3ws_latest · sfiii3ws_daigo (60Hz) · spf2tu_latest',
    fps: 30,
    stats: [
      { val: '0f', key: 'Inhuman Mirror Speed' },
      { val: '15 / 15', key: 'Evo #37 Daigo Parry' },
      { val: '2-Ply', key: 'Puzzle AI Mirror' },
      { val: '0', key: 'Macros or Scripts' },
    ],
    chapters: [
      { time: 0.0, label: 'Dudley vs Makoto', intent: 'AI VS AI · FULL 2-ROUND INHUMAN MATCH · DUDLEY (SA3) vs MAKOTO (SA2)' },
      { time: 79.0, label: 'Ken vs Chun-Li', intent: 'AI VS AI · SF3 INHUMAN MIRROR · sfiii3ws_latest' },
      { time: 114.0, label: 'Ken vs Ryu', intent: 'AI VS AI · INHUMAN KEN vs TOURNAMENT RYU' },
      { time: 149.0, label: 'Evo #37 15-Parry K.O.', intent: 'LIVE 60HZ · 15/15 DAIGO PARRY + 12-HIT SHIPPU K.O.' },
      { time: 162.5, label: 'Puzzle AI vs AI', intent: 'AI VS AI · HYBRID LSTM vs 2-PLY GRANDMASTER' },
    ],
  },
};

const EXPLAIN_BY_GAME = {
  sf3: {
    eyebrow: 'HOW IT WORKS · 3RD STRIKE',
    heading: 'Brain + Robot Hands',
    detailsSummary: 'Training Method & 4 Difficulty Profiles',
    profileEyebrow: 'EXECUTION SPEED',
    profileHeading: 'Same Brain, 4 Speed Profiles',
    modes: {
      normie: {
        pipeline: [
          {
            step: '1 · READS MEMORY',
            title: "Reads the Game's Mind, Not Pixels",
            body: 'Instead of squinting at pixels, it reads exact positions, health, super meter, fireballs, and invisible hitboxes straight from memory—and peeks ahead to see the exact frame an attack lands.',
            code: '',
          },
          {
            step: '2 · 30 HZ BRAIN',
            title: 'Tiny AI Picks the Game Plan',
            body: 'A 1.5 MB neural net with short-term memory picks one of 28 clear tactics 30 times a second (poke, throw, anti-air, parry, punish, Super). Common-sense rules cross out impossible moves first.',
            code: '',
          },
          {
            step: '3 · 60 HZ HANDS',
            title: 'Robot Hands Hit Every Input',
            body: 'A deterministic 60 FPS execution engine converts the Brain’s call into frame-exact stick motions, parries, hit-confirms, and verified combos—running identically in Python and the browser.',
            code: '',
          },
        ],
        trainingTitle: 'Time-Travel Drills + Fight Club',
        trainingSteps: [
          ['Time-Travel Practice: ', 'Paused tense moments, tested 8 choices in parallel, and taught the AI whichever move actually won the exchange.'],
          ['Training-Only Coach: ', 'Used a bigger judge network during practice to learn faster, then threw it away on export so the shipped brain stays 1.5 MB.'],
          ['Fight Club League: ', 'Trained against the arcade CPU, copies of itself, older versions, and 5 custom cheese bots (parry baiters, fireball spammers, throw traps).'],
          ['Banned Villain Bot: ', 'Trained an exploiter bot purely to find holes in our AI, made our AI patch those holes, and locked the villain out from ever shipping.'],
        ],
      },
      spec: {
        pipeline: [
          {
            step: '01 · ADAPTER',
            title: 'SFIII3WSAdapter (192-dim)',
            body: 'Batched CPS-3 RAM + ROM reads decode 4-box hurtbox/hitbox geometry, 80-slot projectile pool TTC, 20-char + 3-SA one-hots, parry cooldowns, opponent habit EMAs, and a 24-step ROM animation oracle.',
            code: 'obs=192 | _walk_anim_oracle -> startup, active, recovery, next_hit_eta',
          },
          {
            step: '02 · POLICY',
            title: 'Asymmetric Actor-Critic LSTM',
            body: 'Exported actor is 192→192→192→LSTM(192)→Discrete(28) (375,196 f32 params) with -1e8 kinematic action masking. Training uses a decoupled 256-unit critic stripped at export.',
            code: 'packed=[obs_192, mask_28, flag_1] | KL(pi_ref || pi_theta)',
          },
          {
            step: '03 · EXEC CORE',
            title: '60 Hz SF3ExecutionCore',
            body: 'Int32Array(128) rollback snapshots + Mulberry32 PRNG mirrored 1:1 in JS: universal 19-char multi-hit parry, 1f-neutral Red Parry, Air-Parry land-cancel punish, and beam-searched routes.',
            code: '14/14 gates | 12/12 1CC | 15/15 Evo #37 12-hit K.O.',
          },
        ],
        trainingTitle: 'Counterfactual Rollback DAgger → KL-Anchored PFSP PPO',
        trainingSteps: [
          ['Stage 0 (Counterfactual DAgger): ', '12 parallel native FBNeo workers fork 1.91 MB opt_mode savestates on key frames, roll out 8 legal intents for 7 steps, and mine Q-targets to build frozen pi_ref.'],
          ['Stage 1 (KL Bootcamp): ', '3-state masked PPO with 2-epoch critic warmup vs CPU, sparring, pro_punish, V2 ref, and 5 adversarial Human-Killer bots.'],
          ['Stage 2–3 (Self-Play + Exploiter): ', '70/30 live mirror + PFSP historical mains, followed by a hard-banned Exploiter sparring branch and Main response.'],
          ['Stage 4 (Clinical Lock): ', 'Zero/low-shaping lock (sfiii3ws_latest) plus standalone 60 Hz Evo #37 Daigo LSTM (10/10 15-parry 12-hit Shippu K.O.s).'],
        ],
      },
    },
    profiles: [
      {
        id: 'inhuman',
        label: 'Inhuman',
        summary: 'Zero-frame cold reaction, 100% universal multi-hit parries, 1-pixel footsies spacing, and frame-1 max punishes.',
        metrics: ['0f Reaction', '100% Parry', '100% Throw Tech'],
      },
      {
        id: 'cracked',
        label: 'Cracked',
        summary: 'Arcade boss feel: 0f cold reaction and near-perfect medium/heavy & super parries without 1-pixel micro-dancing.',
        metrics: ['0f Reaction', '92–100% Parry', '100% Throw Tech'],
      },
      {
        id: 'tournament',
        label: 'Tournament',
        summary: 'Evo Top-8 champion tuning: 2-frame delay, realistic light-poke parry rates (24%), sharp jump/super parries (95%).',
        metrics: ['2f Reaction', '24–95% Parry', '90% HK Suite WR'],
      },
      {
        id: 'human_like',
        label: 'Human-Like',
        summary: 'Relaxed sparring partner: 8-frame reaction delay, jittered parry windows, and occasional missed hit-confirms.',
        metrics: ['8f Reaction', '8–65% Parry', '55% Throw Tech'],
      },
    ],
  },
  spf2tu: {
    eyebrow: 'HOW IT WORKS · PUZZLE FIGHTER',
    heading: '2-Ply Physics Solver + Neural Intuition',
    detailsSummary: 'Training Method & 4 Puzzle Fighter Instincts',
    profileEyebrow: 'SOLVER + NEURAL PRIORITIES',
    profileHeading: '4 Core Puzzle Fighter Instincts',
    modes: {
      normie: {
        pipeline: [
          {
            step: '1 · READS BOTH BOARDS',
            title: 'Sees Every Gem & Countdown Live',
            body: 'Instead of reading pixels, it reads both 6×13 gem boards directly from arcade RAM—normal gems, giant fused Power Gems, Crash Gems, Rainbow Diamonds, countdown timers, incoming garbage, and the Next piece.',
            code: '',
          },
          {
            step: '2 · LOOKAHEAD + BRAIN',
            title: 'Simulates 2 Moves Ahead, Then Adds Instinct',
            body: 'A fast physics simulator tests every legal drop spot for the current pair AND the Next preview pair to calculate chains and damage. Then a 912 KB neural net with memory nudges the choice—deciding when to build bigger vs. cash out early.',
            code: '',
          },
          {
            step: '3 · 60 HZ DROPPER',
            title: 'Zero-Mistake 60 FPS Placement',
            body: 'Once the exact column and rotation are chosen, a deterministic 60 Hz controller rotates, slides around tall stacks, and fast-drops the pair cleanly—never accidentally sealing Column 3 or wasting a Rainbow Diamond on the floor.',
            code: '',
          },
        ],
        trainingTitle: 'Physics Engine + 12-Worker League PPO',
        trainingSteps: [
          ['Exact Gem Physics First: ', 'Built an exact forward physics simulator of Puzzle Fighter gravity, ≥2×2 Power Gem fusion, multi-step chains, and garbage offsets so the AI never hallucinates illegal drops.'],
          ['Champion Solver Baseline: ', 'Tuned 30+ board weights (Column-3 survival, valley building, Diamond discipline, lethal spikes) to create a Grandmaster-level 2-ply lookahead baseline.'],
          ['Neural Residual Over Solver: ', 'Instead of making a neural net relearn basic gravity from scratch, we trained a 912 KB LSTM to add a learned strategic nudge on top of the 2-ply solver scores.'],
          ['12-Worker Fight Club: ', 'Trained across 12 live native CPS-2 emulators against the Arcade CPU, 1-ply solvers, Grandmaster bots, and randomized-style masters—reaching 100% win rate vs. Grandmaster and 9/9 Arcade 1CC.'],
        ],
      },
      spec: {
        pipeline: [
          {
            step: '01 · ADAPTER',
            title: 'SPF2TUAdapter (600-dim)',
            body: 'Decodes both 6×13 big-endian CPS-2 board buffers (0x00FFAB00 / 0x00FFAD00) into cell types (Normal, Crash, Power, Counter+countdown, Diamond), active/next pairs, col-3 danger height, and incoming counters.',
            code: 'obs=600 | 16-bit cell decode -> kind, color(1..4), countdown',
          },
          {
            step: '02 · HYBRID BRAIN',
            title: '2-Ply Beam Search + LSTM Residual',
            body: 'score_all_placements evaluates reachable Discrete(24) (col×rot) placements across 2 plies (beam=10, chain mults 1×..11×). Exported 912 KB LSTM (600→128→128→LSTM(128)→24, 228k params) adds 0.75-weight residual logits.',
            code: 'logits = prior_2ply + 0.75 * lstm_residual | valid_mask[24]',
          },
          {
            step: '03 · EXEC CORE',
            title: '60 Hz SPF2TUPlacementExecutor',
            body: 'Locks one target (col, rot) per spawned pair with path-reachability verification and soft-drop timing, running 1:1 identically in Python and browser JS with zero missed inputs.',
            code: '100% vs GM Solver | 9/9 Arcade 1CC | 287,440 Final Score',
          },
        ],
        trainingTitle: 'Tuned 2-Ply Prior → 12-Worker Residual PPO (train_spf2tu_v3)',
        trainingSteps: [
          ['Stage 0 (Forward Sim & Weights): ', 'Exact 6×13 gravity, maximal ≥2×2 Power Gem fusion, chain cascade simulator, and tuned Blend_BN_G1_50 champion weights (47/48 Normal+Hard, 6/6 Diamond IQ).'],
          ['Stage 1 (Action Space Collapse): ', 'Collapsed frame-by-frame button mashing into Discrete(24) legal (col×rot) placement decisions, eliminating wasted exploration on invalid paths.'],
          ['Stage 2 (Residual PPO League): ', '12 parallel NativeFBNeoCore workers with 0–45f spawn jitter train the LSTM residual against Arcade CPU, 1-ply Solver, Grandmaster, and perturbed-weight Master variants.'],
          ['Stage 3 (Web Export): ', 'Exported deterministic 912 KB float32 binary (spf2tu_latest.bin) achieving 1.00 train vs. GM win rate and zero-loss 9-stage Arcade 1CC clear.'],
        ],
      },
    },
    profiles: [
      {
        id: 'col3',
        label: 'Col-3 Survival',
        summary: 'In Puzzle Fighter you lose the instant Column 3 fills up. Heavy quadratic penalties keep Column 3 carved into a safe valley while building stacks on the wings.',
        metrics: ['Col-3 Danger Guard', 'Valley Bonus', 'Spire Penalty'],
      },
      {
        id: 'power_gems',
        label: 'Power Gems',
        summary: 'Fuses same-color blocks into massive ≥2×2 Power Gems without hoarding forever—penalizes burying Power Gems under mismatched colors or unready counters.',
        metrics: ['≥2×2 Fusion', 'Area^1.42 Scaling', 'Anti-Hoard Cap'],
      },
      {
        id: 'offset',
        label: 'Counter Offset',
        summary: 'Tracks opponent stack height and your exact incoming garbage counter queue, deciding whether to counter-cancel incoming rocks now or spike for an instant K.O.',
        metrics: ['Lethal Detection', 'Garbage Offset', 'Chain 1×→11×'],
      },
      {
        id: 'diamond',
        label: 'Diamond IQ',
        summary: 'Rainbow Diamonds erase every gem of one color on the board. Strict penalties (-650) stop floor-wasting Diamonds and steer them onto high-value counter clusters.',
        metrics: ['0 Floor Wastes', 'Counter Wipe', 'Power-Safe Targeting'],
      },
    ],
  },
};

const THEMES = [
  { id: 'dark', label: 'Dark' },
  { id: 'paper', label: 'Paper' },
];

function fmtShortTime(sec) {
  const s = Number.isFinite(sec) && sec > 0 ? sec : 0;
  const mins = Math.floor(s / 60);
  const whole = Math.floor(s - mins * 60);
  return `${String(mins).padStart(2, '0')}:${String(whole).padStart(2, '0')}`;
}

class DayCadeShowcaseApp {
  constructor() {
    this.activeTitleId = 'sf3';
    this.sf3Xray = false;
    this.syncSwap = false;
    this.explainGame = 'sf3';
    this.explainMode = 'normie';
    this.activeProfileByGame = { sf3: 'inhuman', spf2tu: 'col3' };
    this.themeIdx = 0;
    this.launched = false;
    this.playbackRate = 1.0;
    this.scrubbing = false;
    this.pseudoFullscreen = false;
    this._fsHideTimer = null;

    this.audio = new ShowcaseAudioEngine();
    this.viewportWrap = document.getElementById('viewportWrap');
    this.videos = {
      sf3: document.getElementById('video-sf3'),
      'sf3-xray': document.getElementById('video-sf3-xray'),
      spf2tu: document.getElementById('video-spf2tu'),
      'ai-vs-ai': document.getElementById('video-ai-vs-ai'),
    };
    this.audio.attachVideo('sf3', this.videos.sf3);
    this.audio.attachVideo('sf3-xray', this.videos['sf3-xray']);
    this.audio.attachVideo('spf2tu', this.videos.spf2tu);
    this.audio.attachVideo('ai-vs-ai', this.videos['ai-vs-ai']);

    this.eqCanvas = document.getElementById('eqCanvas');
    this.eqCtx = this.eqCanvas.getContext('2d');
    this.eqBins = new Uint8Array(64);
    this.eqSmooth = new Float32Array(20);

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
      const saved = localStorage.getItem('daycade_showcase_theme_v2');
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
      localStorage.setItem('daycade_showcase_theme_v2', t.id);
    } catch (_) {}
  }

  _bindDom() {
    // Game switcher tabs
    document.querySelectorAll('[data-title-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchTitle(btn.getAttribute('data-title-switch'));
      });
    });

    document.getElementById('xrayToggleBtn')?.addEventListener('click', () => this.toggleXray());
    document.getElementById('fsXrayBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleXray();
    });
    document.getElementById('swapNowBtn')?.addEventListener('click', () => {
      this.cycleTitle();
    });

    document.getElementById('fullscreenBtn')?.addEventListener('click', () => this.toggleFullscreen());
    document.getElementById('fsExitBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.exitFullscreen();
    });
    document.getElementById('fsPlayBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.togglePlay();
    });
    document.getElementById('fsSwapBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.cycleTitle();
    });
    document.getElementById('fsMusicBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.cycleTrack();
    });
    document.getElementById('fsMuteBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.toggleMute();
    });

    // Click viewport to play/pause once launched; double-click to toggle fullscreen
    this.viewportWrap?.addEventListener('click', (e) => {
      if (!this.launched) return;
      if (e.target.closest('.fs-overlay') || e.target.closest('.launch-curtain')) return;
      if (this.isFullscreen()) {
        this._bumpFsUi();
      } else {
        this.togglePlay();
      }
    });
    this.viewportWrap?.addEventListener('dblclick', (e) => {
      if (!this.launched) return;
      if (e.target.closest('.fs-overlay') || e.target.closest('.launch-curtain')) return;
      this.toggleFullscreen();
    });
    this.viewportWrap?.addEventListener('mousemove', () => {
      if (this.isFullscreen()) this._bumpFsUi();
    });
    this.viewportWrap?.addEventListener('touchstart', () => {
      if (this.isFullscreen()) this._bumpFsUi();
    }, { passive: true });

    const onFsChange = () => this._syncFullscreenUi();
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);

    // Collapsible pro tools drawer
    const toolsBtn = document.getElementById('toolsToggleBtn');
    const drawer = document.getElementById('proToolsDrawer');
    toolsBtn?.addEventListener('click', () => {
      const open = drawer.hasAttribute('hidden');
      if (open) drawer.removeAttribute('hidden');
      else drawer.setAttribute('hidden', '');
      toolsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toolsBtn.textContent = open ? 'Tools ▴' : 'Tools ▾';
    });

    document.getElementById('syncModeBtn')?.addEventListener('click', (e) => {
      this.syncSwap = !this.syncSwap;
      e.currentTarget.textContent = this.syncSwap ? 'Swap: Sync %' : 'Swap: Resume';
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

    // Explain game & mode toggles
    document.querySelectorAll('[data-explain-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setExplainGame(btn.getAttribute('data-explain-game') || 'sf3');
      });
    });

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
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        this.toggleFullscreen();
      } else if (e.key === 'x' || e.key === 'X') {
        e.preventDefault();
        if (this.activeTitleId === 'sf3') this.toggleXray();
      } else if (e.key === 'Escape' && this.pseudoFullscreen) {
        this.exitFullscreen();
      } else if (e.code === 'Tab') {
        e.preventDefault();
        this.cycleTitle();
      } else if (e.key === '1') {
        this.switchTitle('sf3');
      } else if (e.key === '2') {
        this.switchTitle('spf2tu');
      } else if (e.key === '3') {
        this.switchTitle('ai-vs-ai');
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

  isFullscreen() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      this.pseudoFullscreen
    );
  }

  async toggleFullscreen() {
    if (this.isFullscreen()) {
      await this.exitFullscreen();
      return;
    }
    if (!this.launched) {
      await this.launch(this.audio.trackId);
    }
    const el = this.viewportWrap;
    if (!el) return;
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else {
        this.pseudoFullscreen = true;
        el.classList.add('is-pseudo-fullscreen');
      }
    } catch (_) {
      // Fallback for browsers/iOS where Fullscreen API rejects
      this.pseudoFullscreen = true;
      el.classList.add('is-pseudo-fullscreen');
    }
    this._syncFullscreenUi();
    this._bumpFsUi();
  }

  async exitFullscreen() {
    if (this.pseudoFullscreen) {
      this.pseudoFullscreen = false;
      this.viewportWrap?.classList.remove('is-pseudo-fullscreen');
    }
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch (_) {}
    this._syncFullscreenUi();
  }

  _bumpFsUi() {
    if (!this.viewportWrap) return;
    this.viewportWrap.classList.add('fs-ui-visible');
    if (this._fsHideTimer) clearTimeout(this._fsHideTimer);
    this._fsHideTimer = setTimeout(() => {
      this.viewportWrap?.classList.remove('fs-ui-visible');
    }, 2600);
  }

  _syncFullscreenUi() {
    const fs = this.isFullscreen();
    const btn = document.getElementById('fullscreenBtn');
    if (btn) btn.textContent = fs ? '✕ Exit Fullscreen' : '⛶ Fullscreen';
    if (!fs) this.viewportWrap?.classList.remove('fs-ui-visible');
  }

  getActiveVideoKey() {
    if (this.activeTitleId === 'sf3' && this.sf3Xray) return 'sf3-xray';
    return this.activeTitleId;
  }

  getActiveVideo() {
    return this.videos[this.getActiveVideoKey()];
  }

  getActiveChapters() {
    const meta = TITLES[this.activeTitleId];
    if (this.activeTitleId === 'sf3' && this.sf3Xray && meta.xrayChapters) {
      return meta.xrayChapters;
    }
    return meta.chapters;
  }

  toggleXray() {
    if (this.activeTitleId !== 'sf3') return;
    const prevKey = this.getActiveVideoKey();
    const prevVideo = this.videos[prevKey];
    const wasPlaying = prevVideo ? !prevVideo.paused : false;
    const prevTime = prevVideo && Number.isFinite(prevVideo.currentTime) ? prevVideo.currentTime : 0;
    if (prevVideo) {
      prevVideo.pause();
      prevVideo.classList.remove('is-active');
    }

    this.sf3Xray = !this.sf3Xray;
    const nextKey = this.getActiveVideoKey();
    const nextVideo = this.videos[nextKey];
    this.audio.setActiveVideo(nextKey);
    if (nextVideo) {
      nextVideo.playbackRate = this.playbackRate;
      if (Number.isFinite(nextVideo.duration) && nextVideo.duration > 0) {
        nextVideo.currentTime = Math.min(nextVideo.duration - 0.05, prevTime);
      } else {
        nextVideo.currentTime = prevTime;
      }
      nextVideo.classList.add('is-active');
      if (wasPlaying) nextVideo.play().catch(() => {});
    }

    this._renderTitleMeta();
    this._updatePlayBtn();
    if (nextId === 'sf3' || nextId === 'spf2tu') {
      this.setExplainGame(nextId);
    }
  }

  setExplainGame(gameId) {
    if (!EXPLAIN_BY_GAME[gameId]) return;
    this.explainGame = gameId;
    document.querySelectorAll('[data-explain-game]').forEach((b) => {
      const active = b.getAttribute('data-explain-game') === gameId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    this._renderExplain();
    this._renderProfiles();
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

  cycleTitle() {
    const idx = TITLE_ORDER.indexOf(this.activeTitleId);
    const nextId = TITLE_ORDER[(idx + 1) % TITLE_ORDER.length];
    this.switchTitle(nextId);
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
    const nextKey = this.getActiveVideoKey();
    const nextVideo = this.videos[nextKey];
    this.audio.setActiveVideo(nextKey);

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
    if (nextId === 'sf3' || nextId === 'spf2tu') {
      this.setExplainGame(nextId);
    }
  }

  setExplainGame(gameId) {
    if (!EXPLAIN_BY_GAME[gameId]) return;
    this.explainGame = gameId;
    document.querySelectorAll('[data-explain-game]').forEach((b) => {
      const active = b.getAttribute('data-explain-game') === gameId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    this._renderExplain();
    this._renderProfiles();
  }

  _updatePlayBtn() {
    const v = this.getActiveVideo();
    const glyph = v && !v.paused ? '❚❚' : '▶';
    const btn = document.getElementById('playPauseBtn');
    const fsBtn = document.getElementById('fsPlayBtn');
    if (btn) btn.textContent = glyph;
    if (fsBtn) fsBtn.textContent = glyph;
  }

  _renderTitleMeta() {
    const meta = TITLES[this.activeTitleId];
    const isSf3 = this.activeTitleId === 'sf3';
    const xrayOn = isSf3 && this.sf3Xray;
    document.getElementById('activeTitleHeading').textContent = xrayOn
      ? `${meta.name} — X-Ray`
      : meta.name;
    document.getElementById('hudModelTag').textContent = meta.modelTag;
    document.getElementById('dossierTitle').textContent = meta.statsLabel;

    // Show X-Ray toggle only on 3rd Strike
    const xBtn = document.getElementById('xrayToggleBtn');
    const fsXBtn = document.getElementById('fsXrayBtn');
    if (xBtn) {
      xBtn.hidden = !isSf3;
      xBtn.classList.toggle('is-active', xrayOn);
      xBtn.setAttribute('aria-pressed', xrayOn ? 'true' : 'false');
      xBtn.textContent = xrayOn ? '⊞ X-Ray: ON' : '⊞ X-Ray';
    }
    if (fsXBtn) {
      fsXBtn.hidden = !isSf3;
      fsXBtn.classList.toggle('is-active', xrayOn);
      fsXBtn.textContent = xrayOn ? '⊞ X-Ray: ON' : '⊞ X-Ray';
    }

    this._updateFsStatus();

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

    const chapRow = document.getElementById('chaptersRow');
    const chapters = this.getActiveChapters();
    const chapNodes = chapters.map((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-pill';
      btn.dataset.chapIdx = String(idx);

      const tSpan = document.createElement('span');
      tSpan.className = 'chapter-time';
      tSpan.textContent = fmtShortTime(ch.time);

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

  _updateFsStatus() {
    const el = document.getElementById('fsStatusText');
    if (!el) return;
    const meta = TITLES[this.activeTitleId];
    const st = this.audio.getState();
    const suffix = this.activeTitleId === 'sf3' && this.sf3Xray ? ' [X-RAY]' : '';
    el.textContent = `${meta.name}${suffix} · ♪ ${st.track.shortTitle || st.track.title}`;
  }

  _renderTracks() {
    const list = document.getElementById('trackList');
    const nodes = SOUNDTRACKS.map((tr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'track-btn';
      btn.dataset.trackId = tr.id;
      btn.setAttribute('role', 'radio');

      const title = document.createElement('span');
      title.className = 'track-btn-title';
      title.textContent = tr.shortTitle || tr.title;

      const badge = document.createElement('span');
      badge.className = 'track-btn-badge';
      badge.textContent = tr.badge;

      btn.append(title, badge);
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
    document.getElementById('nowPlayingTitle').textContent = st.track.shortTitle || st.track.title;
    const muteGlyph = st.muted ? '🔇' : '🔊';
    document.getElementById('muteIcon').textContent = muteGlyph;
    const fsMute = document.getElementById('fsMuteBtn');
    if (fsMute) fsMute.textContent = muteGlyph;
    this._updateFsStatus();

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
    const gameCfg = EXPLAIN_BY_GAME[this.explainGame] || EXPLAIN_BY_GAME.sf3;
    const cfg = gameCfg.modes[this.explainMode] || gameCfg.modes.normie;
    const eyebrow = document.getElementById('archEyebrow');
    const heading = document.getElementById('archHeading');
    const summary = document.getElementById('detailsSummary');
    if (eyebrow) eyebrow.textContent = gameCfg.eyebrow;
    if (heading) heading.textContent = gameCfg.heading;
    if (summary) summary.textContent = gameCfg.detailsSummary;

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

      card.append(step, h3, body);
      if (p.code) {
        const code = document.createElement('div');
        code.className = 'pipe-code';
        code.textContent = p.code;
        card.append(code);
      }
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
    const gameCfg = EXPLAIN_BY_GAME[this.explainGame] || EXPLAIN_BY_GAME.sf3;
    const profiles = gameCfg.profiles;
    const activeId = this.activeProfileByGame[this.explainGame] || profiles[0].id;
    const pEye = document.getElementById('profileEyebrow');
    const pHead = document.getElementById('profileHeading');
    if (pEye) pEye.textContent = gameCfg.profileEyebrow;
    if (pHead) pHead.textContent = gameCfg.profileHeading;

    const pills = document.getElementById('profilePills');
    const nodes = profiles.map((pr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'profile-pill' + (pr.id === activeId ? ' is-active' : '');
      btn.textContent = pr.label;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', pr.id === activeId ? 'true' : 'false');
      btn.addEventListener('click', () => {
        this.activeProfileByGame[this.explainGame] = pr.id;
        this._renderProfiles();
      });
      return btn;
    });
    pills.replaceChildren(...nodes);

    const active = profiles.find((p) => p.id === activeId) || profiles[0];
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
      `${fmtShortTime(cur)} / ${fmtShortTime(dur)}`;

    if (!this.scrubbing && dur > 0) {
      const sc = document.getElementById('videoScrubber');
      if (sc) sc.value = String(Math.round((cur / dur) * 1000));
    }

    const chapters = this.getActiveChapters();
    let activeIdx = 0;
    for (let i = 0; i < chapters.length; i += 1) {
      if (cur >= chapters[i].time - 0.15) activeIdx = i;
    }
    const intentPill = document.getElementById('hudIntentPill');
    if (intentPill && chapters[activeIdx]) {
      intentPill.textContent = this.launched ? chapters[activeIdx].intent : 'READY';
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
      dot.style.transform = `scale(${1 + beatPulse * 0.4})`;
    }

    this.audio.getVisualizerBins(this.eqBins);
    const barCount = this.eqSmooth.length;
    const gap = 3;
    const barW = (w - gap * (barCount - 1)) / barCount;

    for (let i = 0; i < barCount; i += 1) {
      let target = 0.08;
      if (st.playing && !st.muted) {
        if (st.trackId === 'match-only') {
          const wave = Math.abs(Math.sin(performance.now() * 0.004 + i * 0.55));
          target = 0.18 + wave * 0.42 + beatPulse * 0.22;
        } else {
          const binIdx = Math.min(this.eqBins.length - 1, Math.floor(i * 1.8));
          target = Math.max(0.08, this.eqBins[binIdx] / 255);
        }
      }
      this.eqSmooth[i] += (target - this.eqSmooth[i]) * 0.28;
      const barH = Math.max(4, this.eqSmooth[i] * (h - 4));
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
