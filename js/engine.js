(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});
  const {
    ALL_CARDS, CAT_LABELS, TYPE_LABELS,
    INDOOR_SCENES, RESIDENT_SCENES, UPPER_INDOOR_SCENES,
    OUTDOOR_SCENES, OUTDOOR_EVENTS, OUTDOOR_SKY_SCENES,
    cfg, saveCfg, room, clamp, shuffleArr,
    SEEN_KEY
  } = App;

  // ==================== VISUAL PREFS ====================
  function applyVisualPrefs() {
    document.documentElement.setAttribute('data-theme', cfg.theme);
    document.body.setAttribute('data-card-style', cfg.cardStyle || 'floating');
    document.body.setAttribute('data-readability', cfg.readability || 'normal');
    document.body.classList.toggle('pixel-mode', cfg.style === 'pixel');
    document.body.classList.toggle('night-dim-on', !!cfg.nightDim);
    resizeCanvas();
  }

  // ==================== WAKE LOCK ====================
  let wakeLock = null;
  const wakeStatusEl = document.getElementById('wakeStatus');

  function updateWakeText(msg) {
    if (wakeStatusEl) wakeStatusEl.textContent = msg;
  }

  async function requestWakeLock() {
    if (!('wakeLock' in navigator)) {
      updateWakeText('Slaapstand-API wordt niet ondersteund door deze browser. Zet energiestand op "nooit slapen".');
      return;
    }
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      updateWakeText('Slaapstand-blokkering actief (Screen Wake Lock). Laat het laptopdeksel wel open bij casten.');
      wakeLock.addEventListener('release', () => {
        if (!document.hidden) {
          updateWakeText('Slaapstand-blokkering gepauzeerd — klik ergens op het scherm om opnieuw te activeren.');
        }
      });
    } catch (_) {
      updateWakeText('Slaapstand-blokkering geblokkeerd door browser (komt soms voor bij file://). Op GitHub Pages (https://) werkt het meestal wel.');
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) requestWakeLock();
  });

  // ==================== DECK & QUIZ ENGINE ====================
  let deck = [];
  let deckIdx = 0;
  let phase = 'question'; // 'question' | 'reveal' | 'fact' | 'breather' | 'transition'
  let phaseElapsed = 0;
  let phaseDuration = 18;
  let cardsSinceBreak = 0;
  let breakCount = 0;
  let paused = false;

  // Seen-history ensures every restart gives a FRESH random mix prioritizing unseen cards!
  function loadSeenSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) { return new Set(); }
  }
  let seenKeys = loadSeenSet();

  function cardKey(c) {
    return `${c.cat}|${c.q || ''}|${c.text || ''}`;
  }
  function markCardSeen(c) {
    if (!c || c.type === 'easter') return;
    seenKeys.add(cardKey(c));
    if (seenKeys.size >= ALL_CARDS.length) seenKeys = new Set([cardKey(c)]);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify([...seenKeys])); } catch (_) {}
  }

  function interleaveBuckets(pool) {
    const buckets = {};
    for (const c of pool) {
      if (!buckets[c.cat]) buckets[c.cat] = [];
      buckets[c.cat].push(c);
    }
    const catKeys = shuffleArr(Object.keys(buckets));
    for (const k of catKeys) buckets[k] = shuffleArr(buckets[k]);
    const out = [];
    let added = true;
    while (added) {
      added = false;
      for (const k of shuffleArr(catKeys)) {
        if (buckets[k].length) {
          out.push(buckets[k].pop());
          added = true;
        }
      }
    }
    for (let i = 1; i < out.length - 1; i++) {
      if (out[i].cat === out[i - 1].cat) {
        const sw = out.findIndex((x, idx) => idx > i && x.cat !== out[i - 1].cat && x.cat !== out[i].cat);
        if (sw > i) [out[i], out[sw]] = [out[sw], out[i]];
      }
    }
    return out;
  }

  function getEasterEggCards() {
    const raw = (cfg.easterEggs || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    return shuffleArr(raw).map(msg => ({ type: 'easter', cat: 'GESPREK', q: 'Speciaal voor vanavond', text: msg }));
  }

  function getBingoCards() {
    if (!cfg.bingoHints) return [];
    const hints = [
      'Spot je de poes of hond in de kamer? Allemaal een klein slokje!',
      'Zie je buiten een slee, schaatser of de oliebollenkraam? Proost!',
      'Wie het eerst het verstopte voorwerpje spot, mag de volgende toast uitbrengen.',
      'Komt Opa Wim of één van de kinderen voorbijlopen? Gezellig zwaaien!',
      'Zodra de haard even extra oplaait: vertel een kort fijn moment uit 2026.',
      'Zie je het koekoeksvogeltje of vallende ster buiten? Doe een wens voor 2027!',
      'Tijd voor een rondje oliebollen of iets warms — wie neemt de eerste?'
    ];
    return shuffleArr(hints).map(msg => ({ type: 'easter', cat: 'GESPREK', q: 'Borrel-bingo', text: msg }));
  }

  function buildDeck(resetIdx = true) {
    const activeCats = Object.keys(cfg.cats).filter(k => cfg.cats[k]);
    const pool = ALL_CARDS.filter(c => activeCats.includes(c.cat));
    const usePool = pool.length ? pool : ALL_CARDS;

    const unseen = usePool.filter(c => !seenKeys.has(cardKey(c)));
    const already = usePool.filter(c => seenKeys.has(cardKey(c)));

    let result;
    if (unseen.length >= 6) {
      result = interleaveBuckets(unseen).concat(interleaveBuckets(already));
    } else {
      seenKeys.clear();
      try { localStorage.removeItem(SEEN_KEY); } catch (_) {}
      result = interleaveBuckets(usePool);
    }

    // Gently weave in any custom guest easter-egg notes every 4-5 cards!
    const eggs = getEasterEggCards();
    if (eggs.length) {
      const merged = [];
      let ei = 0;
      for (let i = 0; i < result.length; i++) {
        merged.push(result[i]);
        if ((i + 1) % 5 === 3 && ei < eggs.length) {
          merged.push(eggs[ei++]);
        }
      }
      result = merged;
    }

    // Gently weave in optional subtle borrel-bingo hints every ~7 cards
    const bingo = getBingoCards();
    if (bingo.length) {
      const merged = [];
      let bi = 0;
      for (let i = 0; i < result.length; i++) {
        merged.push(result[i]);
        if ((i + 1) % 7 === 0 && bi < bingo.length) {
          merged.push(bingo[bi++]);
        }
      }
      result = merged;
    }

    deck = result;
    if (resetIdx || deckIdx >= deck.length) deckIdx = 0;
    updateStats();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  const cardEl = document.getElementById('quizCard');
  const cardCatEl = document.getElementById('cardCat');
  const cardTypeEl = document.getElementById('cardType');
  const cardBodyEl = document.getElementById('cardBody');
  const cardInfoEl = document.getElementById('cardInfo');
  const breatherEl = document.getElementById('breatherMsg');
  const breatherTitleEl = document.getElementById('breatherTitle');
  const breatherSubEl = document.getElementById('breatherSub');

  function formatCountdown() {
    const now = new Date();
    const target = new Date(2027, 0, 1, 0, 0, 0);
    const diff = target - now;
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    if (diff <= 0) {
      return { title: 'Gelukkig 2027!', sub: `Proost op een mooi nieuwjaar · ${hh}:${mm}` };
    }
    const totalMin = Math.ceil(diff / 60000);
    const hrs = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    const greeting = now.getHours() < 12 ? 'Goedemorgen, bijna borreltijd'
                   : now.getHours() < 18 ? 'Fijne oudejaarsmiddag'
                   : 'Gezellige oudejaarsavond';
    const remStr = hrs > 0 ? `Nog ${hrs} uur en ${mins} min tot 2027` : `Nog ${mins} min tot 2027`;
    return { title: greeting, sub: `${remStr}  ·  ${hh}:${mm}` };
  }

  function renderCard(card) {
    cardCatEl.textContent = card.type === 'easter' ? (card.q === 'Borrel-bingo' ? 'Borrel-bingo' : (TYPE_LABELS.easter || 'Persoonlijk')) : (CAT_LABELS[card.cat] || card.cat);
    const hideType = card.type === 'prompt' || card.type === 'easter' || card.type === 'emoji';
    cardTypeEl.textContent = hideType ? '' : (TYPE_LABELS[card.type] || card.type);
    cardTypeEl.style.display = hideType ? 'none' : '';
    cardInfoEl.textContent = card.info || '';

    cardEl.classList.remove('revealed', 'show-info');
    if (card.type === 'quiz') {
      const letters = ['A', 'B', 'C', 'D'];
      const optsHtml = card.opts.map((o, i) => `
        <div class="opt" data-idx="${i}">
          <span class="opt-key">${letters[i]}</span>
          <span>${escapeHtml(o)}</span>
        </div>`).join('');
      cardBodyEl.innerHTML = `<div class="question">${escapeHtml(card.q)}</div><div class="opts">${optsHtml}</div>`;
    } else if (card.type === 'number') {
      cardBodyEl.innerHTML = `
        <div class="question">${escapeHtml(card.q)}</div>
        <div class="answer-box">
          <div class="ans-placeholder">Even schatten…</div>
          <div class="ans-value">${escapeHtml(card.ans)}</div>
        </div>`;
    } else if (card.type === 'emoji') {
      cardBodyEl.innerHTML = `
        <div class="question emoji-q">${escapeHtml(card.q)}</div>
        <div class="emoji-display">${escapeHtml(card.emojis)}</div>
        <div class="answer-box">
          <div class="ans-placeholder">Wat gebeurde hier in 2026?</div>
          <div class="ans-value">${escapeHtml(card.ans)}</div>
        </div>`;
    } else if (card.type === 'prompt') {
      cardBodyEl.innerHTML = `
        <div class="question fact-q">${escapeHtml(card.q)}</div>
        <div class="prompt-text">${escapeHtml(card.text)}</div>`;
    } else if (card.type === 'easter') {
      cardBodyEl.innerHTML = `
        <div class="question fact-q">${escapeHtml(card.q)}</div>
        <div class="easter-text">${escapeHtml(card.text)}</div>`;
    } else {
      cardBodyEl.innerHTML = `
        <div class="question fact-q">${escapeHtml(card.q)}</div>
        <div class="fact-text">${escapeHtml(card.text)}</div>`;
    }
  }

  function startCurrentCard() {
    if (!deck.length) buildDeck(true);
    const card = deck[deckIdx];
    breatherEl.classList.remove('visible');
    renderCard(card);
    phaseElapsed = 0;

    if (card.type === 'fact' || card.type === 'prompt' || card.type === 'easter') {
      phase = 'fact';
      phaseDuration = cfg.factSec;
      if (card.info) cardEl.classList.add('show-info');
    } else {
      phase = 'question';
      phaseDuration = cfg.quizSec;
    }
    markCardSeen(card);
    requestAnimationFrame(() => cardEl.classList.add('visible'));
  }

  function revealCurrentCard() {
    const card = deck[deckIdx];
    phase = 'reveal';
    phaseElapsed = 0;
    phaseDuration = cfg.answerSec;
    cardEl.classList.add('revealed', 'show-info');
    if (card.type === 'quiz') {
      cardBodyEl.querySelectorAll('.opt').forEach((el, idx) => {
        el.classList.add(idx === card.a ? 'correct' : 'wrong');
      });
    }
  }

  function startBreather() {
    if (cfg.breakSec <= 0) {
      nextCardDirect();
      return;
    }
    phase = 'breather';
    phaseElapsed = 0;
    phaseDuration = cfg.breakSec;
    cardsSinceBreak = 0;
    breakCount++;
    cardEl.classList.remove('visible');

    const showCd = cfg.countdown === 'always' || (cfg.countdown === 'sometimes' && breakCount % 2 === 1);
    if (showCd) {
      const info = formatCountdown();
      breatherTitleEl.textContent = info.title;
      breatherSubEl.textContent = info.sub;
      setTimeout(() => { if (phase === 'breather') breatherEl.classList.add('visible'); }, 450);
    } else {
      breatherEl.classList.remove('visible');
    }
  }

  function nextCardDirect() {
    deckIdx++;
    if (deckIdx >= deck.length) buildDeck(true);
    startCurrentCard();
  }

  function advancePhase(userSkip = false) {
    if (phase === 'question') {
      revealCurrentCard();
      return;
    }
    if (phase === 'breather') {
      breatherEl.classList.remove('visible');
      nextCardDirect();
      return;
    }
    cardsSinceBreak++;
    if (!userSkip && cfg.breakSec > 0 && cardsSinceBreak >= cfg.breakEvery) {
      startBreather();
    } else {
      cardEl.classList.remove('visible');
      phaseElapsed = 0;
      phase = 'transition';
      phaseDuration = 1.1;
    }
  }

  function prevCard() {
    breatherEl.classList.remove('visible');
    deckIdx = (deckIdx - 1 + deck.length) % deck.length;
    startCurrentCard();
  }

  function updateStats() {
    const el = document.getElementById('sdStats');
    if (!el) return;
    const nQ = deck.filter(c => c.type === 'quiz' || c.type === 'number' || c.type === 'emoji').length;
    const nF = deck.filter(c => c.type === 'fact' || c.type === 'prompt').length;
    const nB = cfg.breakSec > 0 ? Math.floor(deck.length / Math.max(1, cfg.breakEvery)) : 0;
    const totalSec = nQ * (cfg.quizSec + cfg.answerSec) + nF * cfg.factSec + nB * cfg.breakSec;
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.round((totalSec % 3600) / 60);
    const totalScenes = INDOOR_SCENES.length + RESIDENT_SCENES.length + UPPER_INDOOR_SCENES.length + OUTDOOR_SCENES.length + OUTDOOR_EVENTS.length + OUTDOOR_SKY_SCENES.length;
    el.innerHTML = `<strong>${deck.length} kaarten actief</strong> (${nQ} quiz/raadsel, ${nF} weetje/gesprek)<br>Looptijd zonder herhaling: <strong>${hrs}u ${String(mins).padStart(2, '0')}m</strong><br><strong>${totalScenes} unieke micro-scènes</strong> (${INDOOR_SCENES.length} binnen · ${RESIDENT_SCENES.length} lang binnen · ${UPPER_INDOOR_SCENES.length} hoog · ${OUTDOOR_EVENTS.length} lang buiten · ${OUTDOOR_SCENES.length + OUTDOOR_SKY_SCENES.length} buiten/lucht)`;
  }

  // ==================== CANVAS ENGINE ====================
  const canvas = document.getElementById('sceneCanvas');
  const ctx = canvas.getContext('2d');
  App.ctx = ctx;

  const state = {
    VW: 1280, VH: 720,
    cw: 1280, ch: 720, viewScale: 1, viewOx: 0, viewOy: 0,
    snowflakes: Array.from({ length: 112 }, (_, i) => ({
      x: 345 + Math.random() * 590,
      y: 140 + Math.random() * 340,
      r: 1.2 + Math.random() * 2.5,
      vx: -10 + Math.random() * 14,
      vy: 14 + Math.random() * 24,
      wob: Math.random() * Math.PI * 2,
      a: 0.4 + Math.random() * 0.55,
      idx: i
    })),
    stars: Array.from({ length: 34 }, () => ({
      x: 352 + Math.random() * 576,
      y: 148 + Math.random() * 175,
      r: 0.9 + Math.random() * 1.4,
      ph: Math.random() * Math.PI * 2
    })),
    embers: [],
    steam: [],
    chimneySmoke: [],
    fireworks: [],
    motes: Array.from({ length: 28 }, () => ({
      x: 40 + Math.random() * 1200,
      y: 80 + Math.random() * 540,
      r: 0.9 + Math.random() * 1.8,
      vx: -4 + Math.random() * 8,
      vy: -3 - Math.random() * 5,
      ph: Math.random() * Math.PI * 2,
      a: 0.14 + Math.random() * 0.22
    })),
    fxParticles: [],
    outdoorFxParticles: [],
    activeIndoor: null,
    activeResident: null,
    activeUpperIndoor: null,
    activeOutdoor: null,
    activeOutEvent: null,
    activeSky: null
  };

  function resizeCanvas() {
    const rectW = window.innerWidth;
    const rectH = window.innerHeight;
    if (cfg.style === 'pixel') {
      state.cw = 640; state.ch = 360;
      canvas.width = state.cw;
      canvas.height = state.ch;
      ctx.imageSmoothingEnabled = false;
      state.viewScale = 0.5;
      state.viewOx = 0; state.viewOy = 0;
    } else {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      state.cw = Math.round(rectW * dpr);
      state.ch = Math.round(rectH * dpr);
      canvas.width = state.cw;
      canvas.height = state.ch;
      ctx.imageSmoothingEnabled = true;
      state.viewScale = Math.max(state.cw / state.VW, state.ch / state.VH);
      state.viewOx = (state.cw - state.VW * state.viewScale) / 2;
      state.viewOy = state.ch - state.VH * state.viewScale;
    }
  }
  window.addEventListener('resize', resizeCanvas);

  App.spawnFx = (x, y, vx, vy, life, color, size, kind = 'dot', text = '') => {
    state.fxParticles.push({ x, y, vx, vy, life, maxLife: life, color, size, kind, text });
  };
  App.spawnOutdoorFx = (x, y, vx, vy, life, color, size, kind = 'dot', text = '') => {
    state.outdoorFxParticles.push({ x, y, vx, vy, life, maxLife: life, color, size, kind, text });
  };

  // Silent pastel distant firework burst behind the snowy hills!
  const FW_PALETTES = [
    ['#ffe496', 'rgba(255, 222, 130, A)'],
    ['#f5b895', 'rgba(245, 175, 128, A)'],
    ['#e8d0f2', 'rgba(224, 188, 240, A)'],
    ['#b8e4f5', 'rgba(170, 220, 245, A)'],
    ['#ffd09c', 'rgba(255, 200, 130, A)']
  ];
  App.spawnFirework = (customX, customY) => {
    const [color, glowColor] = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
    state.fireworks.push({
      x: customX !== undefined ? customX : 395 + Math.random() * 490,
      y: customY !== undefined ? customY : 190 + Math.random() * 145,
      t: 0,
      dur: 2.3 + Math.random() * 1.1,
      maxR: 32 + Math.random() * 28,
      rays: 14 + Math.floor(Math.random() * 10),
      dot: 1.5 + Math.random() * 1.1,
      seed: Math.random() * Math.PI * 2,
      color, glowColor
    });
  };

  // Shuffle-bag schedulers so scenes NEVER repeat until every scene has played!
  let indoorBag = [], outdoorBag = [], residentBag = [];
  let upperIndoorBag = [], outEventBag = [], skyBag = [];
  let nextIndoorIn = 9, nextOutdoorIn = 12, nextResidentIn = 6, nextFireworkIn = 22;
  let nextUpperIn = 24, nextOutEventIn = 18, nextSkyIn = 15;

  function drawFromBag(bag, src) {
    if (!bag.length) {
      for (const s of shuffleArr(src)) bag.push(s);
    }
    return bag.pop();
  }
  function getPaceRange() {
    if (cfg.scenePace === 'calm') return [35, 60];
    if (cfg.scenePace === 'lively') return [11, 22];
    return [20, 38];
  }
  let castBag = [];
  function pickOutfit() {
    const list = App.OUTFITS || [];
    if (!list.length) return undefined;
    if (!castBag.length) castBag = shuffleArr(list);
    return castBag.pop();
  }
  function triggerIndoorScene(specific) {
    const sc = specific || drawFromBag(indoorBag, INDOOR_SCENES);
    state.activeIndoor = Object.create(sc);
    state.activeIndoor.t = 0;
    if (sc.outfit) state.activeIndoor.outfit = pickOutfit();
    if (state.activeIndoor.onEnter) state.activeIndoor.onEnter();
  }
  function triggerResidentScene(specific) {
    let sc = specific;
    if (!sc) {
      // Later in the evening, gently favor calm sleeping pets & hearth scenes!
      const sleepy = RESIDENT_SCENES.filter(s => /kat|hond|dutje|breier|lezer/.test(s.name));
      if (room.eveningProgress > 0.65 && sleepy.length && Math.random() < 0.52) {
        sc = sleepy[Math.floor(Math.random() * sleepy.length)];
      } else {
        sc = drawFromBag(residentBag, RESIDENT_SCENES);
      }
    }
    state.activeResident = Object.create(sc);
    state.activeResident.t = 0;
    if (sc.outfit) state.activeResident.outfit = pickOutfit();
    if (state.activeResident.onEnter) state.activeResident.onEnter();
  }
  function triggerUpperIndoor(specific) {
    const sc = specific || drawFromBag(upperIndoorBag, UPPER_INDOOR_SCENES);
    state.activeUpperIndoor = Object.create(sc);
    state.activeUpperIndoor.t = 0;
    if (state.activeUpperIndoor.onEnter) state.activeUpperIndoor.onEnter();
  }
  function triggerOutdoorScene(specific) {
    const sc = specific || drawFromBag(outdoorBag, OUTDOOR_SCENES);
    state.activeOutdoor = Object.create(sc);
    state.activeOutdoor.t = 0;
    if (state.activeOutdoor.onEnter) state.activeOutdoor.onEnter();
  }
  function triggerOutEvent(specific) {
    const sc = specific || drawFromBag(outEventBag, OUTDOOR_EVENTS);
    state.activeOutEvent = Object.create(sc);
    state.activeOutEvent.t = 0;
    if (state.activeOutEvent.onEnter) state.activeOutEvent.onEnter();
  }
  function triggerSkyScene(specific) {
    const sc = specific || drawFromBag(skyBag, OUTDOOR_SKY_SCENES);
    state.activeSky = Object.create(sc);
    state.activeSky.t = 0;
    if (state.activeSky.onEnter) state.activeSky.onEnter();
  }

  function stepParticles(list, dt, gravity) {
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind !== 'text') p.vy += gravity * dt;
      p.life -= dt;
      if (p.life <= 0) list.splice(i, 1);
    }
  }

  // Dynamic weather, hide-seek, photo gallery & toast/countdown timers
  let weatherTimer = 240;
  let hideSeekTimer = 18;
  let hideSeekBag = [];
  let photoTimer = 0;
  let artBag = [];
  let photoBag = [];
  let artUntilPhoto = 3; // Show 3–5 illustrated paintings between each rare personal photo!
  let frameHoldSec = Number(cfg.photoInterval) || 45;
  let lastCuckooHour = -1;
  let oliebolTick = 0;
  let toastShownKeys = {};
  let lastCountdownSec = null;
  const toastOverlayEl = document.getElementById('toastOverlay');
  const toastBigEl = document.getElementById('toastBig');
  const toastSubEl = document.getElementById('toastSub');
  let toastHideAt = 0;

  function showToast(big, sub, durationSec) {
    if (!toastOverlayEl) return;
    toastBigEl.textContent = big;
    toastSubEl.textContent = sub || '';
    toastOverlayEl.classList.add('visible');
    document.body.classList.add('countdown-active');
    toastHideAt = totalTime + durationSec;
  }

  function pickWeatherAuto() {
    const pool = ['gentle', 'gentle', 'flurry', 'clear', 'aurora'];
    const next = pool[Math.floor(Math.random() * pool.length)];
    return next;
  }

  function rotateHideSeek() {
    const items = App.HIDE_SEEK_ITEMS || [];
    if (!items.length) return;
    if (!hideSeekBag.length) hideSeekBag = shuffleArr(items);
    room.hideSeek = { id: hideSeekBag.pop(), t: 0 };
  }

  function stepAmbient(dt) {
    // 1. Dynamic winter weather state
    if (cfg.weatherMode && cfg.weatherMode !== 'auto') {
      room.weather = cfg.weatherMode;
    } else {
      weatherTimer -= dt;
      if (weatherTimer <= 0) {
        room.weather = pickWeatherAuto();
        weatherTimer = 160 + Math.random() * 140;
      }
    }
    const snowMul = room.weather === 'flurry' ? 1.85 : (room.weather === 'clear' ? 0.35 : 1.0);
    const activeFlakes = room.weather === 'flurry' ? 112 : (room.weather === 'clear' ? 20 : 66);
    const windBias = room.weather === 'flurry' ? -24 : 0;

    for (const f of state.snowflakes) {
      f.wob += dt * (room.weather === 'flurry' ? 2.2 : 1.4);
      f.x += (f.vx + windBias + Math.sin(f.wob) * 8) * dt * (room.weather === 'flurry' ? 1.2 : 1.0);
      f.y += f.vy * dt * snowMul;
      if (f.y > 478) { f.y = 142; f.x = 345 + Math.random() * 590; }
      if (f.x < 345) f.x = 935;
      if (f.x > 935) f.x = 345;
      const show = f.idx < activeFlakes;
      const targetA = show ? (room.weather === 'flurry' ? 0.65 : 0.45) + (f.idx % 5) * 0.08 : 0;
      f.a += (targetA - f.a) * Math.min(1, dt * 1.2);
    }

    if (Math.random() < dt * (3.2 + room.fireBoost * 2.0)) {
      state.embers.push({
        x: 106 + Math.random() * 50, y: 582,
        vx: -16 + Math.random() * 32, vy: -24 - Math.random() * 34,
        r: 1.5 + Math.random() * 1.7, life: 1.2 + Math.random() * 1.2, maxLife: 2.4
      });
    }
    for (let i = state.embers.length - 1; i >= 0; i--) {
      const e = state.embers[i];
      e.x += e.vx * dt; e.y += e.vy * dt; e.life -= dt;
      if (e.life <= 0) state.embers.splice(i, 1);
    }

    if (Math.random() < dt * 2.2) {
      const sx = Math.random() < 0.6 ? 846 : 874;
      state.steam.push({
        x: sx + (Math.random() - 0.5) * 6, y: 562,
        vx: -3 + Math.random() * 6, vy: -14 - Math.random() * 10,
        r: 3 + Math.random() * 2.5, life: 1.8, maxLife: 1.8
      });
    }
    for (let i = state.steam.length - 1; i >= 0; i--) {
      const s = state.steam[i];
      s.x += s.vx * dt; s.y += s.vy * dt; s.r += dt * 3; s.life -= dt;
      if (s.life <= 0) state.steam.splice(i, 1);
    }

    // Gentle curling chimney smoke from distant cottages
    if (Math.random() < dt * 1.4) {
      const leftHouse = Math.random() < 0.55;
      state.chimneySmoke.push({
        x: leftHouse ? 482 : 677,
        y: leftHouse ? 369 : 374,
        vx: 7 + Math.random() * 6,
        vy: -9 - Math.random() * 5,
        r: 3.2 + Math.random() * 2,
        life: 4.5 + Math.random() * 1.5,
        maxLife: 6.0
      });
    }
    for (let i = state.chimneySmoke.length - 1; i >= 0; i--) {
      const sm = state.chimneySmoke[i];
      sm.x += (sm.vx + Math.sin(sm.life * 1.8) * 3) * dt;
      sm.y += sm.vy * dt;
      sm.r += dt * 2.1;
      sm.life -= dt;
      if (sm.life <= 0) state.chimneySmoke.splice(i, 1);
    }

    // Ultra-gentle indoor warm dust motes
    for (const m of state.motes) {
      m.ph += dt * 0.85;
      m.x += (m.vx + Math.sin(m.ph) * 4) * dt;
      m.y += m.vy * dt;
      if (m.y < 60) { m.y = 630; m.x = 40 + Math.random() * 1200; }
      if (m.x < 20) m.x = 1260;
      if (m.x > 1260) m.x = 20;
    }

    // Subtle rising musical notes from the spinning vinyl turntable
    if (Math.random() < dt * (room.musicPulse > 0 ? 0.85 : 0.14)) {
      App.spawnFx(440 + Math.random() * 18, 514, -4 + Math.random() * 8, -16 - Math.random() * 6, 2.2, 'rgba(255, 224, 152, 0.72)', 11, 'text', Math.random() < 0.5 ? '♪' : '♫');
    }
    // Delicate champagne flute fizz bubbles (grows livelier close to midnight!)
    const fizzChance = room.champagneFizz > 0 ? 4.5 : (room.eveningProgress > 0.75 ? 1.4 : 0.25);
    if (Math.random() < dt * fizzChance) {
      App.spawnFx(976 + (Math.random() < 0.5 ? 0 : 10) + (Math.random() - 0.5) * 4, 560, (Math.random() - 0.5) * 4, -18 - Math.random() * 10, 0.85, '#fff3bf', 1.6);
    }

    // Step silent distant fireworks
    for (let i = state.fireworks.length - 1; i >= 0; i--) {
      const fw = state.fireworks[i];
      fw.t += dt;
      if (fw.t >= fw.dur) state.fireworks.splice(i, 1);
    }

    stepParticles(state.fxParticles, dt, 42);
    stepParticles(state.outdoorFxParticles, dt, 38);

    room.fireBoost = Math.max(0, room.fireBoost - dt * 0.65);
    room.candlePulse = Math.max(0, room.candlePulse - dt * 0.8);
    room.treeFlash = Math.max(0, room.treeFlash - dt * 0.9);
    room.photoFlash = Math.max(0, room.photoFlash - dt * 1.4);
    room.musicPulse = Math.max(0, room.musicPulse - dt);
    room.champagneFizz = Math.max(0, room.champagneFizz - dt);

    // 2. Evening narrative progression (evolves candles, firewood, snow, frost, carafe, gifts & warmth!)
    const now = new Date();
    const hr = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    const is2027 = now.getFullYear() >= 2027;
    const evProg = is2027 ? 1.0 : clamp((hr - 12) / 12, 0, 1);
    room.eveningProgress = evProg;
    room.afterglowActive = cfg.afterglow === 'on' || (cfg.afterglow === 'auto' && now.getHours() >= 1 && now.getHours() < 7);
    room.candleMelt = clamp(evProg * 0.92, 0, 1);
    room.fireLogs = Math.round(5 - evProg * 2.8);
    room.carafeLevel = clamp(1.0 - evProg * 0.58, 0.32, 1);
    const snowTarget = clamp(evProg * 0.72 + (room.weather === 'flurry' ? 0.28 : 0), 0, 1);
    room.snowDepth += (snowTarget - room.snowDepth) * Math.min(1, dt * 0.08);
    // Corner frost flowers grow gently in cold/flurry & melt subtly when the fire surges
    const frostTarget = clamp(0.16 + evProg * 0.42 + (room.weather === 'flurry' ? 0.3 : (room.weather === 'clear' ? 0.14 : 0)) - (room.fireBoost > 0.25 ? 0.24 : 0), 0.06, 0.92);
    room.frost = (room.frost !== undefined ? room.frost : 0.22) + (frostTarget - (room.frost !== undefined ? room.frost : 0.22)) * Math.min(1, dt * 0.16);

    // Silent top-of-the-hour cuckoo clock chime cue (:00:00)
    if (now.getMinutes() === 0 && now.getSeconds() < 4 && now.getHours() !== lastCuckooHour) {
      lastCuckooHour = now.getHours();
      room.cuckooTimer = 6.0;
      room.treeFlash = Math.max(room.treeFlash, 2.0);
      room.fireBoost = Math.max(room.fireBoost, 2.2);
    }
    if (room.cuckooTimer > 0) {
      room.cuckooTimer = Math.max(0, room.cuckooTimer - dt);
      if (Math.random() < dt * 4.5) {
        App.spawnFx(184 + (Math.random() - 0.5) * 20, 206 + (Math.random() - 0.5) * 14, -8 + Math.random() * 16, -18 - Math.random() * 12, 1.35, Math.random() < 0.5 ? '#ffe8a3' : '#ffd26b', 2.4);
      }
    }

    // Gifts subtly accumulate under the tree across the evening (1 -> 4!)
    const targetGifts = Math.min(4, 1 + Math.floor(evProg * 3.6));
    if (room.giftCount < targetGifts) room.giftCount = targetGifts;

    // Gentle slow natural oliebollen nibbling (refill scene restores them too!)
    oliebolTick += dt;
    if (oliebolTick > 420) {
      oliebolTick = 0;
      if (room.oliebolCount > 4) room.oliebolCount--;
    }

    // 3. Kids' subtle hide-and-seek object rotation (every ~6 min!)
    if (room.hideSeek) room.hideSeek.t += dt;
    hideSeekTimer -= dt;
    if (hideSeekTimer <= 0) {
      rotateHideSeek();
      hideSeekTimer = 320 + Math.random() * 140;
    }

    // 4. Rotating wall-frame gallery: mostly the 6 illustrated paintings, with an occasional personal photo!
    photoTimer += dt;
    if (!room.frameNext && photoTimer >= frameHoldSec) {
      const hasPhotos = room.photos && room.photos.length > 0;
      const curKind = (room.frameCur && room.frameCur.kind) || 'art';
      let nextSlot;
      if (hasPhotos && curKind === 'art' && artUntilPhoto <= 0) {
        // Rarely show one of the user's own photos!
        if (!photoBag.length) photoBag = shuffleArr(room.photos.map((_, idx) => idx));
        nextSlot = { kind: 'photo', idx: photoBag.pop() };
        artUntilPhoto = 3 + Math.floor(Math.random() * 3); // 3 to 5 paintings before next personal photo
      } else {
        const count = App.ART_PAINTINGS_COUNT || 6;
        if (!artBag.length) artBag = shuffleArr(Array.from({ length: count }, (_, idx) => idx));
        let idx = artBag.pop();
        if (curKind === 'art' && idx === room.frameCur.idx && artBag.length) {
          const alt = artBag.pop();
          artBag.unshift(idx);
          idx = alt;
        }
        nextSlot = { kind: 'art', idx };
        if (hasPhotos && curKind === 'art') artUntilPhoto--;
      }
      room.frameNext = nextSlot;
      room.frameFade = 0;
    }
    if (room.frameNext) {
      room.frameFade = Math.min(1, room.frameFade + dt * 0.42);
      if (room.frameFade >= 1) {
        room.frameCur = room.frameNext;
        room.frameNext = null;
        room.frameFade = 0;
        photoTimer = 0;
        const base = Number(cfg.photoInterval) || 45;
        frameHoldSec = room.frameCur.kind === 'photo' ? Math.max(20, Math.min(60, base)) : (base + Math.random() * 12);
      }
    }

    // 5. Celebratory toast moments & graceful 10-second midnight countdown!
    if (room.testCountdown > 0) {
      room.testCountdown = Math.max(0, room.testCountdown - dt);
      const sec = Math.ceil(room.testCountdown);
      if (sec > 0) {
        if (sec !== lastCountdownSec) {
          lastCountdownSec = sec;
          showToast(String(sec), 'Bijna 2027…', 1.4);
          App.spawnFirework();
          room.champagneFizz = 2;
        }
      } else {
        lastCountdownSec = null;
        showToast('Gelukkig 2027!', 'Proost op een prachtig nieuw jaar ✨', 6.5);
        for (let i = 0; i < 4; i++) setTimeout(() => App.spawnFirework(), i * 380);
        room.champagneFizz = 10;
      }
    } else if (cfg.toastCues) {
      const target = new Date(2027, 0, 1, 0, 0, 0);
      const diffMs = target - now;
      if (diffMs > 0 && diffMs <= 10500) {
        const sec = Math.ceil(diffMs / 1000);
        if (sec !== lastCountdownSec && sec <= 10) {
          lastCountdownSec = sec;
          showToast(String(sec), 'Aftellen naar 2027…', 1.4);
          App.spawnFirework();
          room.champagneFizz = 3;
        }
      } else if (is2027 && diffMs > -90000 && !toastShownKeys['ny2027']) {
        toastShownKeys['ny2027'] = true;
        showToast('Gelukkig 2027!', 'Proost allemaal op een mooi nieuw jaar ✨', 14);
        room.champagneFizz = 20;
        for (let i = 0; i < 5; i++) setTimeout(() => App.spawnFirework(), i * 420);
      } else if (now.getHours() === 23 && now.getMinutes() === 0 && !toastShownKeys['2300']) {
        toastShownKeys['2300'] = true;
        showToast('Nog één uurtje!', 'Tijd om een glaasje bij te vullen ✨', 8);
      } else if (now.getHours() === 23 && now.getMinutes() === 55 && !toastShownKeys['2355']) {
        toastShownKeys['2355'] = true;
        showToast('Nog 5 minuten!', 'Champagne & sterretjes klaar?', 8);
      }
    }
    if (toastHideAt > 0 && totalTime >= toastHideAt) {
      toastHideAt = 0;
      if (toastOverlayEl) toastOverlayEl.classList.remove('visible');
      document.body.classList.remove('countdown-active');
    }

    // Evening progression toward midnight: subtle distant fireworks ramp up after 20:00!
    if (cfg.eveningFireworks) {
      if (is2027) {
        room.celebrateTimer = 1;
        nextFireworkIn -= dt;
        if (nextFireworkIn <= 0) {
          App.spawnFirework();
          nextFireworkIn = 1.6 + Math.random() * 2.2;
        }
        if (Math.random() < dt * 3.2) {
          App.spawnOutdoorFx(390 + Math.random() * 500, 180 + Math.random() * 140, -25 + Math.random() * 50, -25 + Math.random() * 45, 0.9, Math.random() < 0.5 ? '#ffe48a' : '#ffba66', 2.0);
        }
      } else if (hr >= 20) {
        nextFireworkIn -= dt;
        if (nextFireworkIn <= 0) {
          App.spawnFirework();
          const closeness = clamp((hr - 20) / 4, 0, 1);
          nextFireworkIn = (38 - closeness * 28) + Math.random() * (22 - closeness * 14);
        }
      }
    }

    const [pMin, pMax] = getPaceRange();
    const calmMul = room.afterglowActive ? 1.55 : 1.0;
    if (state.activeIndoor) {
      // Relaxed strolling pace (~2.2x calmer than raw keyframes so nobody rushes!)
      state.activeIndoor.t += dt * 0.46;
      if (state.activeIndoor.t >= state.activeIndoor.dur) {
        state.activeIndoor = null;
        nextIndoorIn = (pMin + Math.random() * (pMax - pMin)) * calmMul;
      }
    } else {
      nextIndoorIn -= dt;
      if (nextIndoorIn <= 0) triggerIndoorScene();
    }

    if (state.activeResident) {
      state.activeResident.t += dt;
      if (state.activeResident.t >= state.activeResident.dur) {
        state.activeResident = null;
        nextResidentIn = 22 + Math.random() * 30;
      }
    } else {
      nextResidentIn -= dt;
      if (nextResidentIn <= 0) triggerResidentScene();
    }

    if (state.activeOutdoor) {
      // Unhurried winter stroll pace outdoors (~1.6x calmer)
      state.activeOutdoor.t += dt * 0.62;
      if (state.activeOutdoor.t >= state.activeOutdoor.dur) {
        state.activeOutdoor = null;
        nextOutdoorIn = (pMin + 4) + Math.random() * (pMax - pMin + 8);
      }
    } else {
      nextOutdoorIn -= dt;
      if (nextOutdoorIn <= 0) triggerOutdoorScene();
    }

    if (state.activeUpperIndoor) {
      state.activeUpperIndoor.t += dt;
      if (state.activeUpperIndoor.t >= state.activeUpperIndoor.dur) {
        state.activeUpperIndoor = null;
        nextUpperIn = 38 + Math.random() * 44;
      }
    } else {
      nextUpperIn -= dt;
      if (nextUpperIn <= 0) triggerUpperIndoor();
    }

    if (state.activeOutEvent) {
      state.activeOutEvent.t += dt;
      if (state.activeOutEvent.t >= state.activeOutEvent.dur) {
        state.activeOutEvent = null;
        nextOutEventIn = 35 + Math.random() * 45;
      }
    } else {
      nextOutEventIn -= dt;
      if (nextOutEventIn <= 0) triggerOutEvent();
    }

    if (state.activeSky) {
      state.activeSky.t += dt;
      if (state.activeSky.t >= state.activeSky.dur) {
        state.activeSky = null;
        nextSkyIn = 34 + Math.random() * 42;
      }
    } else {
      nextSkyIn -= dt;
      if (nextSkyIn <= 0) triggerSkyScene();
    }
  }

  let lastTs = performance.now();
  let totalTime = 0;

  function frame(ts) {
    const dt = Math.min((ts - lastTs) / 1000, 0.1);
    lastTs = ts;
    totalTime += dt;

    stepAmbient(dt);
    App.renderRoom(state, totalTime);

    if (!paused) {
      phaseElapsed += dt;
      if (phaseElapsed >= phaseDuration) {
        if (phase === 'transition') nextCardDirect();
        else advancePhase(false);
      }
    }
    requestAnimationFrame(frame);
  }

  // ==================== UI CONTROLS ====================
  let uiHideTimer = null;
  function pokeUi() {
    document.body.classList.add('ui-active');
    clearTimeout(uiHideTimer);
    uiHideTimer = setTimeout(() => {
      if (!document.body.classList.contains('panel-open')) {
        document.body.classList.remove('ui-active');
      }
    }, 3200);
  }
  window.addEventListener('mousemove', pokeUi);
  window.addEventListener('touchstart', pokeUi, { passive: true });
  window.addEventListener('click', () => {
    pokeUi();
    if (!wakeLock) requestWakeLock();
  });

  function togglePause() {
    paused = !paused;
    document.getElementById('pausePill').classList.toggle('visible', paused);
    document.getElementById('btnPause').textContent = paused ? '▶' : '❚❚';
  }
  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }
  function toggleSettings(force) {
    const open = force !== undefined ? force : !document.body.classList.contains('panel-open');
    document.body.classList.toggle('panel-open', open);
    if (open) pokeUi();
  }

  document.getElementById('btnPrev').addEventListener('click', prevCard);
  document.getElementById('btnPause').addEventListener('click', togglePause);
  document.getElementById('btnNext').addEventListener('click', () => {
    if (phase === 'question') revealCurrentCard();
    else { breatherEl.classList.remove('visible'); cardEl.classList.remove('visible'); nextCardDirect(); }
  });
  document.getElementById('btnBreather').addEventListener('click', startBreather);
  document.getElementById('btnFull').addEventListener('click', toggleFullscreen);
  document.getElementById('btnSettings').addEventListener('click', () => toggleSettings());
  document.getElementById('btnCloseSettings').addEventListener('click', () => toggleSettings(false));

  document.getElementById('actReshuffle').addEventListener('click', () => { buildDeck(true); startCurrentCard(); });
  document.getElementById('actTriggerScene').addEventListener('click', () => triggerIndoorScene());
  document.getElementById('actTriggerOut').addEventListener('click', () => triggerOutdoorScene());
  document.getElementById('actTriggerRes').addEventListener('click', () => triggerResidentScene());
  document.getElementById('actTriggerOutEv').addEventListener('click', () => triggerOutEvent());
  document.getElementById('actTestCountdown').addEventListener('click', () => {
    room.testCountdown = 10.2;
    lastCountdownSec = null;
    toggleSettings(false);
  });
  const cuckooBtn = document.getElementById('actTestCuckoo');
  if (cuckooBtn) {
    cuckooBtn.addEventListener('click', () => {
      room.cuckooTimer = 6.0;
      room.treeFlash = Math.max(room.treeFlash, 2.0);
      room.fireBoost = Math.max(room.fireBoost, 2.2);
      toggleSettings(false);
    });
  }
  document.getElementById('actFirework').addEventListener('click', () => {
    App.spawnFirework();
    setTimeout(() => App.spawnFirework(), 550);
    setTimeout(() => App.spawnFirework(), 1150);
  });
  document.getElementById('actFullscreen').addEventListener('click', toggleFullscreen);

  // Kid-friendly gentle tap/click sparkle bursts anywhere on the canvas!
  window.addEventListener('click', (e) => {
    if (!cfg.clickEffects) return;
    if (e.target.closest('.settings-drawer') || e.target.closest('.fab-controls')) return;
    const rect = canvas.getBoundingClientRect();
    const dprX = state.cw / Math.max(1, rect.width);
    const dprY = state.ch / Math.max(1, rect.height);
    const vx = ((e.clientX - rect.left) * dprX - state.viewOx) / state.viewScale;
    const vy = ((e.clientY - rect.top) * dprY - state.viewOy) / state.viewScale;
    const glyphs = ['✦', '❄', '♥', '✨', '★'];
    const cols = ['#ffe594', '#e8f4ff', '#f7bdd6', '#fff5cc', '#a8e4d0'];
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const spd = 22 + Math.random() * 38;
      if (i % 3 === 0) {
        App.spawnFx(vx, vy, Math.cos(ang) * spd, Math.sin(ang) * spd - 16, 1.15, cols[i % cols.length], 11 + Math.random() * 5, 'text', glyphs[Math.floor(Math.random() * glyphs.length)]);
      } else {
        App.spawnFx(vx, vy, Math.cos(ang) * spd, Math.sin(ang) * spd - 18, 0.95 + Math.random() * 0.4, cols[i % cols.length], 2.4 + Math.random() * 2.2);
      }
    }
    if (vy < 460 && vx > 350 && vx < 930) {
      App.spawnFirework(vx, Math.max(180, vy));
    }
  });

  // Scene preview dropdown (all indoor, long-stay resident, and outdoor scenes!)
  const testSelect = document.getElementById('optTestScene');
  const gRes = document.createElement('optgroup');
  gRes.label = `Bewoners / lang (${RESIDENT_SCENES.length})`;
  RESIDENT_SCENES.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'res:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gRes.appendChild(opt);
  });
  const gIn = document.createElement('optgroup');
  gIn.label = `Binnen (${INDOOR_SCENES.length})`;
  INDOOR_SCENES.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'in:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gIn.appendChild(opt);
  });
  const gUp = document.createElement('optgroup');
  gUp.label = `Hoog in kamer (${UPPER_INDOOR_SCENES.length})`;
  UPPER_INDOOR_SCENES.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'up:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gUp.appendChild(opt);
  });
  const gOutEv = document.createElement('optgroup');
  gOutEv.label = `Buiten events / lang (${OUTDOOR_EVENTS.length})`;
  OUTDOOR_EVENTS.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'oev:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gOutEv.appendChild(opt);
  });
  const gSky = document.createElement('optgroup');
  gSky.label = `Hoge lucht (${OUTDOOR_SKY_SCENES.length})`;
  OUTDOOR_SKY_SCENES.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'sky:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gSky.appendChild(opt);
  });
  const gOut = document.createElement('optgroup');
  gOut.label = `Buiten (${OUTDOOR_SCENES.length})`;
  OUTDOOR_SCENES.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'out:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gOut.appendChild(opt);
  });
  testSelect.appendChild(gRes);
  testSelect.appendChild(gIn);
  testSelect.appendChild(gUp);
  testSelect.appendChild(gOutEv);
  testSelect.appendChild(gSky);
  testSelect.appendChild(gOut);

  document.getElementById('actPlayTestScene').addEventListener('click', () => {
    const val = testSelect.value;
    if (val.startsWith('res:')) {
      const sc = RESIDENT_SCENES.find(s => s.name === val.slice(4));
      if (sc) triggerResidentScene(sc);
    } else if (val.startsWith('in:')) {
      const sc = INDOOR_SCENES.find(s => s.name === val.slice(3));
      if (sc) triggerIndoorScene(sc);
    } else if (val.startsWith('up:')) {
      const sc = UPPER_INDOOR_SCENES.find(s => s.name === val.slice(3));
      if (sc) triggerUpperIndoor(sc);
    } else if (val.startsWith('oev:')) {
      const sc = OUTDOOR_EVENTS.find(s => s.name === val.slice(4));
      if (sc) triggerOutEvent(sc);
    } else if (val.startsWith('sky:')) {
      const sc = OUTDOOR_SKY_SCENES.find(s => s.name === val.slice(4));
      if (sc) triggerSkyScene(sc);
    } else if (val.startsWith('out:')) {
      const sc = OUTDOOR_SCENES.find(s => s.name === val.slice(4));
      if (sc) triggerOutdoorScene(sc);
    }
  });

  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'Space') { e.preventDefault(); togglePause(); }
    else if (e.key === 'ArrowRight') {
      if (phase === 'question') revealCurrentCard();
      else nextCardDirect();
    } else if (e.key === 'ArrowLeft') prevCard();
    else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
    else if (e.key === 's' || e.key === 'S' || e.key === 'i' || e.key === 'I') toggleSettings();
    else if (e.key === 'a' || e.key === 'A') startBreather();
    else if (e.key === 'm' || e.key === 'M') triggerIndoorScene();
    else if (e.key === 'b' || e.key === 'B') triggerOutdoorScene();
    else if (e.key === 'l' || e.key === 'L') {
      const order = ['auto', 'dusk', 'night', 'dawn'];
      const next = order[(order.indexOf(cfg.skyMode || 'auto') + 1) % order.length];
      cfg.skyMode = next;
      const sel = document.getElementById('optSkyMode');
      if (sel) sel.value = next;
      saveCfg();
    } else if (e.key === 'v' || e.key === 'V') { App.spawnFirework(); setTimeout(() => App.spawnFirework(), 500); }
    else if (e.key === 'n' || e.key === 'N') {
      cfg.nightDim = !cfg.nightDim;
      document.getElementById('optNightDim').checked = cfg.nightDim;
      saveCfg(); applyVisualPrefs();
    } else if (e.key === 'r' || e.key === 'R') { buildDeck(true); startCurrentCard(); }
    else if (e.key === 'Escape') toggleSettings(false);
    pokeUi();
  });

  function bindSelect(id, key, onChange) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = cfg[key];
    el.addEventListener('change', () => { cfg[key] = el.value; saveCfg(); if (onChange) onChange(); });
  }
  function bindCheck(id, key, onChange) {
    const el = document.getElementById(id);
    if (!el) return;
    el.checked = !!cfg[key];
    el.addEventListener('change', () => { cfg[key] = el.checked; saveCfg(); if (onChange) onChange(); });
  }
  function bindRange(id, valId, key, fmt) {
    const el = document.getElementById(id);
    const vel = document.getElementById(valId);
    el.value = cfg[key];
    vel.textContent = fmt(cfg[key]);
    el.addEventListener('input', () => {
      cfg[key] = Number(el.value);
      vel.textContent = fmt(cfg[key]);
      saveCfg();
      updateStats();
    });
  }

  bindSelect('optTheme', 'theme', applyVisualPrefs);
  bindSelect('optStyle', 'style', applyVisualPrefs);
  bindSelect('optCardStyle', 'cardStyle', applyVisualPrefs);
  bindSelect('optSkyMode', 'skyMode');
  bindSelect('optViewMode', 'viewMode');
  bindSelect('optWeatherMode', 'weatherMode');
  bindSelect('optAfterglow', 'afterglow');
  bindSelect('optReadability', 'readability', applyVisualPrefs);
  bindCheck('optNightDim', 'nightDim', applyVisualPrefs);
  bindCheck('optEveningFireworks', 'eveningFireworks');
  bindCheck('optToastCues', 'toastCues');
  bindCheck('optBingoHints', 'bingoHints', () => buildDeck(true));
  bindCheck('optClickEffects', 'clickEffects');
  bindSelect('optPhotoInterval', 'photoInterval', () => {
    cfg.photoInterval = Number(cfg.photoInterval) || 45;
    saveCfg();
    photoTimer = 0;
    frameHoldSec = cfg.photoInterval;
  });
  bindSelect('optCountdown', 'countdown');
  bindSelect('optScenePace', 'scenePace');
  bindRange('optQuizSec', 'valQuizSec', 'quizSec', v => `${v} s`);
  bindRange('optAnswerSec', 'valAnswerSec', 'answerSec', v => `${v} s`);
  bindRange('optFactSec', 'valFactSec', 'factSec', v => `${v} s`);
  bindRange('optBreakSec', 'valBreakSec', 'breakSec', v => v === 0 ? 'Uit' : `${v} s`);
  bindRange('optBreakEvery', 'valBreakEvery', 'breakEvery', v => `${v}`);

  // Optional local 2026 photo gallery for the right wall picture frame (zero upload!)
  const photoInput = document.getElementById('optPhotos');
  const photoStatusEl = document.getElementById('photoStatus');
  if (photoInput) {
    photoInput.addEventListener('change', () => {
      const files = Array.from(photoInput.files || []).filter(f => f.type.startsWith('image/'));
      if (!files.length) return;
      const loaded = [];
      let done = 0;
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            loaded.push(img);
            done++;
            if (done === files.length) {
              room.photos = loaded;
              photoBag = shuffleArr(loaded.map((_, idx) => idx));
              artUntilPhoto = 1; // Let the first personal photo appear gently soon, then every 3–5 paintings
              photoTimer = Math.max(photoTimer, frameHoldSec - 6);
              if (photoStatusEl) photoStatusEl.textContent = `${loaded.length} eigen foto${loaded.length === 1 ? '' : "'s"} geladen — verschijnen af en toe tussen de winterschilderijtjes (blijven lokaal).`;
            }
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    });
  }
  const clearPhotosBtn = document.getElementById('actClearPhotos');
  if (clearPhotosBtn) {
    clearPhotosBtn.addEventListener('click', () => {
      room.photos = [];
      photoBag = [];
      artUntilPhoto = 3;
      if (room.frameCur && room.frameCur.kind === 'photo') {
        room.frameNext = { kind: 'art', idx: 0 };
        room.frameFade = 0;
      }
      if (photoInput) photoInput.value = '';
      if (photoStatusEl) photoStatusEl.textContent = 'De 6 geïllustreerde winterschilderijtjes wisselen rustig af. Eigen foto\'s verschijnen er af en toe subtiel tussendoor (blijven lokaal).';
    });
  }

  const easterEl = document.getElementById('optEasterEggs');
  easterEl.value = cfg.easterEggs || '';
  easterEl.addEventListener('change', () => {
    cfg.easterEggs = easterEl.value;
    saveCfg();
    buildDeck(true);
  });

  const catGrid = document.getElementById('catGrid');
  for (const [k, label] of Object.entries(CAT_LABELS)) {
    const cnt = ALL_CARDS.filter(c => c.cat === k).length;
    const lbl = document.createElement('label');
    lbl.className = 'cat-chip';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !!cfg.cats[k];
    cb.addEventListener('change', () => {
      const activeCount = Object.values(cfg.cats).filter(Boolean).length;
      if (!cb.checked && activeCount <= 1) { cb.checked = true; return; }
      cfg.cats[k] = cb.checked;
      saveCfg();
      buildDeck(true);
      startCurrentCard();
    });
    lbl.appendChild(cb);
    const sp = document.createElement('span');
    sp.textContent = `${label} (${cnt})`;
    lbl.appendChild(sp);
    catGrid.appendChild(lbl);
  }

  // ==================== INIT ====================
  applyVisualPrefs();
  // Always freshly randomize on every startup (unseen cards prioritized via SEEN_KEY)
  buildDeck(true);
  startCurrentCard();
  requestWakeLock();
  // Bring the living diorama gently to life across foreground, background, long-stay & sky!
  rotateHideSeek();
  setTimeout(() => { if (!state.activeOutEvent) triggerOutEvent(); }, 1800);
  setTimeout(() => { if (!state.activeResident) triggerResidentScene(); }, 3000);
  setTimeout(() => { if (!state.activeSky) triggerSkyScene(); }, 6000);
  requestAnimationFrame(frame);
})();
