// DayCade Interactive GitHub Pages Showcase Controller (720p60 HD + Vector X-Ray)
// Strict DOM safety: nodes built exclusively via createElement/textContent/replaceChildren.

import { SOUNDTRACKS, ShowcaseAudioEngine } from './audio-mixer.js';
import { XrayVectorOverlay } from './xray-overlay.js';

const ASSET_VER = 'v=8';
const TITLE_ORDER = ['sf3', 'spf2tu', 'ai-vs-ai', 'evo37'];

const TITLES = {
  sf3: {
    id: 'sf3',
    name: 'Street Fighter III: 3rd Strike',
    statsLabel: '3RD STRIKE 1CC',
    modelTag: 'sfiii3ws_latest (1.50 MB) · Full 12-Stage Arcade Clear · 1280×720 @ 60Hz',
    fps: 60,
    poster: `./assets/sf3_poster.jpg?${ASSET_VER}`,
    manifestUrl: `./assets/sf3_manifest.json?${ASSET_VER}`,
    totalDuration: 833.33,
    segments: [
      { src: `./assets/sf3_p1.mp4?${ASSET_VER}`, xraySrc: `./assets/sf3_p1.xrt.gz?${ASSET_VER}`, startOffset: 0.0, duration: 213.3 },
      { src: `./assets/sf3_p2.mp4?${ASSET_VER}`, xraySrc: `./assets/sf3_p2.xrt.gz?${ASSET_VER}`, startOffset: 213.3, duration: 241.57 },
      { src: `./assets/sf3_p3.mp4?${ASSET_VER}`, xraySrc: `./assets/sf3_p3.xrt.gz?${ASSET_VER}`, startOffset: 454.87, duration: 183.91 },
      { src: `./assets/sf3_p4.mp4?${ASSET_VER}`, xraySrc: `./assets/sf3_p4.xrt.gz?${ASSET_VER}`, startOffset: 638.78, duration: 194.55 },
    ],
    stats: [
      { val: '12 / 12', key: 'Full Arcade 1CC Clear' },
      { val: '3.06M', key: 'Final Arcade Score' },
      { val: '71', key: 'Live Parries (Incl. Gill)' },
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
    modelTag: 'spf2tu_latest (912 KB) · Morrigan Full 9-Stage HARD 1CC · 1280×720 @ 60Hz',
    fps: 60,
    poster: `./assets/spf2tu_poster.jpg?${ASSET_VER}`,
    manifestUrl: `./assets/spf2tu_manifest.json?${ASSET_VER}`,
    totalDuration: 875.8,
    segments: [
      { src: `./assets/spf2tu_p1.mp4?${ASSET_VER}`, startOffset: 0.0, duration: 186.42 },
      { src: `./assets/spf2tu_p2.mp4?${ASSET_VER}`, startOffset: 186.42, duration: 309.77 },
      { src: `./assets/spf2tu_p3.mp4?${ASSET_VER}`, startOffset: 496.18, duration: 200.03 },
      { src: `./assets/spf2tu_p4.mp4?${ASSET_VER}`, startOffset: 696.22, duration: 179.6 },
    ],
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
    modelTag: 'sfiii3ws_latest · sfiii3ws_daigo (60Hz) · spf2tu_latest · 1280×720 @ 60Hz',
    fps: 60,
    poster: `./assets/ai_vs_ai_poster.jpg?${ASSET_VER}`,
    manifestUrl: `./assets/ai_vs_ai_manifest.json?${ASSET_VER}`,
    totalDuration: 222.5,
    segments: [
      { src: `./assets/ai_vs_ai_showcase.mp4?${ASSET_VER}`, startOffset: 0.0, duration: 222.5 },
    ],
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
  evo37: {
    id: 'evo37',
    name: "Evo #37 — X-Ray Director's Cut",
    statsLabel: 'EVO #37 NEURAL PARRY',
    modelTag: 'sfiii3ws_daigo (660 KB) · Live 60Hz X-Ray + Slow-Mo Breakdown · 1280×720 @ 60Hz',
    fps: 60,
    poster: `./assets/daigo_xray_poster.jpg?${ASSET_VER}`,
    manifestUrl: `./assets/evo37_manifest.json?${ASSET_VER}`,
    totalDuration: 47.5,
    preferMatchAudio: true,
    segments: [
      { src: `./assets/daigo_xray_cut.mp4?${ASSET_VER}`, startOffset: 0.0, duration: 47.5 },
    ],
    stats: [
      { val: '15 / 15', key: 'Live Neural Parries' },
      { val: '12 Hits', key: 'Shippu Super Art K.O.' },
      { val: '0.05 ms', key: '60Hz LSTM Inference' },
      { val: '660 KB', key: 'Standalone Daigo Brain' },
    ],
    chapters: [
      { time: 0.0, label: 'Live 60Hz X-Ray', intent: 'LIVE 60 FPS X-RAY · 15/15 PARRIES + 12-HIT SHIPPU K.O.' },
      { time: 13.0, label: 'Slow-Mo + Notepad', intent: '0.35x SLOW-MO X-RAY · HOW WE BUILT 3RD STRIKE TERMINATORS' },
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
          ['12-Worker Fight Club: ', 'Trained across 12 live native CPS-2 emulators against the Arcade CPU, 1-ply solvers, Grandmaster bots, and randomized-style masters—reaching 100% win rate vs. Grandmaster and 9/9 HARD Arcade 1CC.'],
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
            code: '100% vs GM Solver | 9/9 HARD 1CC | 334,210 Final Score',
          },
        ],
        trainingTitle: 'Tuned 2-Ply Prior → 12-Worker Residual PPO (train_spf2tu_v3)',
        trainingSteps: [
          ['Stage 0 (Forward Sim & Weights): ', 'Exact 6×13 gravity, maximal ≥2×2 Power Gem fusion, chain cascade simulator, and tuned Blend_BN_G1_50 champion weights (47/48 Normal+Hard, 6/6 Diamond IQ).'],
          ['Stage 1 (Action Space Collapse): ', 'Collapsed frame-by-frame button mashing into Discrete(24) legal (col×rot) placement decisions, eliminating wasted exploration on invalid paths.'],
          ['Stage 2 (Residual PPO League): ', '12 parallel NativeFBNeoCore workers with 0–45f spawn jitter train the LSTM residual against Arcade CPU, 1-ply Solver, Grandmaster, and perturbed-weight Master variants.'],
          ['Stage 3 (Web Export): ', 'Exported deterministic 912 KB float32 binary (spf2tu_latest.bin) achieving 1.00 train vs. GM win rate and zero-loss 9-stage HARD Mode 1CC clear.'],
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

function withVersion(url) {
  if (!url) return '';
  return url.includes('?') ? url : `${url}?${ASSET_VER}`;
}

class DayCadeShowcaseApp {
  constructor() {
    this.activeTitleId = 'sf3';
    this.activeSegIdx = 0;
    this.savedTimeByTitle = { sf3: 0, spf2tu: 0, 'ai-vs-ai': 0, evo37: 0 };
    this._savedBgmBeforeVideoMix = null;
    this.preloadedKey = null;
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

    // Animation / frame-callback handles (run ONLY while playing & visible)
    this._rafId = 0;
    this._vfcHandle = 0;
    this._vfcVideo = null;
    this._lastTimeText = '';
    this._lastFrameText = '';
    this._lastIntentText = '';
    this._lastScrubVal = -1;
    this._lastChapIdx = -1;
    this._chapterBtns = [];

    // Cached DOM references (zero per-frame getElementById / querySelectorAll)
    this.dom = {
      viewportWrap: document.getElementById('viewportWrap'),
      xrayCanvas: document.getElementById('xrayCanvas'),
      beatDot: document.getElementById('beatDot'),
      activeTitleHeading: document.getElementById('activeTitleHeading'),
      hudModelTag: document.getElementById('hudModelTag'),
      hudIntentPill: document.getElementById('hudIntentPill'),
      dossierTitle: document.getElementById('dossierTitle'),
      dossierStats: document.getElementById('dossierStats'),
      chaptersRow: document.getElementById('chaptersRow'),
      xrayToggleBtn: document.getElementById('xrayToggleBtn'),
      fsXrayBtn: document.getElementById('fsXrayBtn'),
      fullscreenBtn: document.getElementById('fullscreenBtn'),
      fsStatusText: document.getElementById('fsStatusText'),
      playPauseBtn: document.getElementById('playPauseBtn'),
      fsPlayBtn: document.getElementById('fsPlayBtn'),
      videoScrubber: document.getElementById('videoScrubber'),
      timeReadout: document.getElementById('timeReadout'),
      frameCounter: document.getElementById('frameCounter'),
      proToolsDrawer: document.getElementById('proToolsDrawer'),
      toolsToggleBtn: document.getElementById('toolsToggleBtn'),
      launchCurtain: document.getElementById('launchCurtain'),
      nowPlayingTitle: document.getElementById('nowPlayingTitle'),
      muteIcon: document.getElementById('muteIcon'),
      fsMuteBtn: document.getElementById('fsMuteBtn'),
      musicSlider: document.getElementById('musicSlider'),
      sfxSlider: document.getElementById('sfxSlider'),
      musicVal: document.getElementById('musicVal'),
      sfxVal: document.getElementById('sfxVal'),
      themeLabel: document.getElementById('themeLabel'),
      eqCanvas: document.getElementById('eqCanvas'),
      trackList: document.getElementById('trackList'),
      titleSwitchBtns: Array.from(document.querySelectorAll('[data-title-switch]')),
      speedBtns: Array.from(document.querySelectorAll('[data-speed]')),
      explainGameBtns: Array.from(document.querySelectorAll('[data-explain-game]')),
      explainModeBtns: Array.from(document.querySelectorAll('[data-explain-mode]')),
    };

    this.video = document.getElementById('stageVideo');
    this.standbyVideo = document.getElementById('stageVideoStandby');
    this.audio = new ShowcaseAudioEngine();
    this.audio.setVideoElement(this.video);
    this.xray = new XrayVectorOverlay(this.dom.xrayCanvas, this.dom.viewportWrap);

    this.eqCtx = this.dom.eqCanvas ? this.dom.eqCanvas.getContext('2d') : null;
    this.eqBins = new Uint8Array(64);
    this.eqSmooth = new Float32Array(20);
    this._eqGradients = this._buildEqGradients();

    this._loadTheme();
    this._bindDom();
    this._bindVideoEvents(this.video);
    this._bindVideoEvents(this.standbyVideo);
    this._renderTracks();
    this._renderTitleMeta();
    this._renderExplain();
    this._renderProfiles();
    this._syncAudioUi(this.audio.getState());
    this._drawEqualizer(true);

    this.audio.onStateChange = (st) => {
      this._syncAudioUi(st);
      if (st.muted || !st.playing) {
        this._drawEqualizer(true);
      }
    };

    // Load exact generated manifests asynchronously, then bind initial segment metadata
    this._loadSegment(0, 0, false);
    this._fetchManifests();
  }

  _buildEqGradients() {
    if (!this.eqCtx || !this.dom.eqCanvas) return {};
    const h = this.dom.eqCanvas.height;
    const make = (c0, c1) => {
      const g = this.eqCtx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, c0);
      g.addColorStop(1, c1);
      return g;
    };
    return {
      'sf3-jazzy-nyc': make('#f59e0b', '#d97706'),
      'sf3-kobu': make('#34d399', '#059669'),
      default: make('#38bdf8', '#0284c7'),
    };
  }

  async _fetchManifests() {
    await Promise.all(
      TITLE_ORDER.map(async (id) => {
        const meta = TITLES[id];
        if (!meta.manifestUrl) return;
        try {
          const res = await fetch(meta.manifestUrl);
          if (!res.ok) return;
          const m = await res.json();
          if (Array.isArray(m.segments) && m.segments.length > 0) {
            meta.segments = m.segments.map((s) => ({
              src: withVersion(s.src),
              xraySrc: s.xraySrc ? withVersion(s.xraySrc) : null,
              startOffset: Number(s.startOffset) || 0,
              duration: Number(s.duration) || 0,
            }));
          }
          if (Number.isFinite(m.totalDuration) && m.totalDuration > 0) {
            meta.totalDuration = m.totalDuration;
          }
          if (Array.isArray(m.chapters) && m.chapters.length > 0) {
            meta.chapters = m.chapters;
          }
          if (id === this.activeTitleId) {
            this._renderTitleMeta();
            this._updateUiOnce(true);
          }
        } catch (_) {
          // Keep static fallback metadata
        }
      })
    );
  }

  _bindVideoEvents(v) {
    if (!v || v.__daycadeBound) return;
    v.__daycadeBound = true;
    v.addEventListener('play', () => {
      if (v !== this.video) return;
      this._updatePlayBtn();
      this._syncLoopState();
      this._scheduleXrayVfc();
    });
    v.addEventListener('pause', () => {
      if (v !== this.video) return;
      this._updatePlayBtn();
      this._syncLoopState();
      this._updateUiOnce(true);
      this._renderXrayNow(true);
    });
    v.addEventListener('seeked', () => {
      if (v !== this.video) return;
      this._updateUiOnce(true);
      this._renderXrayNow(true);
    });
    v.addEventListener('loadedmetadata', () => {
      if (v !== this.video) return;
      this._updateUiOnce(true);
      this._renderXrayNow(true);
    });
    v.addEventListener('ended', () => {
      if (v !== this.video) return;
      this._handleSegmentEnded();
    });
  }

  _handleSegmentEnded() {
    const meta = TITLES[this.activeTitleId];
    const segs = meta.segments;
    if (!segs || segs.length <= 1) {
      this.video.currentTime = 0;
      if (this.launched) this.video.play().catch(() => {});
      return;
    }
    const nextIdx = (this.activeSegIdx + 1) % segs.length;
    this._loadSegment(nextIdx, 0, true);
  }

  _getCurrentSegment() {
    const meta = TITLES[this.activeTitleId];
    return meta.segments[this.activeSegIdx] || meta.segments[0];
  }

  _getGlobalTime() {
    const seg = this._getCurrentSegment();
    const local = this.video && Number.isFinite(this.video.currentTime) ? this.video.currentTime : 0;
    return (seg ? seg.startOffset : 0) + local;
  }

  _getTotalDuration() {
    const meta = TITLES[this.activeTitleId];
    if (meta.totalDuration > 0) return meta.totalDuration;
    const last = meta.segments[meta.segments.length - 1];
    return last ? last.startOffset + last.duration : 0;
  }

  _resolveGlobalTime(titleId, globalSec) {
    const meta = TITLES[titleId];
    const segs = meta.segments;
    const clamped = Math.max(0, Math.min(meta.totalDuration || 9999, globalSec));
    for (let i = 0; i < segs.length; i += 1) {
      const s = segs[i];
      const end = s.startOffset + s.duration;
      if (clamped < end - 0.02 || i === segs.length - 1) {
        return { segIdx: i, localSec: Math.max(0, clamped - s.startOffset), seg: s };
      }
    }
    return { segIdx: 0, localSec: 0, seg: segs[0] };
  }

  _loadSegment(segIdx, localSec, autoPlay) {
    const meta = TITLES[this.activeTitleId];
    const segs = meta.segments;
    const idx = Math.max(0, Math.min(segs.length - 1, segIdx));
    const seg = segs[idx];
    if (!seg) return;

    this.activeSegIdx = idx;
    const wantedKey = `${this.activeTitleId}:${idx}`;

    // Instant gapless swap if standby video already pre-buffered this exact segment!
    if (
      this.preloadedKey === wantedKey &&
      this.standbyVideo &&
      this.standbyVideo.readyState >= 2 &&
      Math.abs((this.standbyVideo.currentTime || 0) - localSec) < 0.25
    ) {
      const oldActive = this.video;
      const newActive = this.standbyVideo;
      oldActive.pause();
      oldActive.classList.remove('is-active');
      oldActive.classList.add('is-standby');

      newActive.classList.remove('is-standby');
      newActive.classList.add('is-active');
      newActive.playbackRate = this.playbackRate;
      if (localSec > 0.05) newActive.currentTime = localSec;

      this.video = newActive;
      this.standbyVideo = oldActive;
      this.preloadedKey = null;
      this.audio.setVideoElement(this.video);
      if (autoPlay) {
        this.video.play().catch(() => {});
      }
    } else {
      const targetSrc = new URL(seg.src, window.location.href).href;
      this.video.poster = meta.poster || '';
      if (this.video.src !== targetSrc) {
        this.video.pause();
        this.video.src = seg.src;
        this.video.preload = autoPlay ? 'auto' : 'metadata';
        this.video.load();
      }
      this.video.playbackRate = this.playbackRate;
      const applySeekAndPlay = () => {
        if (localSec > 0.02) {
          try {
            this.video.currentTime = localSec;
          } catch (_) {}
        }
        if (autoPlay) {
          this.video.play().catch(() => {});
        }
      };
      if (this.video.readyState >= 1) {
        applySeekAndPlay();
      } else {
        this.video.addEventListener('loadedmetadata', applySeekAndPlay, { once: true });
      }
      this.audio.setVideoElement(this.video);
    }

    // Load vector X-Ray track only for 3rd Strike when X-Ray is enabled
    if (this.activeTitleId === 'sf3' && this.sf3Xray && seg.xraySrc) {
      this.xray.setEnabled(true);
      this.xray.loadTrack(seg.xraySrc).then(() => this._renderXrayNow(true));
    } else {
      this.xray.setEnabled(false);
    }

    this._scheduleXrayVfc();
    this._updateUiOnce(true);
    this._updatePlayBtn();
  }

  _maybePreloadNextSegment() {
    const meta = TITLES[this.activeTitleId];
    if (!meta.segments || meta.segments.length <= 1 || !this.video) return;
    const dur = this.video.duration;
    if (!Number.isFinite(dur) || dur <= 0) return;
    const rem = dur - this.video.currentTime;
    if (rem > 9.0) return;

    const nextIdx = (this.activeSegIdx + 1) % meta.segments.length;
    const nextKey = `${this.activeTitleId}:${nextIdx}`;
    if (this.preloadedKey === nextKey) return;

    const nextSeg = meta.segments[nextIdx];
    if (!nextSeg || !this.standbyVideo) return;
    this.preloadedKey = nextKey;
    this.standbyVideo.pause();
    this.standbyVideo.src = nextSeg.src;
    this.standbyVideo.preload = 'auto';
    this.standbyVideo.currentTime = 0;
    this.standbyVideo.load();
    if (this.activeTitleId === 'sf3' && this.sf3Xray && nextSeg.xraySrc) {
      this.xray.preloadTrack(nextSeg.xraySrc);
    }
  }

  _seekGlobal(globalSec, autoPlay = null) {
    const meta = TITLES[this.activeTitleId];
    const { segIdx, localSec } = this._resolveGlobalTime(this.activeTitleId, globalSec);
    const shouldPlay = autoPlay !== null ? autoPlay : (this.video ? !this.video.paused : false);
    this.savedTimeByTitle[this.activeTitleId] = Math.max(0, Math.min(meta.totalDuration || 9999, globalSec));

    if (segIdx !== this.activeSegIdx) {
      this._loadSegment(segIdx, localSec, shouldPlay);
      return;
    }
    if (this.video) {
      const maxLocal = Number.isFinite(this.video.duration) && this.video.duration > 0
        ? Math.max(0, this.video.duration - 0.02)
        : localSec;
      this.video.currentTime = Math.min(maxLocal, localSec);
      if (shouldPlay && this.video.paused) {
        this.video.play().catch(() => {});
      }
    }
    this._updateUiOnce(true);
    this._renderXrayNow(true);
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
    if (this.dom.themeLabel) this.dom.themeLabel.textContent = t.label;
    try {
      localStorage.setItem('daycade_showcase_theme_v2', t.id);
    } catch (_) {}
  }

  _bindDom() {
    this.dom.titleSwitchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchTitle(btn.getAttribute('data-title-switch'));
      });
    });

    this.dom.xrayToggleBtn?.addEventListener('click', () => this.toggleXray());
    this.dom.fsXrayBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleXray();
    });
    document.getElementById('swapNowBtn')?.addEventListener('click', () => this.cycleTitle());

    this.dom.fullscreenBtn?.addEventListener('click', () => this.toggleFullscreen());
    document.getElementById('fsExitBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.exitFullscreen();
    });
    this.dom.fsPlayBtn?.addEventListener('click', (e) => {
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
    this.dom.fsMuteBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audio.toggleMute();
    });

    this.dom.viewportWrap?.addEventListener('click', (e) => {
      if (!this.launched) return;
      if (e.target.closest('.fs-overlay') || e.target.closest('.launch-curtain')) return;
      if (this.isFullscreen()) {
        this._bumpFsUi();
      } else {
        this.togglePlay();
      }
    });
    this.dom.viewportWrap?.addEventListener('dblclick', (e) => {
      if (!this.launched) return;
      if (e.target.closest('.fs-overlay') || e.target.closest('.launch-curtain')) return;
      this.toggleFullscreen();
    });
    this.dom.viewportWrap?.addEventListener('mousemove', () => {
      if (this.isFullscreen()) this._bumpFsUi();
    }, { passive: true });
    this.dom.viewportWrap?.addEventListener('touchstart', () => {
      if (this.isFullscreen()) this._bumpFsUi();
    }, { passive: true });

    const onFsChange = () => {
      this._syncFullscreenUi();
      this.xray.resize();
      this._renderXrayNow(true);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    document.addEventListener('visibilitychange', () => this._syncLoopState());

    this.dom.toolsToggleBtn?.addEventListener('click', () => {
      const drawer = this.dom.proToolsDrawer;
      const open = drawer.hasAttribute('hidden');
      if (open) drawer.removeAttribute('hidden');
      else drawer.setAttribute('hidden', '');
      this.dom.toolsToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      this.dom.toolsToggleBtn.textContent = open ? 'Tools ▴' : 'Tools ▾';
      if (open) this._updateUiOnce(true);
    });

    document.getElementById('syncModeBtn')?.addEventListener('click', (e) => {
      this.syncSwap = !this.syncSwap;
      e.currentTarget.textContent = this.syncSwap ? 'Swap: Sync %' : 'Swap: Resume';
    });

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      this.themeIdx = (this.themeIdx + 1) % THEMES.length;
      this._applyTheme();
    });

    document.getElementById('launchPrimaryBtn')?.addEventListener('click', () => {
      this.launch('sf3-jazzy-nyc');
    });
    document.getElementById('launchGameAudioBtn')?.addEventListener('click', () => {
      this.launch('match-only');
    });

    this.dom.playPauseBtn?.addEventListener('click', () => this.togglePlay());
    document.getElementById('stepBackBtn')?.addEventListener('click', () => this.stepFrames(-1));
    document.getElementById('stepFwdBtn')?.addEventListener('click', () => this.stepFrames(1));

    this.dom.speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.getAttribute('data-speed')) || 1;
        this.setPlaybackSpeed(rate);
      });
    });

    const scrubber = this.dom.videoScrubber;
    scrubber?.addEventListener('pointerdown', () => {
      this.scrubbing = true;
    });
    scrubber?.addEventListener('input', () => {
      const total = this._getTotalDuration();
      if (total > 0) {
        const targetSec = (Number(scrubber.value) / 1000) * total;
        this._seekGlobal(targetSec);
      }
    });
    const endScrub = () => {
      this.scrubbing = false;
    };
    scrubber?.addEventListener('pointerup', endScrub);
    scrubber?.addEventListener('change', endScrub);

    document.getElementById('muteBtn')?.addEventListener('click', () => this.audio.toggleMute());
    this.dom.musicSlider?.addEventListener('input', () => {
      this.audio.setMusicVolume(Number(this.dom.musicSlider.value) / 100);
    });
    this.dom.sfxSlider?.addEventListener('input', () => {
      this.audio.setSfxVolume(Number(this.dom.sfxSlider.value) / 100);
    });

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

    this.dom.explainGameBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setExplainGame(btn.getAttribute('data-explain-game') || 'sf3');
      });
    });

    this.dom.explainModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.explainMode = btn.getAttribute('data-explain-mode') || 'normie';
        this.dom.explainModeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        this._renderExplain();
      });
    });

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
      } else if (e.key === '4') {
        this.switchTitle('evo37');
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
    const el = this.dom.viewportWrap;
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
      this.pseudoFullscreen = true;
      el.classList.add('is-pseudo-fullscreen');
    }
    this._syncFullscreenUi();
    this._bumpFsUi();
    this.xray.resize();
    this._renderXrayNow(true);
  }

  async exitFullscreen() {
    if (this.pseudoFullscreen) {
      this.pseudoFullscreen = false;
      this.dom.viewportWrap?.classList.remove('is-pseudo-fullscreen');
    }
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch (_) {}
    this._syncFullscreenUi();
    this.xray.resize();
    this._renderXrayNow(true);
  }

  _bumpFsUi() {
    if (!this.dom.viewportWrap) return;
    this.dom.viewportWrap.classList.add('fs-ui-visible');
    if (this._fsHideTimer) clearTimeout(this._fsHideTimer);
    this._fsHideTimer = setTimeout(() => {
      this.dom.viewportWrap?.classList.remove('fs-ui-visible');
    }, 2600);
  }

  _syncFullscreenUi() {
    const fs = this.isFullscreen();
    if (this.dom.fullscreenBtn) {
      this.dom.fullscreenBtn.textContent = fs ? '✕ Exit Fullscreen' : '⛶ Fullscreen';
    }
    if (!fs) this.dom.viewportWrap?.classList.remove('fs-ui-visible');
  }

  getActiveVideo() {
    return this.video;
  }

  getActiveChapters() {
    return TITLES[this.activeTitleId].chapters;
  }

  toggleXray() {
    if (this.activeTitleId !== 'sf3') return;
    this.sf3Xray = !this.sf3Xray;
    const seg = this._getCurrentSegment();
    this.xray.setEnabled(this.sf3Xray);
    if (this.sf3Xray && seg && seg.xraySrc) {
      this.xray.loadTrack(seg.xraySrc).then(() => this._renderXrayNow(true));
      this._scheduleXrayVfc();
    } else {
      this.xray.clear();
    }
    this._renderTitleMeta();
  }

  setExplainGame(gameId) {
    if (!EXPLAIN_BY_GAME[gameId]) return;
    this.explainGame = gameId;
    this.dom.explainGameBtns.forEach((b) => {
      const active = b.getAttribute('data-explain-game') === gameId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    this._renderExplain();
    this._renderProfiles();
  }

  async launch(initialTrackId) {
    this.launched = true;
    this.dom.launchCurtain?.classList.add('is-hidden');
    await this.audio.selectTrack(initialTrackId);
    await this.audio.start();
    if (this.video) {
      this.video.playbackRate = this.playbackRate;
      this.video.play().catch(() => {});
    }
    this._updatePlayBtn();
    this._syncLoopState();
  }

  async togglePlay() {
    if (!this.launched) {
      await this.launch(this.audio.trackId);
      return;
    }
    if (!this.video) return;
    if (this.video.paused) {
      await this.audio.start();
      this.video.playbackRate = this.playbackRate;
      this.video.play().catch(() => {});
    } else {
      this.video.pause();
      this.audio.pause();
    }
    this._updatePlayBtn();
    this._syncLoopState();
  }

  stepFrames(deltaFrames) {
    if (!this.launched) {
      this.launched = true;
      this.dom.launchCurtain?.classList.add('is-hidden');
    }
    if (!this.video) return;
    if (!this.video.paused) {
      this.video.pause();
      this.audio.pause();
    }
    const fps = TITLES[this.activeTitleId].fps || 60;
    const total = this._getTotalDuration();
    const nextGlobal = Math.max(0, Math.min(total || 9999, this._getGlobalTime() + deltaFrames / fps));
    this._seekGlobal(nextGlobal, false);
    this._updatePlayBtn();
  }

  setPlaybackSpeed(rate) {
    this.playbackRate = rate;
    if (this.video) this.video.playbackRate = rate;
    if (this.standbyVideo) this.standbyVideo.playbackRate = rate;
    this.dom.speedBtns.forEach((b) => {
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
    const wasPlaying = this.video ? !this.video.paused : false;
    const prevGlobal = this._getGlobalTime();
    const prevDur = this._getTotalDuration();
    const prevPct = prevDur > 0 ? prevGlobal / prevDur : 0;
    this.savedTimeByTitle[this.activeTitleId] = prevGlobal;

    if (this.video) this.video.pause();
    this.preloadedKey = null;
    this.activeTitleId = nextId;

    const nextDur = this._getTotalDuration();
    const targetGlobal = this.syncSwap && nextDur > 0 ? prevPct * nextDur : (this.savedTimeByTitle[nextId] || 0);
    const { segIdx, localSec } = this._resolveGlobalTime(nextId, targetGlobal);

    this.dom.titleSwitchBtns.forEach((btn) => {
      const active = btn.getAttribute('data-title-switch') === nextId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    this._renderTitleMeta();
    this._loadSegment(segIdx, localSec, wasPlaying);

    // Avoid double BGM clash on videos that already carry their own QSound + BGM mix (Evo #37 cut)
    const nextMeta = TITLES[nextId];
    if (nextMeta.preferMatchAudio) {
      if (this.audio.trackId !== 'match-only') {
        this._savedBgmBeforeVideoMix = this.audio.trackId;
        this.audio.selectTrack('match-only');
      }
    } else if (this._savedBgmBeforeVideoMix && this.audio.trackId === 'match-only') {
      const restore = this._savedBgmBeforeVideoMix;
      this._savedBgmBeforeVideoMix = null;
      this.audio.selectTrack(restore);
    }

    if (nextId === 'sf3' || nextId === 'spf2tu') {
      this.setExplainGame(nextId);
    } else if (nextId === 'evo37') {
      this.setExplainGame('sf3');
    }
  }

  _updatePlayBtn() {
    const glyph = this.video && !this.video.paused ? '❚❚' : '▶';
    if (this.dom.playPauseBtn) this.dom.playPauseBtn.textContent = glyph;
    if (this.dom.fsPlayBtn) this.dom.fsPlayBtn.textContent = glyph;
  }

  _renderTitleMeta() {
    const meta = TITLES[this.activeTitleId];
    const isSf3 = this.activeTitleId === 'sf3';
    const xrayOn = isSf3 && this.sf3Xray;
    if (this.dom.activeTitleHeading) {
      this.dom.activeTitleHeading.textContent = xrayOn ? `${meta.name} — X-Ray` : meta.name;
    }
    if (this.dom.hudModelTag) this.dom.hudModelTag.textContent = meta.modelTag;
    if (this.dom.dossierTitle) this.dom.dossierTitle.textContent = meta.statsLabel;

    if (this.dom.xrayToggleBtn) {
      this.dom.xrayToggleBtn.hidden = !isSf3;
      this.dom.xrayToggleBtn.classList.toggle('is-active', xrayOn);
      this.dom.xrayToggleBtn.setAttribute('aria-pressed', xrayOn ? 'true' : 'false');
      this.dom.xrayToggleBtn.textContent = xrayOn ? '⊞ X-Ray: ON' : '⊞ X-Ray';
    }
    if (this.dom.fsXrayBtn) {
      this.dom.fsXrayBtn.hidden = !isSf3;
      this.dom.fsXrayBtn.classList.toggle('is-active', xrayOn);
      this.dom.fsXrayBtn.textContent = xrayOn ? '⊞ X-Ray: ON' : '⊞ X-Ray';
    }

    this._updateFsStatus();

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
    this.dom.dossierStats?.replaceChildren(...statNodes);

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
        } else if (this.video?.paused) {
          await this.audio.start();
        }
        this._seekGlobal(ch.time, true);
        this._updatePlayBtn();
      });
      return btn;
    });
    this._chapterBtns = chapNodes;
    this._lastChapIdx = -1;
    this.dom.chaptersRow?.replaceChildren(...chapNodes);
    this._updateUiOnce(true);
  }

  _updateFsStatus() {
    if (!this.dom.fsStatusText) return;
    const meta = TITLES[this.activeTitleId];
    const st = this.audio.getState();
    const suffix = this.activeTitleId === 'sf3' && this.sf3Xray ? ' [X-RAY]' : '';
    this.dom.fsStatusText.textContent = `${meta.name}${suffix} · ♪ ${st.track.shortTitle || st.track.title}`;
  }

  _renderTracks() {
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
    this._trackBtns = nodes;
    this.dom.trackList?.replaceChildren(...nodes);
  }

  _syncAudioUi(st) {
    if (this.dom.nowPlayingTitle) {
      this.dom.nowPlayingTitle.textContent = st.track.shortTitle || st.track.title;
    }
    const muteGlyph = st.muted ? '🔇' : '🔊';
    if (this.dom.muteIcon) this.dom.muteIcon.textContent = muteGlyph;
    if (this.dom.fsMuteBtn) this.dom.fsMuteBtn.textContent = muteGlyph;
    this._updateFsStatus();

    const mPct = Math.round(st.musicVol * 100);
    const sPct = Math.round(st.sfxVol * 100);
    if (this.dom.musicSlider) this.dom.musicSlider.value = String(mPct);
    if (this.dom.sfxSlider) this.dom.sfxSlider.value = String(sPct);
    if (this.dom.musicVal) this.dom.musicVal.textContent = `${mPct}%`;
    if (this.dom.sfxVal) this.dom.sfxVal.textContent = `${sPct}%`;

    if (this._trackBtns) {
      for (const b of this._trackBtns) {
        const active = b.dataset.trackId === st.trackId;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', active ? 'true' : 'false');
      }
    }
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
    grid?.replaceChildren(...cards);

    const trainTitle = document.getElementById('trainingTitle');
    if (trainTitle) trainTitle.textContent = cfg.trainingTitle;
    const stepsList = document.getElementById('trainingSteps');
    const stepItems = cfg.trainingSteps.map(([lead, rest]) => {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = lead;
      li.append(strong, document.createTextNode(rest));
      return li;
    });
    stepsList?.replaceChildren(...stepItems);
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
    pills?.replaceChildren(...nodes);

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
    box?.replaceChildren(p, chips);
  }

  _isPlaying() {
    return Boolean(this.video && !this.video.paused && !this.video.ended);
  }

  _syncLoopState() {
    const wantRaf = this._isPlaying() && !document.hidden;
    if (wantRaf && !this._rafId) {
      const tick = () => {
        if (!this._isPlaying() || document.hidden) {
          this._rafId = 0;
          return;
        }
        this._updateUiOnce(false);
        this._maybePreloadNextSegment();
        if (!this.isFullscreen()) {
          this._drawEqualizer(false);
        }
        if (this.activeTitleId === 'sf3' && this.sf3Xray && !('requestVideoFrameCallback' in HTMLVideoElement.prototype)) {
          this._renderXrayNow(false);
        }
        this._rafId = requestAnimationFrame(tick);
      };
      this._rafId = requestAnimationFrame(tick);
    } else if (!wantRaf && this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = 0;
    }
  }

  _scheduleXrayVfc() {
    if (this._vfcVideo && this._vfcHandle && typeof this._vfcVideo.cancelVideoFrameCallback === 'function') {
      try {
        this._vfcVideo.cancelVideoFrameCallback(this._vfcHandle);
      } catch (_) {}
      this._vfcHandle = 0;
    }
    if (!this.video || typeof this.video.requestVideoFrameCallback !== 'function') return;
    if (this.activeTitleId !== 'sf3' || !this.sf3Xray) return;

    const boundVideo = this.video;
    this._vfcVideo = boundVideo;
    const onFrame = (_now, metadata) => {
      if (boundVideo !== this.video || this.activeTitleId !== 'sf3' || !this.sf3Xray) {
        this._vfcHandle = 0;
        return;
      }
      this.xray.renderAtTime(metadata.mediaTime, boundVideo, false);
      if (!boundVideo.paused) {
        this._vfcHandle = boundVideo.requestVideoFrameCallback(onFrame);
      } else {
        this._vfcHandle = 0;
      }
    };
    this._vfcHandle = boundVideo.requestVideoFrameCallback(onFrame);
  }

  _renderXrayNow(force = false) {
    if (this.activeTitleId !== 'sf3' || !this.sf3Xray || !this.video) return;
    this.xray.renderAtTime(this.video.currentTime || 0, this.video, force);
  }

  _updateUiOnce(force = false) {
    const meta = TITLES[this.activeTitleId];
    if (!this.video || !meta) return;

    const cur = this._getGlobalTime();
    const dur = this._getTotalDuration();

    const timeText = `${fmtShortTime(cur)} / ${fmtShortTime(dur)}`;
    if (force || timeText !== this._lastTimeText) {
      this._lastTimeText = timeText;
      if (this.dom.timeReadout) this.dom.timeReadout.textContent = timeText;
    }

    if (!this.scrubbing && dur > 0) {
      const scrubVal = Math.max(0, Math.min(1000, Math.round((cur / dur) * 1000)));
      if (force || scrubVal !== this._lastScrubVal) {
        this._lastScrubVal = scrubVal;
        if (this.dom.videoScrubber) this.dom.videoScrubber.value = String(scrubVal);
      }
    }

    // Only update hidden Pro Tools frame counter & intent when drawer is open (or forced)
    const drawerOpen = this.dom.proToolsDrawer && !this.dom.proToolsDrawer.hasAttribute('hidden');
    if (drawerOpen || force) {
      const frameNum = Math.floor(cur * meta.fps);
      const frameText = `FRAME ${String(frameNum).padStart(5, '0')} @ ${meta.fps}Hz`;
      if (force || frameText !== this._lastFrameText) {
        this._lastFrameText = frameText;
        if (this.dom.frameCounter) this.dom.frameCounter.textContent = frameText;
      }
    }

    const chapters = this.getActiveChapters();
    let activeIdx = 0;
    for (let i = 0; i < chapters.length; i += 1) {
      if (cur >= chapters[i].time - 0.15) activeIdx = i;
    }
    if (force || activeIdx !== this._lastChapIdx) {
      if (this._lastChapIdx >= 0 && this._chapterBtns[this._lastChapIdx]) {
        this._chapterBtns[this._lastChapIdx].classList.remove('is-active');
      }
      if (this._chapterBtns[activeIdx]) {
        this._chapterBtns[activeIdx].classList.add('is-active');
      }
      this._lastChapIdx = activeIdx;

      const intentText = this.launched && chapters[activeIdx] ? chapters[activeIdx].intent : 'READY';
      if (force || intentText !== this._lastIntentText) {
        this._lastIntentText = intentText;
        if (this.dom.hudIntentPill) this.dom.hudIntentPill.textContent = intentText;
      }
    }
  }

  _drawEqualizer(isStatic = false) {
    const ctx = this.eqCtx;
    if (!ctx || !this.dom.eqCanvas) return;
    const w = this.dom.eqCanvas.width;
    const h = this.dom.eqCanvas.height;
    ctx.clearRect(0, 0, w, h);

    const st = this.audio.getState();
    const activeAudio = !isStatic && st.playing && !st.muted;
    const beatPulse = activeAudio ? Math.pow(1 - this.audio.getBeatPhase(), 3) : 0;

    if (this.dom.beatDot) {
      this.dom.beatDot.style.transform = activeAudio ? `scale(${(1 + beatPulse * 0.38).toFixed(3)})` : 'scale(1)';
    }

    if (activeAudio) {
      this.audio.getVisualizerBins(this.eqBins);
    }
    const barCount = this.eqSmooth.length;
    const gap = 3;
    const barW = (w - gap * (barCount - 1)) / barCount;
    const fillStyle = this._eqGradients[st.trackId] || this._eqGradients.default || '#38bdf8';
    ctx.fillStyle = fillStyle;

    const nowMs = activeAudio ? performance.now() : 0;
    for (let i = 0; i < barCount; i += 1) {
      let target = 0.08;
      if (activeAudio) {
        if (st.trackId === 'match-only') {
          const wave = Math.abs(Math.sin(nowMs * 0.004 + i * 0.55));
          target = 0.18 + wave * 0.42 + beatPulse * 0.22;
        } else {
          const binIdx = Math.min(this.eqBins.length - 1, Math.floor(i * 1.8));
          target = Math.max(0.08, this.eqBins[binIdx] / 255);
        }
      }
      this.eqSmooth[i] = isStatic ? 0.08 : this.eqSmooth[i] + (target - this.eqSmooth[i]) * 0.28;
      const barH = Math.max(4, this.eqSmooth[i] * (h - 4));
      ctx.fillRect(i * (barW + gap), h - barH, barW, barH);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__daycadeShowcase = new DayCadeShowcaseApp();
});
