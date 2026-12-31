(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});

  App.CAT_LABELS = {
    SPORT: 'Sport',
    MUZIEK: 'Muziek',
    CULTUUR: 'Film, TV & Games',
    NEDERLAND: 'Nederland & Taal',
    NATUUR: 'Weer & Natuur',
    WETENSCHAP: 'Wetenschap & Wereld',
    EMOJI: 'Emoji-raadsels',
    GESPREK: 'Gesprekstarters'
  };

  App.TYPE_LABELS = {
    quiz: 'Meerkeuze',
    number: 'Getal',
    fact: 'Wist je dat?',
    emoji: 'Emoji-raadsel',
    prompt: 'Gesprekstarter',
    easter: 'Persoonlijk'
  };

  App.THEMES = {
    hearth: {
      wallTop: '#24150e', wallMid: '#3a2216', wallBot: '#2d1a11',
      wainscot: '#492b1a', wainscotTrim: '#633c25',
      floorTop: '#4c2c1b', floorBot: '#28150c', plankLine: 'rgba(18,9,5,0.45)',
      rugOuter: '#7d2f24', rugInner: '#a84732', rugAccent: '#d9a459',
      curtain: '#692622', curtainShade: '#451714',
      brickA: '#6c3626', brickB: '#592b1e', brickC: '#7b402d', mantel: '#5b3622',
      beam: '#2c180f', garland: '#22412c', garlandHi: '#346342',
      tableTop: '#6b4026', tableSide: '#4a2a18',
      chairBody: '#2b5446', chairShade: '#1c382f', chairThrow: '#e3d0ad',
      bulbColors: ['#ffcf70', '#ff9f50', '#ffe8a8', '#e87848'],
      treeBase: '#1d4630', treeMid: '#265c3e', treeHi: '#35744e'
    },
    pine: {
      wallTop: '#0d1d17', wallMid: '#183328', wallBot: '#12261e',
      wainscot: '#223e31', wainscotTrim: '#355947',
      floorTop: '#453020', floorBot: '#21150d', plankLine: 'rgba(12,8,5,0.48)',
      rugOuter: '#6e2822', rugInner: '#8f3a2f', rugAccent: '#e2bd6e',
      curtain: '#1e4234', curtainShade: '#112920',
      brickA: '#5f3728', brickB: '#4d2b1f', brickC: '#6e412f', mantel: '#4f3524',
      beam: '#1c231e', garland: '#1c3f28', garlandHi: '#2f6342',
      tableTop: '#604029', tableSide: '#402918',
      chairBody: '#7a312c', chairShade: '#521e1b', chairThrow: '#ead8b8',
      bulbColors: ['#ffe29a', '#f2bd5c', '#fff0c4', '#d97a4a'],
      treeBase: '#153a28', treeMid: '#1e4f36', treeHi: '#2c6c4a'
    },
    midnight: {
      wallTop: '#0e1629', wallMid: '#192642', wallBot: '#131d33',
      wainscot: '#22304f', wainscotTrim: '#33466d',
      floorTop: '#412c20', floorBot: '#1d130e', plankLine: 'rgba(8,6,12,0.5)',
      rugOuter: '#59333a', rugInner: '#7d4449', rugAccent: '#e5b172',
      curtain: '#232e4f', curtainShade: '#151c33',
      brickA: '#5a3832', brickB: '#492d28', brickC: '#69433b', mantel: '#46332c',
      beam: '#181a24', garland: '#1d3c34', garlandHi: '#2e5d4f',
      tableTop: '#593b2a', tableSide: '#3a251a',
      chairBody: '#6e363c', chairShade: '#4a2226', chairThrow: '#e3cfa8',
      bulbColors: ['#ffd690', '#f0a66e', '#ffecc2', '#a9c7f5'],
      treeBase: '#1a3c35', treeMid: '#235247', treeHi: '#326d5f'
    }
  };

  App.STORE_KEY = 'oudjaarsborrel2026_v1';
  App.SEEN_KEY = 'oudjaarsborrel2026_seen_v1';

  App.DEFAULT_CFG = {
    theme: 'hearth',
    style: 'smooth',
    cardStyle: 'floating',
    skyMode: 'auto',          // 'auto' | 'dusk' | 'night' | 'dawn'
    viewMode: 'village',      // 'village' | 'canals' | 'forest'
    readability: 'normal',    // 'subtle' | 'normal' | 'clear'
    weatherMode: 'auto',      // 'auto' | 'gentle' | 'flurry' | 'clear'
    afterglow: 'auto',        // 'auto' | 'on' | 'off' (quiet glowing embers after 01:00)
    nightDim: false,
    eveningFireworks: true,
    clickEffects: true,
    toastCues: true,
    bingoHints: false,        // optional subtle playful borrel-bingo prompts
    photoInterval: 45,        // 20 | 45 | 120 seconds per illustrated painting
    countdown: 'sometimes',
    scenePace: 'normal',
    quizSec: 18,
    answerSec: 10,
    factSec: 16,
    breakSec: 15,
    breakEvery: 6,
    easterEggs: '',
    cats: {
      SPORT: true, MUZIEK: true, CULTUUR: true, NEDERLAND: true,
      NATUUR: true, WETENSCHAP: true, EMOJI: true, GESPREK: true
    }
  };

  App.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  App.lerp = (a, b, t) => a + (b - a) * App.clamp(t, 0, 1);

  App.shuffleArr = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  App.loadCfg = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(App.STORE_KEY) || 'null');
      if (!raw) return JSON.parse(JSON.stringify(App.DEFAULT_CFG));
      return {
        ...JSON.parse(JSON.stringify(App.DEFAULT_CFG)),
        ...raw,
        cats: { ...App.DEFAULT_CFG.cats, ...(raw.cats || {}) }
      };
    } catch (_) {
      return JSON.parse(JSON.stringify(App.DEFAULT_CFG));
    }
  };

  App.cfg = App.loadCfg();
  App.saveCfg = () => {
    try { localStorage.setItem(App.STORE_KEY, JSON.stringify(App.cfg)); } catch (_) {}
  };

  // Shared live room state mutated playfully by micro-scenes & time-of-evening
  App.room = {
    fireBoost: 0,
    candlePulse: 0,
    treeFlash: 0,
    oliebolCount: 7,
    giftCount: 1,       // 0..4 wrapped gifts beneath Christmas tree
    snowmanStage: 1,    // 1..5 grows outside over the afternoon
    wreathTilt: 0,      // gently crooked briefly until fixed by a micro-scene
    champagneFizz: 0,   // effervescent fizz in borrel table flutes
    photoFlash: 0,
    celebrateTimer: 0,
    musicPulse: 0,      // soft vinyl notes drifting when active
    fireworkTimer: 0,   // subtle distant fireworks timer
    eveningProgress: 0, // 0.0 (12:00) -> 1.0 (00:00+), evolves candles, logs, snow, crumbs, lights
    candleMelt: 0,      // 0..1 slowly melts mantel candles shorter with wax drips
    fireLogs: 5,        // 2..5 stacked logs in wicker basket
    snowDepth: 0,       // 0..1 gently thickens sill & roof snow
    carafeLevel: 1,     // 0.3..1.0 slowly lowered wine/gluhwein bottle fill
    weather: 'gentle',  // active weather state: 'gentle' | 'flurry' | 'clear' | 'aurora'
    frost: 0.22,        // 0..1 delicate window frost flowers growing in cold/flurry & melting near fireBoost
    cuckooTimer: 0,     // >0 plays silent top-of-the-hour cuckoo bird peek beside clock
    afterglowActive: false, // true after 01:00 (or forced) for quiet late-night embers
    hideSeek: null,     // { id, t } subtle kid-friendly hidden object
    photos: [],         // optional local Image[] loaded by user for wall picture frame
    photoIdx: 0,
    photoFade: 0,
    frameCur: { kind: 'art', idx: 0 },
    frameNext: null,
    frameFade: 0,
    testCountdown: 0    // >0 when user previews the 10-second midnight countdown
  };
})();
