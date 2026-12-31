(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});
  const {
    ALL_CARDS, CAT_LABELS, TYPE_LABELS,
    INDOOR_SCENES, OUTDOOR_SCENES,
    cfg, saveCfg, room, clamp, shuffleArr,
    PROGRESS_KEY
  } = App;

  // ==================== VISUAL PREFS ====================
  function applyVisualPrefs() {
    document.documentElement.setAttribute('data-theme', cfg.theme);
    document.body.classList.toggle('pixel-mode', cfg.style === 'pixel');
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

  function saveDeckState() {
    try {
      const ids = deck.map(c => ALL_CARDS.indexOf(c));
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({ ids, idx: deckIdx }));
    } catch (_) {}
  }

  function restoreDeckState() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || 'null');
      if (!saved || !Array.isArray(saved.ids) || !saved.ids.length) return false;
      const activeCats = Object.keys(cfg.cats).filter(k => cfg.cats[k]);
      const restored = saved.ids.map(i => ALL_CARDS[i]).filter(c => c && activeCats.includes(c.cat));
      if (!restored.length) return false;
      deck = restored;
      deckIdx = clamp(Number(saved.idx) || 0, 0, deck.length - 1);
      updateStats();
      return true;
    } catch (_) { return false; }
  }

  function buildDeck(resetIdx = true) {
    const activeCats = Object.keys(cfg.cats).filter(k => cfg.cats[k]);
    const pool = ALL_CARDS.filter(c => activeCats.includes(c.cat));
    const usePool = pool.length ? pool : ALL_CARDS;

    const buckets = {};
    for (const c of usePool) {
      if (!buckets[c.cat]) buckets[c.cat] = [];
      buckets[c.cat].push(c);
    }
    const catKeys = shuffleArr(Object.keys(buckets));
    for (const k of catKeys) buckets[k] = shuffleArr(buckets[k]);

    const result = [];
    let added = true;
    while (added) {
      added = false;
      for (const k of shuffleArr(catKeys)) {
        if (buckets[k].length) {
          result.push(buckets[k].pop());
          added = true;
        }
      }
    }
    for (let i = 1; i < result.length - 1; i++) {
      if (result[i].cat === result[i - 1].cat) {
        const swapIdx = result.findIndex((x, idx) => idx > i && x.cat !== result[i - 1].cat && x.cat !== result[i].cat);
        if (swapIdx > i) [result[i], result[swapIdx]] = [result[swapIdx], result[i]];
      }
    }

    deck = result;
    if (resetIdx || deckIdx >= deck.length) deckIdx = 0;
    saveDeckState();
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
  const cardCounterEl = document.getElementById('cardCounter');
  const cardBodyEl = document.getElementById('cardBody');
  const cardInfoEl = document.getElementById('cardInfo');
  const progressFillEl = document.getElementById('progressFill');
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
    cardCatEl.textContent = CAT_LABELS[card.cat] || card.cat;
    cardTypeEl.textContent = TYPE_LABELS[card.type] || card.type;
    cardCounterEl.textContent = `${deckIdx + 1} / ${deck.length}`;
    cardInfoEl.textContent = card.info || '';

    cardEl.classList.remove('revealed', 'show-info');
    if (card.type === 'quiz') {
      const letters = ['A', 'B', 'C', 'D'];
      const optsHtml = card.opts.map((o, i) => `
        <div class="opt" data-idx="${i}">
          <span class="opt-key">${letters[i]}</span>
          <span>${escapeHtml(o)}</span>
        </div>`).join('');
      cardBodyEl.innerHTML = `<div class="question">${escapeHtml(card.q)}</div><div class="opts" style="margin-top:clamp(10px,1.6vh,20px)">${optsHtml}</div>`;
    } else if (card.type === 'number') {
      cardBodyEl.innerHTML = `
        <div class="question">${escapeHtml(card.q)}</div>
        <div class="answer-box" style="margin-top:clamp(10px,1.8vh,24px)">
          <div class="ans-placeholder">Even schatten…</div>
          <div class="ans-value">${escapeHtml(card.ans)}</div>
        </div>`;
    } else if (card.type === 'emoji') {
      cardBodyEl.innerHTML = `
        <div class="question" style="text-align:center;font-size:clamp(18px,2.1vw,34px);color:var(--ink-muted)">${escapeHtml(card.q)}</div>
        <div class="emoji-display">${escapeHtml(card.emojis)}</div>
        <div class="answer-box">
          <div class="ans-placeholder">Wat gebeurde hier in 2026?</div>
          <div class="ans-value">${escapeHtml(card.ans)}</div>
        </div>`;
    } else {
      cardBodyEl.innerHTML = `
        <div class="question" style="font-size:clamp(17px,1.9vw,30px);color:var(--ink-muted)">${escapeHtml(card.q)}</div>
        <div class="fact-text" style="margin-top:clamp(6px,1vh,14px)">${escapeHtml(card.text)}</div>`;
    }
  }

  function startCurrentCard() {
    if (!deck.length) buildDeck(true);
    const card = deck[deckIdx];
    breatherEl.classList.remove('visible');
    renderCard(card);
    phaseElapsed = 0;

    if (card.type === 'fact') {
      phase = 'fact';
      phaseDuration = cfg.factSec;
      cardEl.classList.add('show-info');
    } else {
      phase = 'question';
      phaseDuration = cfg.quizSec;
    }
    saveDeckState();
    requestAnimationFrame(() => cardEl.classList.add('visible'));
    progressFillEl.style.width = '0%';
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
    progressFillEl.style.width = '0%';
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
      phaseDuration = 0.42;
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
    const nQ = deck.filter(c => c.type !== 'fact').length;
    const nF = deck.filter(c => c.type === 'fact').length;
    const nB = cfg.breakSec > 0 ? Math.floor(deck.length / Math.max(1, cfg.breakEvery)) : 0;
    const totalSec = nQ * (cfg.quizSec + cfg.answerSec) + nF * cfg.factSec + nB * cfg.breakSec;
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.round((totalSec % 3600) / 60);
    const totalScenes = INDOOR_SCENES.length + OUTDOOR_SCENES.length;
    el.innerHTML = `<strong>${deck.length} kaarten actief</strong> (${nQ} quiz/raadsel, ${nF} wist-je-dat)<br>Looptijd zonder herhaling: <strong>${hrs}u ${String(mins).padStart(2, '0')}m</strong><br><strong>${totalScenes} unieke micro-scènes</strong> (${INDOOR_SCENES.length} binnen · ${OUTDOOR_SCENES.length} buiten)`;
  }

  // ==================== CANVAS ENGINE ====================
  const canvas = document.getElementById('sceneCanvas');
  const ctx = canvas.getContext('2d');
  App.ctx = ctx;

  const state = {
    VW: 1280, VH: 720,
    cw: 1280, ch: 720, viewScale: 1, viewOx: 0, viewOy: 0,
    snowflakes: Array.from({ length: 68 }, () => ({
      x: 345 + Math.random() * 590,
      y: 140 + Math.random() * 340,
      r: 1.2 + Math.random() * 2.4,
      vx: -10 + Math.random() * 14,
      vy: 14 + Math.random() * 22,
      wob: Math.random() * Math.PI * 2,
      a: 0.4 + Math.random() * 0.55
    })),
    stars: Array.from({ length: 34 }, () => ({
      x: 352 + Math.random() * 576,
      y: 148 + Math.random() * 175,
      r: 0.9 + Math.random() * 1.4,
      ph: Math.random() * Math.PI * 2
    })),
    embers: [],
    steam: [],
    fxParticles: [],
    outdoorFxParticles: [],
    activeIndoor: null,
    activeOutdoor: null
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

  // Shuffle-bag schedulers so scenes NEVER repeat until all 40 / 20 have played!
  let indoorBag = [], outdoorBag = [];
  let nextIndoorIn = 8, nextOutdoorIn = 12;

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
  function triggerIndoorScene(specific) {
    const sc = specific || drawFromBag(indoorBag, INDOOR_SCENES);
    state.activeIndoor = Object.create(sc);
    state.activeIndoor.t = 0;
    if (state.activeIndoor.onEnter) state.activeIndoor.onEnter();
  }
  function triggerOutdoorScene(specific) {
    const sc = specific || drawFromBag(outdoorBag, OUTDOOR_SCENES);
    state.activeOutdoor = Object.create(sc);
    state.activeOutdoor.t = 0;
    if (state.activeOutdoor.onEnter) state.activeOutdoor.onEnter();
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

  function stepAmbient(dt) {
    for (const f of state.snowflakes) {
      f.wob += dt * 1.4;
      f.x += (f.vx + Math.sin(f.wob) * 8) * dt;
      f.y += f.vy * dt;
      if (f.y > 478) { f.y = 142; f.x = 345 + Math.random() * 590; }
      if (f.x < 345) f.x = 935;
      if (f.x > 935) f.x = 345;
    }

    if (Math.random() < dt * (2.6 + room.fireBoost * 1.8)) {
      state.embers.push({
        x: 118 + Math.random() * 34, y: 585,
        vx: -14 + Math.random() * 28, vy: -22 - Math.random() * 32,
        r: 1.4 + Math.random() * 1.6, life: 1.2 + Math.random() * 1.2, maxLife: 2.4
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

    stepParticles(state.fxParticles, dt, 42);
    stepParticles(state.outdoorFxParticles, dt, 38);

    room.fireBoost = Math.max(0, room.fireBoost - dt * 0.65);
    room.candlePulse = Math.max(0, room.candlePulse - dt * 0.8);
    room.treeFlash = Math.max(0, room.treeFlash - dt * 0.9);
    room.photoFlash = Math.max(0, room.photoFlash - dt * 1.4);

    // Gentle celebration sparkles outside once 2027 begins!
    const now = new Date();
    if (now.getFullYear() >= 2027) {
      room.celebrateTimer = 1;
      if (Math.random() < dt * 4) {
        App.spawnOutdoorFx(390 + Math.random() * 500, 180 + Math.random() * 140, -25 + Math.random() * 50, -25 + Math.random() * 45, 0.9, Math.random() < 0.5 ? '#ffe48a' : '#ffba66', 2.2);
      }
    }

    const [pMin, pMax] = getPaceRange();
    if (state.activeIndoor) {
      state.activeIndoor.t += dt;
      if (state.activeIndoor.t >= state.activeIndoor.dur) {
        state.activeIndoor = null;
        nextIndoorIn = pMin + Math.random() * (pMax - pMin);
      }
    } else {
      nextIndoorIn -= dt;
      if (nextIndoorIn <= 0) triggerIndoorScene();
    }

    if (state.activeOutdoor) {
      state.activeOutdoor.t += dt;
      if (state.activeOutdoor.t >= state.activeOutdoor.dur) {
        state.activeOutdoor = null;
        nextOutdoorIn = (pMin + 4) + Math.random() * (pMax - pMin + 8);
      }
    } else {
      nextOutdoorIn -= dt;
      if (nextOutdoorIn <= 0) triggerOutdoorScene();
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
      const pct = clamp(phaseElapsed / Math.max(0.1, phaseDuration), 0, 1) * 100;
      progressFillEl.style.width = pct + '%';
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
  document.getElementById('actFullscreen').addEventListener('click', toggleFullscreen);

  // Scene preview dropdown (all 60 scenes!)
  const testSelect = document.getElementById('optTestScene');
  const gIn = document.createElement('optgroup');
  gIn.label = `Binnen (${INDOOR_SCENES.length})`;
  INDOOR_SCENES.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'in:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gIn.appendChild(opt);
  });
  const gOut = document.createElement('optgroup');
  gOut.label = `Buiten (${OUTDOOR_SCENES.length})`;
  OUTDOOR_SCENES.forEach(sc => {
    const opt = document.createElement('option');
    opt.value = 'out:' + sc.name;
    opt.textContent = sc.label || sc.name;
    gOut.appendChild(opt);
  });
  testSelect.appendChild(gIn);
  testSelect.appendChild(gOut);

  document.getElementById('actPlayTestScene').addEventListener('click', () => {
    const val = testSelect.value;
    if (val.startsWith('in:')) {
      const sc = INDOOR_SCENES.find(s => s.name === val.slice(3));
      if (sc) triggerIndoorScene(sc);
    } else if (val.startsWith('out:')) {
      const sc = OUTDOOR_SCENES.find(s => s.name === val.slice(4));
      if (sc) triggerOutdoorScene(sc);
    }
  });

  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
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
    else if (e.key === 'r' || e.key === 'R') { buildDeck(true); startCurrentCard(); }
    else if (e.key === 'Escape') toggleSettings(false);
    pokeUi();
  });

  function bindSelect(id, key, onChange) {
    const el = document.getElementById(id);
    el.value = cfg[key];
    el.addEventListener('change', () => { cfg[key] = el.value; saveCfg(); if (onChange) onChange(); });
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
  bindSelect('optCountdown', 'countdown');
  bindSelect('optScenePace', 'scenePace');
  bindRange('optQuizSec', 'valQuizSec', 'quizSec', v => `${v} s`);
  bindRange('optAnswerSec', 'valAnswerSec', 'answerSec', v => `${v} s`);
  bindRange('optFactSec', 'valFactSec', 'factSec', v => `${v} s`);
  bindRange('optBreakSec', 'valBreakSec', 'breakSec', v => v === 0 ? 'Uit' : `${v} s`);
  bindRange('optBreakEvery', 'valBreakEvery', 'breakEvery', v => `${v}`);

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
  if (!restoreDeckState()) buildDeck(true);
  startCurrentCard();
  requestWakeLock();
  // Fire one gentle outdoor bird early so the window feels alive right away
  setTimeout(() => { if (!state.activeOutdoor) triggerOutdoorScene(OUTDOOR_SCENES[3]); }, 2500);
  requestAnimationFrame(frame);
})();
