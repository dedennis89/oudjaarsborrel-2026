(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});
  const { OUTFITS, room, lerp, clamp, drawPerson, drawCat, drawDog, drawGiftBox, drawCardboardBox, drawStool } = App;
  const fx = (...args) => App.spawnFx(...args);

  // 40 unieke binnen-scènes (spelen zich altijd af op de vloerstrook onder de quizkaart!)
  App.INDOOR_SCENES = [
    // --- ORIGINELE 21 ---
    {
      name: 'oliebol_dief', label: 'Oliebollen-dief', dur: 11.5, outfit: OUTFITS[0],
      onEnter() { this.took = false; this.powder = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = 0, prop = null, expr = 'happy';
        if (t < 3.6) { x = lerp(1340, 888, t / 3.6); dir = -1; walk = t * 8; }
        else if (t < 5.0) {
          x = 888; dir = 1; expr = 'meh'; arm = -1.55;
          if (t > 4.6 && !this.took) { this.took = true; room.oliebolCount = Math.max(4, room.oliebolCount - 1); }
          if (this.took) prop = 'oliebol';
        } else if (t < 6.7) {
          x = 888; dir = -1; arm = -1.75; prop = 'oliebol';
          if (t > 5.7 && !this.powder) {
            this.powder = true;
            for (let i = 0; i < 12; i++) fx(x - 10, 574, -18 + Math.random() * 36, -24 - Math.random() * 18, 0.95, '#fffdf5', 2.4);
          }
        } else { x = lerp(888, 1360, (t - 6.7) / 4.8); dir = 1; walk = t * 10; prop = 'oliebol'; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop, expr, t });
      }
    },
    {
      name: 'haard_opwarmen', label: 'Opwarmen bij haard', dur: 12, outfit: OUTFITS[1],
      draw(t) {
        let x, dir = 1, walk = 0, fArm = 0, bArm = 0, blush = false;
        if (t < 3.2) { x = lerp(-55, 250, t / 3.2); walk = t * 8; }
        else if (t < 8.6) {
          x = 250; dir = -1; blush = true;
          fArm = -1.15 + Math.sin(t * 9) * 0.14; bArm = -1.05 - Math.sin(t * 9) * 0.14;
        } else { x = lerp(250, -65, (t - 8.6) / 3.4); walk = t * 7.5; dir = -1; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: fArm, backArm: bArm, blush, t });
      }
    },
    {
      name: 'gluhwein_schenken', label: 'Glühwein inschenken', dur: 12.5, outfit: OUTFITS[4],
      draw(t) {
        const ctx = App.ctx;
        let x, dir = -1, walk = 0, arm = -0.35;
        if (t < 3.8) { x = lerp(1340, 818, t / 3.8); walk = t * 7.5; }
        else if (t < 8.0) {
          x = 818; dir = 1; arm = -1.72 + Math.sin(t * 2) * 0.06;
          if (t > 4.6 && t < 7.2) {
            ctx.strokeStyle = '#9c1f2e'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(845, 564); ctx.lineTo(846, 578); ctx.stroke();
            if (Math.random() < 0.28) fx(846, 566, -4 + Math.random() * 8, -18 - Math.random() * 14, 1.1, 'rgba(255,244,230,0.45)', 4);
          }
        } else { x = lerp(818, 1360, (t - 8.0) / 4.5); walk = t * 7.5; dir = 1; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop: 'carafe', t });
      }
    },
    {
      name: 'kat_slapen', label: 'Slapende rode kat', dur: 20,
      draw(t) {
        let x, dir = 1, walk = 0, sleep = false;
        if (t < 4.5) { x = lerp(-40, 390, t / 4.5); walk = t * 11; }
        else if (t < 15.5) {
          x = 390; sleep = true;
          if (Math.random() < 0.03) fx(404, 622, 6, -16, 1.8, '#f5d99e', 11, 'text', 'z');
        } else { x = lerp(390, -50, (t - 15.5) / 4.5); dir = -1; walk = t * 11; }
        drawCat(x, 646, { dir, walk, sleep, t });
      }
    },
    {
      name: 'chocomel_slurpen', label: 'Chocomel-slurper', dur: 12.5, outfit: OUTFITS[2],
      draw(t) {
        let x, dir = -1, walk = 0, arm = 0, prop = null, must = false;
        if (t < 3.4) { x = lerp(-55, 792, t / 3.4); walk = t * 8; dir = 1; }
        else if (t < 4.4) { x = 792; dir = 1; arm = -1.1; }
        else if (t < 8.4) {
          x = 792; dir = -1; prop = 'mug';
          const sipping = Math.sin((t - 4.4) * 3.1) > 0.25;
          arm = sipping ? -1.85 : -1.0; must = t > 5.8;
          if (!sipping && Math.random() < 0.14) fx(784, 574, -18, -14, 0.85, 'rgba(255,250,240,0.4)', 3.5);
        } else { x = lerp(792, -65, (t - 8.4) / 4.1); walk = t * 8; must = true; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop, creamMustache: must, t });
      }
    },
    {
      name: 'boom_lampje', label: 'Kerstboomlampje fixen', dur: 11.5, outfit: OUTFITS[3],
      onEnter() { this.fixed = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = 0, lean = 0;
        if (t < 3.2) { x = lerp(1340, 1094, t / 3.2); walk = t * 8; dir = -1; }
        else if (t < 7.8) {
          x = 1094; dir = 1; lean = 0.08; arm = -1.1 + Math.sin(t * 7) * 0.12;
          if (t > 6.2 && !this.fixed) {
            this.fixed = true; room.treeFlash = 1.6;
            for (let i = 0; i < 14; i++) fx(1123, 594, -35 + Math.random() * 70, -45 + Math.random() * 55, 0.9, '#ffe285', 2.8);
          }
        } else { x = lerp(1094, 1360, (t - 7.8) / 3.7); walk = t * 8; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, lean, t });
      }
    },
    {
      name: 'snel_proosten', label: 'Twee vrienden proosten', dur: 12,
      onEnter() { this.clink = false; },
      draw(t) {
        let lx, rx, lw = 0, rw = 0, lArm = -0.7, rArm = -0.7;
        if (t < 3.8) { lx = lerp(-50, 588, t / 3.8); rx = lerp(1330, 652, t / 3.8); lw = t * 8; rw = t * 8; }
        else if (t < 7.8) {
          lx = 588; rx = 652;
          const up = Math.sin(clamp((t - 4.0) / 1.8, 0, 1) * Math.PI);
          lArm = -0.7 - up * 1.15; rArm = -0.7 - up * 1.15;
          if (t > 4.9 && !this.clink) {
            this.clink = true;
            for (let i = 0; i < 12; i++) fx(620, 570, -32 + Math.random() * 64, -36 + Math.random() * 44, 0.75, '#ffd778', 2.5);
          }
        } else { lx = lerp(588, -60, (t - 7.8) / 4.2); rx = lerp(652, 1340, (t - 7.8) / 4.2); lw = t * 8; rw = t * 8; }
        drawPerson(lx, 642, { outfit: OUTFITS[8], dir: t < 7.8 ? 1 : -1, walk: lw, frontArm: lArm, prop: 'mug', expr: 'happy', t });
        drawPerson(rx, 642, { outfit: OUTFITS[12], dir: t < 7.8 ? -1 : 1, walk: rw, frontArm: rArm, prop: 'mug', expr: 'happy', t });
      }
    },
    {
      name: 'poedersuiker_niezer', label: 'Poedersuiker-niezer', dur: 11, outfit: OUTFITS[5],
      onEnter() { this.sneezed = false; },
      draw(t) {
        let x, dir = -1, walk = 0, lean = 0, expr = 'happy';
        if (t < 3.4) { x = lerp(1340, 892, t / 3.4); walk = t * 8.5; }
        else if (t < 6.4) {
          x = 892; dir = 1;
          if (t < 4.7) lean = 0.22;
          else if (!this.sneezed) {
            this.sneezed = true;
            for (let i = 0; i < 36; i++) fx(918, 566, 15 + Math.random() * 75, -55 + Math.random() * 60, 1.35, 'rgba(255,253,248,0.9)', 2.5 + Math.random() * 3.5);
            fx(918, 535, 8, -16, 1.2, '#fff3cf', 15, 'text', 'Hatschie!');
          } else { lean = -0.16; expr = 'surprised'; }
        } else { x = lerp(892, 1360, (t - 6.4) / 4.6); walk = t * 12; dir = 1; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, expr, snowy: this.sneezed, t });
      }
    },
    {
      name: 'houtblok_vuur', label: 'Houtblok op het vuur', dur: 12, outfit: OUTFITS[1],
      onEnter() { this.dropped = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = -0.75, prop = 'log';
        if (t < 3.8) { x = lerp(-55, 240, t / 3.8); walk = t * 7.2; }
        else if (t < 6.2) {
          x = 240; dir = -1; arm = -1.1;
          if (t > 5.0 && !this.dropped) {
            this.dropped = true; room.fireBoost = 4.2;
            for (let i = 0; i < 18; i++) fx(140, 590, -24 + Math.random() * 48, -60 - Math.random() * 65, 1.1, '#ffcf6b', 2.8);
          }
          if (this.dropped) prop = null;
        } else { x = lerp(240, -65, (t - 6.2) / 5.8); walk = t * 8; dir = -1; prop = null; arm = 0; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, backArm: prop ? -0.6 : 0, prop, t });
      }
    },
    {
      name: 'horlogekijker', label: 'Horloge vs. wandklok', dur: 11.5, outfit: OUTFITS[2],
      onEnter() { this.qShown = false; },
      draw(t) {
        let x, dir = -1, walk = 0, arm = 0;
        if (t < 3.5) { x = lerp(1340, 290, t / 3.5); walk = t * 7.5; }
        else if (t < 7.6) {
          x = 290;
          if (t > 5.2) arm = -1.2;
          if (t > 5.6 && !this.qShown) { this.qShown = true; fx(286, 536, 0, -14, 1.3, '#f7d88b', 18, 'text', '?'); }
        } else { x = lerp(290, -60, (t - 7.6) / 3.9); walk = t * 6.8; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, t });
      }
    },
    {
      name: 'oliebollen_bijvullen', label: 'Oliebollen bijvullen', dur: 12, outfit: OUTFITS[3],
      onEnter() { this.placed = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = -0.7, prop = 'plate';
        if (t < 3.8) { x = lerp(-55, 795, t / 3.8); walk = t * 7.2; }
        else if (t < 6.4) {
          x = 795; arm = -1.05;
          if (t > 5.2 && !this.placed) {
            this.placed = true; room.oliebolCount = Math.min(10, room.oliebolCount + 3);
            for (let i = 0; i < 10; i++) fx(895, 565, -20 + Math.random() * 40, -15 - Math.random() * 20, 0.9, '#fffdf5', 2.2);
          }
          if (this.placed) prop = null;
        } else { x = lerp(795, -65, (t - 6.4) / 5.6); walk = t * 7.8; dir = -1; prop = null; arm = 0; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop, t });
      }
    },
    {
      name: 'huiskamer_dansje', label: 'Huiskamer-dansje', dur: 12, outfit: OUTFITS[4],
      draw(t) {
        let x, dir = 1, walk = 0, fArm = 0, bArm = 0, bob, lean = 0;
        if (t < 3.0) { x = lerp(-55, 620, t / 3.0); walk = t * 9; }
        else if (t < 8.8) {
          x = 620 + Math.sin(t * 4) * 14; dir = Math.sin(t * 2) >= 0 ? 1 : -1;
          bob = Math.abs(Math.sin(t * 7.5)) * 7; lean = Math.sin(t * 7.5) * 0.1;
          fArm = -1.8 + Math.sin(t * 7.5) * 0.65; bArm = -0.9 - Math.sin(t * 7.5) * 0.55;
          if (Math.random() < 0.045) fx(x + (Math.random() - 0.5) * 28, 540, 8, -24, 1.3, '#f7d88b', 16, 'text', Math.random() < 0.5 ? '♪' : '♫');
        } else { x = lerp(620, 1340, (t - 8.8) / 3.2); walk = t * 10; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: fArm, backArm: bArm, bob, lean, partyHat: true, expr: 'happy', t });
      }
    },
    {
      name: 'krantenlezer', label: 'Krantenlezer (2026)', dur: 13.5, outfit: OUTFITS[5],
      draw(t) {
        let x, dir = -1, walk = 0, arm = -0.4;
        if (t < 3.8) { x = lerp(1340, 625, t / 3.8); walk = t * 7; }
        else if (t < 9.5) { x = 625; dir = 1; arm = -1.1; }
        else { x = lerp(625, -60, (t - 9.5) / 4.0); walk = t * 7.2; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop: 'newspaper', glasses: true, t });
      }
    },
    {
      name: 'hondje_sok', label: 'Hondje met kerstsok', dur: 12,
      draw(t) {
        let x, dir = 1, walk = t * 15;
        if (t < 4.2) x = lerp(-45, 650, t / 4.2);
        else if (t < 6.0) { x = lerp(650, 510, (t - 4.2) / 1.8); dir = -1; }
        else if (t < 7.8) { x = lerp(510, 690, (t - 6.0) / 1.8); dir = 1; }
        else { x = lerp(690, -55, (t - 7.8) / 4.2); dir = -1; }
        drawDog(x, 645, { dir, walk, sock: true, t });
      }
    },
    {
      name: 'muts_kwijt', label: 'Muts kwijt!', dur: 12.5, outfit: OUTFITS[1],
      onEnter() { this.dropped = false; this.picked = false; this.ex = false; },
      draw(t) {
        const ctx = App.ctx;
        let x, dir = 1, walk = t * 10, noHat = false, lean = 0, expr = 'happy';
        if (t < 3.6) { x = lerp(-55, 640, t / 3.6); if (t > 2.3) { this.dropped = true; noHat = true; } }
        else if (t < 5.0) {
          x = 640; noHat = true; expr = 'surprised';
          if (!this.ex) { this.ex = true; fx(645, 535, 0, -14, 1.0, '#ffd478', 18, 'text', '!'); }
        } else if (t < 6.8) { x = lerp(640, 415, (t - 5.0) / 1.8); dir = -1; noHat = true; walk = t * 14; }
        else if (t < 8.0) { x = 415; dir = -1; lean = 0.4; noHat = t < 7.5; if (t > 7.4) this.picked = true; }
        else { x = lerp(415, 1360, (t - 8.0) / 4.5); walk = t * 12; }
        if (this.dropped && !this.picked) {
          ctx.fillStyle = this.outfit.hat;
          ctx.beginPath(); ctx.arc(415, 642, 11, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#f7ead6'; ctx.beginPath(); ctx.arc(415, 629, 4, 0, Math.PI * 2); ctx.fill();
        }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, noHat, expr, t });
      }
    },
    {
      name: 'telefoon_foto', label: 'Telefoon-fotograaf', dur: 11.5, outfit: OUTFITS[0],
      onEnter() { this.flashed = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = 0, prop = null;
        if (t < 3.4) { x = lerp(-55, 560, t / 3.4); walk = t * 8; }
        else if (t < 7.8) { x = 560; prop = 'phone'; arm = -1.3; if (t > 5.4 && !this.flashed) { this.flashed = true; room.photoFlash = 0.28; } }
        else { x = lerp(560, -65, (t - 7.8) / 3.7); walk = t * 7.8; dir = -1; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop, t });
      }
    },
    {
      name: 'kat_stofje', label: 'Kat jaagt op vonkje', dur: 12.5,
      draw(t) {
        const ctx = App.ctx;
        let x, dir = -1, walk = t * 12, jumpY = 0;
        if (t < 3.6) x = lerp(1320, 740, t / 3.6);
        else if (t < 8.5) {
          x = 740 + Math.sin(t * 2.5) * 40; dir = Math.cos(t * 2.5) >= 0 ? 1 : -1;
          const jt = (t - 3.6) % 2.4;
          if (jt < 0.7) jumpY = Math.sin((jt / 0.7) * Math.PI) * 34;
          ctx.fillStyle = '#ffe99d';
          ctx.beginPath(); ctx.arc(x + dir * 20, 582 + Math.sin(t * 4) * 8, 2.8, 0, Math.PI * 2); ctx.fill();
        } else { x = lerp(740, 1340, (t - 8.5) / 4.0); dir = 1; }
        drawCat(x, 646, { dir, walk, jumpY, t });
      }
    },
    {
      name: 'koude_voeten', label: 'Sneeuw afstampen', dur: 11.5, outfit: OUTFITS[3],
      onEnter() { this.stompIdx = 0; },
      draw(t) {
        let x, dir = 1, walk = 0, bob = 0, snowy = t < 5.6;
        if (t < 2.8) { x = lerp(-55, 340, t / 2.8); walk = t * 8; }
        else if (t < 6.0) {
          x = 340; bob = Math.abs(Math.sin(t * 14)) * 5;
          const step = Math.floor((t - 2.8) / 0.9);
          if (step > this.stompIdx && step < 4) {
            this.stompIdx = step;
            for (let i = 0; i < 10; i++) fx(340, 640, -35 + Math.random() * 70, -24 - Math.random() * 20, 0.7, '#eef6ff', 2.4);
          }
        } else { x = lerp(340, -65, (t - 6.0) / 5.5); walk = t * 8; dir = -1; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, bob, snowy, frontArm: t > 2.8 && t < 6 ? -0.9 : 0, t });
      }
    },
    {
      name: 'mok_vergeten', label: 'Mok vergeten!', dur: 14, outfit: OUTFITS[2],
      onEnter() { this.ex = false; },
      draw(t) {
        let x, dir = 1, walk = t * 8, prop = null;
        if (t < 4.5) x = lerp(-55, 1080, t / 4.5);
        else if (t < 5.8) { x = 1080; walk = 0; if (!this.ex) { this.ex = true; fx(1080, 535, 0, -14, 1.0, '#ffd478', 18, 'text', '!'); } }
        else if (t < 7.7) { x = lerp(1080, 810, (t - 5.8) / 1.9); dir = -1; walk = t * 13; }
        else if (t < 8.7) { x = 810; walk = 0; prop = 'mug'; }
        else { x = lerp(810, 1360, (t - 8.7) / 5.3); walk = t * 8.5; prop = 'mug'; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, prop, frontArm: prop ? -0.75 : 0, t });
      }
    },
    {
      name: 'kaarsjes_aansteken', label: 'Kaarsjes aansteken', dur: 12.5, outfit: OUTFITS[4],
      onEnter() { this.litMask = 0; },
      draw(t) {
        const ctx = App.ctx;
        let x, dir = 1, walk = 0, arm = -0.35;
        if (t < 3.2) { x = lerp(-55, 228, t / 3.2); walk = t * 7.5; }
        else if (t < 8.8) {
          x = 228; dir = -1; arm = -1.9 + Math.sin(t * 2.5) * 0.1;
          // Smoothly visit candle 3 (170), candle 2 (134), candle 1 (96)!
          const targets = [[170, 464], [134, 456], [96, 464]];
          const p = (t - 3.2) / 5.6;
          const idx = Math.min(2, Math.floor(p * 3));
          const local = clamp((p * 3 - idx) * 1.4, 0, 1);
          const tx = idx === 0 ? 170 : lerp(targets[idx - 1][0], targets[idx][0], local);
          const ty = idx === 0 ? 464 : lerp(targets[idx - 1][1], targets[idx][1], local);
          ctx.strokeStyle = '#c4965c'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(214, 566); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.fillStyle = '#ffcf5e'; ctx.beginPath(); ctx.arc(tx, ty, 4.2, 0, Math.PI * 2); ctx.fill();
          if (local > 0.7 && !(this.litMask & (1 << idx))) {
            this.litMask |= (1 << idx);
            room.candlePulse = 2.8;
            fx(tx, ty - 6, 0, -14, 0.7, '#ffe794', 3);
          }
        } else { x = lerp(228, -65, (t - 8.8) / 3.7); walk = t * 7.5; dir = -1; arm = 0; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, t });
      }
    },
    {
      name: 'grote_sjaal_zwaai', label: 'Zwaaien met lange sjaal', dur: 10.5, outfit: OUTFITS[0],
      draw(t) {
        const x = lerp(-55, 1345, t / 10.5);
        const hop = Math.abs(Math.sin(t * 9.5)) * 7;
        drawPerson(x, 642, { outfit: this.outfit, dir: 1, walk: t * 12, bob: hop, scale: 0.78, longScarf: true, frontArm: -2.1 + Math.sin(t * 14) * 0.35, expr: 'happy', t });
      }
    },

    // --- 19 GLOEDNIEUWE BINNEN-SCÈNES ---
    {
      name: 'cadeautje_leggen', label: 'Cadeautje onder de boom', dur: 12.5, outfit: OUTFITS[6],
      onEnter() { this.placed = false; },
      draw(t) {
        let x, dir = -1, walk = 0, prop = 'gift', lean = 0, arm = -0.7;
        if (t < 4.2) { x = lerp(1340, 1084, t / 4.2); walk = t * 7.5; }
        else if (t < 6.8) {
          x = 1084; dir = 1; lean = 0.25; arm = -0.4;
          if (t > 5.8 && !this.placed) {
            this.placed = true;
            room.giftCount = Math.min(3, room.giftCount + 1);
            for (let i = 0; i < 8; i++) fx(1118, 636, -18 + Math.random() * 36, -24 - Math.random() * 16, 0.8, '#ffe285', 2.4);
          }
          if (this.placed) prop = null;
        } else { x = lerp(1084, 1360, (t - 6.8) / 5.7); dir = 1; walk = t * 8; prop = null; arm = 0; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, frontArm: arm, prop, giftCol: '#2f5e4d', ribCol: '#e8a85c', t });
      }
    },
    {
      name: 'cadeautje_schudden', label: 'Cadeautje schudden (?)', dur: 12, outfit: OUTFITS[7],
      onEnter() { this.q = false; },
      draw(t) {
        let x, dir = -1, walk = 0, prop = null, arm = 0;
        if (t < 3.6) { x = lerp(1340, 1088, t / 3.6); walk = t * 7.5; }
        else if (t < 8.4) {
          x = 1088; dir = 1; prop = 'gift';
          arm = -1.6 + Math.sin(t * 16) * 0.25;
          if (t > 5.4 && !this.q) { this.q = true; fx(1092, 535, 0, -14, 1.4, '#ffd988', 18, 'text', '?'); }
        } else { x = lerp(1088, 1360, (t - 8.4) / 3.6); dir = 1; walk = t * 8; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop, giftCol: '#45598a', ribCol: '#f5e2a8', expr: 'happy', t });
      }
    },
    {
      name: 'kat_en_hond', label: 'Kat & hond achtervolging', dur: 9.5,
      onEnter() { this.bark = false; },
      draw(t) {
        const cx = lerp(-60, 1360, t / 7.2);
        const dx = lerp(-240, 1360, (t - 0.5) / 8.0);
        if (t < 7.5) drawCat(cx, 644, { dir: 1, walk: t * 20, jumpY: Math.abs(Math.sin(t * 11)) * 8, t });
        if (dx > -45 && dx < 1340) drawDog(dx, 647, { dir: 1, walk: t * 22, t });
        if (t > 3.2 && !this.bark) { this.bark = true; fx(dx + 12, 610, 14, -18, 1.0, '#ffe8b8', 13, 'text', 'woef!'); }
      }
    },
    {
      name: 'chocomel_met_slagroom', label: 'Extra toef slagroom!', dur: 11.5, outfit: OUTFITS[8],
      onEnter() { this.sprayed = false; },
      draw(t) {
        const ctx = App.ctx;
        let x, dir = 1, walk = 0, arm = -0.5;
        if (t < 3.4) { x = lerp(-55, 816, t / 3.4); walk = t * 8; }
        else if (t < 7.8) {
          x = 816; arm = -1.65;
          if (t > 4.4 && t < 6.4) {
            if (!this.sprayed) { this.sprayed = true; fx(848, 548, 0, -14, 1.0, '#fffdf5', 13, 'text', 'pssst!'); }
            if (Math.random() < 0.35) fx(846, 562, -6 + Math.random() * 12, -12, 0.45, '#ffffff', 2.4);
          }
          // Comically tall swirl of whipped cream on mug #1 (846, 566)
          if (t > 4.4) {
            const h = clamp((t - 4.4) / 2.0, 0, 1) * 18;
            ctx.fillStyle = '#fffcf5';
            ctx.beginPath(); ctx.ellipse(846, 566 - h * 0.2, 8, 4.5, 0, 0, Math.PI * 2); ctx.fill();
            if (h > 5) { ctx.beginPath(); ctx.ellipse(846, 566 - h * 0.55, 5.8, 4, 0, 0, Math.PI * 2); ctx.fill(); }
            if (h > 11) { ctx.beginPath(); ctx.moveTo(842, 566 - h * 0.7); ctx.lineTo(846, 566 - h * 1.15); ctx.lineTo(850, 566 - h * 0.7); ctx.fill(); }
          }
        } else { x = lerp(816, -65, (t - 7.8) / 3.7); walk = t * 8; dir = -1; arm = 0; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop: 'creamcan', t });
      }
    },
    {
      name: 'knuffel_bij_haard', label: 'Warme winterknuffel', dur: 12.5,
      onEnter() { this.heart = false; },
      draw(t) {
        let lx, rx, lw = 0, rw = 0, lArm = 0, rArm = 0;
        if (t < 4.0) { lx = lerp(-55, 570, t / 4.0); rx = lerp(1335, 598, t / 4.0); lw = t * 7.5; rw = t * 7.5; }
        else if (t < 8.0) {
          lx = 576; rx = 592; lArm = -1.25; rArm = -1.25;
          if (t > 5.0 && !this.heart) {
            this.heart = true;
            fx(584, 534, 0, -18, 2.0, '#f07c70', 22, 'text', '♥');
          }
        } else { lx = lerp(576, -65, (t - 8.0) / 4.5); rx = lerp(592, 1345, (t - 8.0) / 4.5); lw = t * 7.5; rw = t * 7.5; }
        drawPerson(lx, 642, { outfit: OUTFITS[10], dir: t < 8.0 ? 1 : -1, walk: lw, frontArm: lArm, expr: 'happy', t });
        drawPerson(rx, 642, { outfit: OUTFITS[11], dir: t < 8.0 ? -1 : 1, walk: rw, frontArm: rArm, expr: 'happy', t });
      }
    },
    {
      name: 'high_five', label: 'High-five op het kleed', dur: 11,
      onEnter() { this.popped = false; },
      draw(t) {
        let lx, rx, lw = 0, rw = 0, lb = 0, rb = 0, la = 0, ra = 0;
        if (t < 3.4) { lx = lerp(-55, 560, t / 3.4); rx = lerp(1335, 622, t / 3.4); lw = t * 9; rw = t * 9; }
        else if (t < 5.6) {
          lx = 560; rx = 622;
          const jump = Math.sin(clamp((t - 3.7) / 0.85, 0, 1) * Math.PI);
          lb = jump * 24; rb = jump * 24;
          la = -2.4 * clamp((t - 3.5) / 0.4, 0, 1); ra = -2.4 * clamp((t - 3.5) / 0.4, 0, 1);
          if (t > 4.05 && !this.popped) {
            this.popped = true;
            for (let i = 0; i < 16; i++) fx(591, 528, -45 + Math.random() * 90, -50 + Math.random() * 50, 0.75, '#ffd878', 2.6);
          }
        } else { lx = lerp(560, 1345, (t - 5.6) / 5.4); rx = lerp(622, 1405, (t - 5.6) / 5.4); lw = t * 8.5; rw = t * 8.5; }
        drawPerson(lx, 642, { outfit: OUTFITS[13], dir: t < 3.4 || t >= 5.6 ? 1 : 1, walk: lw, bob: lb || undefined, frontArm: la, expr: 'happy', t });
        drawPerson(rx, 642, { outfit: OUTFITS[15], dir: t < 5.6 ? -1 : 1, walk: rw, bob: rb || undefined, frontArm: ra, expr: 'happy', t });
      }
    },
    {
      name: 'gitaar_serenade', label: 'Gitaarmomentje', dur: 15, outfit: OUTFITS[9],
      draw(t) {
        let x, dir = 1, walk = 0, arm = -0.6;
        if (t < 3.6) { x = lerp(-55, 595, t / 3.6); walk = t * 7.5; }
        else if (t < 11.4) {
          x = 595; arm = -0.75 + Math.sin(t * 9) * 0.14;
          if (Math.random() < 0.055) fx(615 + Math.random() * 14, 565, 10 + Math.random() * 12, -24, 1.5, '#f7d88b', 16, 'text', ['♪', '♫', '♩'][Math.floor(Math.random() * 3)]);
        } else { x = lerp(595, 1350, (t - 11.4) / 3.6); walk = t * 7.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop: 'guitar', glasses: true, t });
      }
    },
    {
      name: 'bezem_veger', label: 'Suiker wegvegen', dur: 13.5, outfit: OUTFITS[7],
      draw(t) {
        let x, dir = -1, walk = 0, arm = -0.35;
        if (t < 3.6) { x = lerp(1340, 960, t / 3.6); walk = t * 7.5; }
        else if (t < 9.5) {
          x = 920 + Math.sin(t * 1.8) * 32; dir = -1;
          arm = -0.35 + Math.sin(t * 6.5) * 0.25;
          if (Math.random() < 0.18) fx(x - 16, 636, -24 + Math.random() * 12, -16 - Math.random() * 12, 0.7, 'rgba(255,250,242,0.75)', 2.4);
        } else { x = lerp(920, 1360, (t - 9.5) / 4.0); dir = 1; walk = t * 7.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop: 'broom', t });
      }
    },
    {
      name: 'boek_lezen_kruk', label: 'Boek lezen bij de haard', dur: 16, outfit: OUTFITS[8],
      draw(t) {
        const ctx = App.ctx;
        let x, dir = 1, walk = 0, sit = false, prop = 'book', arm = -0.7;
        if (t < 3.8) { x = lerp(-55, 315, t / 3.8); walk = t * 7.2; }
        else if (t < 12.2) {
          x = 315; dir = -1; sit = true; arm = -1.05;
          drawStool(ctx, 315, 644);
          if (Math.abs(t - 7.5) < 0.12) fx(300, 560, -8, -12, 0.9, '#f2e8d4', 12, 'text', '~');
        } else { x = lerp(315, -65, (t - 12.2) / 3.8); dir = -1; walk = t * 7.2; }
        drawPerson(x, sit ? 626 : 642, { outfit: this.outfit, dir, walk, sitting: sit, frontArm: arm, prop, glasses: true, t });
      }
    },
    {
      name: 'haard_poken', label: 'Haardvuur oppoken', dur: 12, outfit: OUTFITS[3],
      onEnter() { this.p1 = false; this.p2 = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = -0.5;
        if (t < 3.4) { x = lerp(-55, 224, t / 3.4); walk = t * 7.5; }
        else if (t < 8.4) {
          x = 224; dir = -1; arm = -0.75 + Math.sin(t * 5) * 0.18;
          if (t > 4.6 && !this.p1) { this.p1 = true; room.fireBoost = 2.6; for (let i = 0; i < 12; i++) fx(140, 606, -24 + Math.random() * 48, -55 - Math.random() * 55, 0.95, '#ffcf6b', 2.4); }
          if (t > 6.6 && !this.p2) { this.p2 = true; room.fireBoost = 3.2; for (let i = 0; i < 14; i++) fx(140, 606, -24 + Math.random() * 48, -60 - Math.random() * 60, 1.0, '#ffae4a', 2.6); }
        } else { x = lerp(224, -65, (t - 8.4) / 3.6); dir = -1; walk = t * 7.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop: 'poker', t });
      }
    },
    {
      name: 'tekening_bewonderen', label: 'Schilderij bewonderen', dur: 12, outfit: OUTFITS[6],
      onEnter() { this.hm = false; },
      draw(t) {
        let x, dir = -1, walk = 0, lean = 0;
        if (t < 3.6) { x = lerp(1340, 1085, t / 3.6); walk = t * 7.5; }
        else if (t < 8.4) {
          x = 1085; dir = 1; lean = -0.1 + Math.sin(t * 2) * 0.05;
          if (t > 5.4 && !this.hm) { this.hm = true; fx(1090, 535, 0, -14, 1.4, '#f5d99e', 14, 'text', 'hm!'); }
        } else { x = lerp(1085, 1360, (t - 8.4) / 3.6); dir = 1; walk = t * 7.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, glasses: true, t });
      }
    },
    {
      name: 'oliebol_jongleur', label: 'Oliebollen-jongleur!', dur: 13.5, outfit: OUTFITS[0],
      draw(t) {
        const ctx = App.ctx;
        let x, dir = 1, walk = 0, fArm = 0, bArm = 0;
        if (t < 3.2) { x = lerp(-55, 595, t / 3.2); walk = t * 8; }
        else if (t < 9.8) {
          x = 595; fArm = -1.2 + Math.sin(t * 10) * 0.3; bArm = -1.2 - Math.sin(t * 10) * 0.3;
          // Three oliebollen juggling in a neat figure-arc!
          for (let i = 0; i < 3; i++) {
            const ph = (t * 2.4 + i / 3) % 1;
            const ox = 572 + ph * 46 * (i % 2 === 0 ? 1 : -1) + (i % 2 === 0 ? 0 : 46);
            const oy = 576 - Math.sin(ph * Math.PI) * 62;
            ctx.fillStyle = '#9e5a22'; ctx.beginPath(); ctx.arc(ox, oy, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(255,253,246,0.85)'; ctx.beginPath(); ctx.arc(ox, oy - 3, 4.2, Math.PI, 0); ctx.fill();
          }
        } else { x = lerp(595, 1350, (t - 9.8) / 3.7); walk = t * 8.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: fArm, backArm: bArm, partyHat: true, expr: 'happy', t });
      }
    },
    {
      name: 'schaal_inspectie', label: 'Schaal inspecteren', dur: 11.5, outfit: OUTFITS[8],
      onEnter() { this.dots = false; },
      draw(t) {
        let x, dir = -1, walk = 0, expr = 'meh', arm = 0, prop = null;
        if (t < 3.4) { x = lerp(1340, 892, t / 3.4); walk = t * 7.8; }
        else if (t < 7.8) {
          x = 892; dir = 1; arm = -0.9;
          if (t > 4.6 && !this.dots) { this.dots = true; fx(898, 535, 0, -14, 1.5, '#f2d9a0', 18, 'text', '...'); }
          if (t > 6.2) prop = 'napkin';
        } else { x = lerp(892, -60, (t - 7.8) / 3.7); walk = t * 7.5; dir = -1; prop = 'napkin'; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, expr, frontArm: arm, prop, t });
      }
    },
    {
      name: 'kaars_puff_rook', label: 'Vonkje wegblazen', dur: 11.5, outfit: OUTFITS[5],
      onEnter() { this.blew = false; },
      draw(t) {
        let x, dir = 1, walk = 0, lean = 0, expr = 'happy';
        if (t < 3.2) { x = lerp(-55, 224, t / 3.2); walk = t * 7.8; }
        else if (t < 7.4) {
          x = 224; dir = -1; lean = t > 4.4 && t < 5.6 ? 0.22 : 0;
          if (t > 4.8 && !this.blew) {
            this.blew = true;
            for (let i = 0; i < 16; i++) fx(202, 566, -32 - Math.random() * 44, -22 + Math.random() * 20, 1.3, 'rgba(235,235,240,0.72)', 4 + Math.random() * 3);
            fx(228, 536, 6, -16, 1.1, '#ffe4a8', 14, 'text', 'oef!');
            expr = 'surprised';
          }
        } else { x = lerp(224, -65, (t - 7.4) / 4.1); dir = -1; walk = t * 8; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, expr, t });
      }
    },
    {
      name: 'twee_hondjes_snuffelen', label: 'Twee hondjes snuffelen', dur: 12.5,
      draw(t) {
        let lx, rx, ld = 1, rd = -1, lw = t * 14, rw = t * 14;
        if (t < 4.0) { lx = lerp(-45, 560, t / 4.0); rx = lerp(1325, 616, t / 4.0); }
        else if (t < 7.2) { lx = 560; rx = 616; lw = 0; rw = 0; if (Math.random() < 0.025) fx(588, 610, 0, -14, 1.0, '#f29086', 14, 'text', '♥'); }
        else { lx = lerp(560, -55, (t - 7.2) / 5.3); rx = lerp(616, 1345, (t - 7.2) / 5.3); ld = -1; rd = 1; }
        drawDog(lx, 646, { dir: ld, walk: lw, coatColor: '#70492f', earColor: '#4d2f1c', t });
        drawDog(rx, 646, { dir: rd, walk: rw, coatColor: '#363230', earColor: '#1f1c1b', t });
      }
    },
    {
      name: 'kat_schoenendoos', label: 'Kat in doos', dur: 15,
      draw(t) {
        const ctx = App.ctx;
        const bx = 580, by = 646;
        // Cardboard box rests during the middle of scene
        if (t < 13.8) drawCardboardBox(ctx, bx, by, 44, 28);
        if (t < 3.2) drawCat(lerp(-40, 560, t / 3.2), 646, { dir: 1, walk: t * 12, t });
        else if (t < 4.0) drawCat(lerp(560, bx, (t - 3.2) / 0.8), 646, { dir: 1, jumpY: Math.sin(((t - 3.2) / 0.8) * Math.PI) * 34, t });
        else if (t < 10.6) {
          // Peek head out twice!
          const peek = (t > 5.0 && t < 6.8) || (t > 8.0 && t < 9.8);
          if (peek) {
            drawCat(bx, by - 25, { headOnly: true, noShadow: true, dir: 1, t });
            // Re-draw box front lip over chin so it sits inside!
            ctx.fillStyle = '#b98957'; ctx.fillRect(bx - 21, by - 26, 42, 8);
          }
        } else if (t < 11.4) drawCat(lerp(bx, 625, (t - 10.6) / 0.8), 646, { dir: 1, jumpY: Math.sin(((t - 10.6) / 0.8) * Math.PI) * 34, t });
        else drawCat(lerp(625, 1340, (t - 11.4) / 3.6), 646, { dir: 1, walk: t * 13, t });
      }
    },
    {
      name: 'selfie_duo', label: 'Samen een selfie!', dur: 11.5,
      onEnter() { this.flashed = false; },
      draw(t) {
        let lx, rx, lw = 0, rw = 0, lArm = 0, prop = null;
        if (t < 3.4) { lx = lerp(-55, 576, t / 3.4); rx = lerp(1335, 616, t / 3.4); lw = t * 8; rw = t * 8; }
        else if (t < 7.6) {
          lx = 576; rx = 616; lArm = -1.6; prop = 'phone';
          if (t > 5.2 && !this.flashed) { this.flashed = true; room.photoFlash = 0.25; fx(596, 535, 0, -14, 1.0, '#fff2c4', 14, 'text', 'klak!'); }
        } else { lx = lerp(576, -65, (t - 7.6) / 3.9); rx = lerp(616, 1345, (t - 7.6) / 3.9); lw = t * 8; rw = t * 8; }
        drawPerson(lx, 642, { outfit: OUTFITS[14], dir: t < 7.6 ? 1 : -1, walk: lw, frontArm: lArm, prop, expr: 'happy', t });
        drawPerson(rx, 642, { outfit: OUTFITS[3], dir: t < 7.6 ? -1 : 1, walk: rw, expr: 'happy', t });
      }
    },
    {
      name: 'kaneel_geur', label: 'Heerlijk, kaneelgeur!', dur: 12, outfit: OUTFITS[1],
      onEnter() { this.mmm = false; },
      draw(t) {
        let x, dir = 1, walk = 0, lean = 0, expr = 'happy';
        if (t < 3.4) { x = lerp(-55, 815, t / 3.4); walk = t * 7.8; }
        else if (t < 8.4) {
          x = 815; lean = 0.16;
          if (Math.random() < 0.2) fx(930 + (Math.random() - 0.5) * 20, 560, -16, -22, 1.4, 'rgba(255,222,165,0.55)', 4.5);
          if (t > 5.4 && !this.mmm) { this.mmm = true; fx(810, 535, 0, -14, 1.4, '#ffd98f', 15, 'text', 'mmm…'); }
        } else { x = lerp(815, -65, (t - 8.4) / 3.6); dir = -1; walk = t * 7.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, expr, t });
      }
    },
    {
      name: 'feest_popper', label: 'Mini confetti-plop!', dur: 11.5, outfit: OUTFITS[9],
      onEnter() { this.popped = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = -0.5;
        if (t < 3.4) { x = lerp(-55, 590, t / 3.4); walk = t * 8; }
        else if (t < 7.8) {
          x = 590; arm = -1.35;
          if (t > 4.9 && !this.popped) {
            this.popped = true;
            const cols = ['#ffd670', '#e87848', '#f5e8c4', '#72c98e', '#a9c7f5'];
            for (let i = 0; i < 20; i++) {
              fx(614, 562, 10 + Math.random() * 68, -75 - Math.random() * 65, 2.0, cols[i % cols.length], 3.5, 'rect');
            }
            fx(615, 526, 8, -16, 1.0, '#ffe696', 15, 'text', 'plop!');
          }
        } else { x = lerp(590, 1345, (t - 7.8) / 3.7); walk = t * 8.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop: 'popper', partyHat: true, expr: 'happy', t });
      }
    },
    {
      name: 'lp_wisselen', label: 'Plaatje opzetten', dur: 15, outfit: OUTFITS[6],
      onEnter() { this.swapped = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = -0.3, bob;
        if (t < 4.0) { x = lerp(-55, 456, t / 4.0); walk = t * 7.2; }
        else if (t < 11.2) {
          x = 456; dir = 1;
          arm = t < 6.4 ? -0.95 + Math.sin(t * 4) * 0.14 : -0.35;
          bob = t >= 6.4 ? Math.abs(Math.sin(t * 5.2)) * 2.2 : 0;
          if (t > 6.4 && !this.swapped) { this.swapped = true; room.musicPulse = 18; }
          if (t > 6.8 && Math.random() < 0.04) fx(448 + Math.random() * 14, 502, -4 + Math.random() * 10, -18, 1.8, '#ffe092', 13, 'text', Math.random() < 0.5 ? '♪' : '♫');
        } else { x = lerp(456, -65, (t - 11.2) / 3.8); dir = -1; walk = t * 7.4; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, bob, frontArm: arm, expr: 'happy', t });
      }
    },
    {
      name: 'boekenkast_snuffelen', label: 'Boekenkast bekijken', dur: 15.5, outfit: OUTFITS[8],
      draw(t) {
        let x, dir = -1, walk = 0, arm = -0.25, prop;
        if (t < 4.2) { x = lerp(1335, 312, t / 4.2); walk = t * 7.2; }
        else if (t < 11.5) {
          x = 312; dir = -1;
          if (t < 6.0) arm = -1.25;
          else if (t < 9.5) { prop = 'book'; arm = -0.82; }
          else arm = -1.2;
        } else { x = lerp(312, 1345, (t - 11.5) / 4.0); dir = 1; walk = t * 7.2; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop, glasses: true, t });
      }
    },
    {
      name: 'champagne_schenken', label: 'Champagne inschenken', dur: 13.5, outfit: OUTFITS[4],
      onEnter() { this.poured = false; },
      draw(t) {
        let x, dir = 1, walk = 0, arm = -0.5, prop;
        if (t < 4.0) { x = lerp(-55, 954, t / 4.0); walk = t * 7.5; }
        else if (t < 9.6) {
          x = 954; dir = 1;
          if (t > 5.0 && t < 8.4) {
            arm = -1.1 + Math.sin(t * 5) * 0.08;
            if (!this.poured) { this.poured = true; room.champagneFizz = 10; }
            if (Math.random() < 0.25) fx(980 + (Math.random() - 0.5) * 14, 558, -4 + Math.random() * 8, -24 - Math.random() * 14, 0.9, '#fff0b8', 2);
          } else arm = -0.55;
        } else { x = lerp(954, 1340, (t - 9.6) / 3.9); walk = t * 7.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, prop, expr: 'happy', t });
      }
    },
    {
      name: 'krans_rechthangen', label: 'Krans recht hangen', dur: 13.5, outfit: OUTFITS[3],
      onEnter() { room.wreathTilt = 0.14; this.fixed = false; },
      draw(t) {
        let x, dir = -1, walk = 0, arm = 0, expr;
        if (t < 4.2) { x = lerp(1335, 212, t / 4.2); walk = t * 7.8; }
        else if (t < 9.4) {
          x = 212; dir = -1;
          if (t > 5.0 && t < 7.2) {
            arm = -1.85;
            if (t > 6.2 && !this.fixed) { this.fixed = true; room.wreathTilt = 0; fx(165, 360, 4, -14, 1.1, '#ffe696', 12, 'text', '✓'); }
          } else { arm = -0.2; expr = 'happy'; }
        } else { x = lerp(212, 1340, (t - 9.4) / 4.1); dir = 1; walk = t * 7.5; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, expr, t });
      }
    },
    {
      name: 'kaartje_bekijken', label: '2026-kaartje bewonderen', dur: 13, outfit: OUTFITS[2],
      onEnter() { this.smiled = false; },
      draw(t) {
        let x, dir = 1, walk = 0, lean = 0, expr = 'happy';
        if (t < 3.8) { x = lerp(-55, 1085, t / 3.8); walk = t * 7.6; }
        else if (t < 9.2) {
          x = 1085; lean = -0.06;
          if (t > 5.8 && !this.smiled) { this.smiled = true; fx(1148, 250, 0, -14, 1.4, '#ffd98f', 12, 'text', '♥'); }
        } else { x = lerp(1085, -60, (t - 9.2) / 3.8); dir = -1; walk = t * 7.6; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, expr, glasses: true, t });
      }
    },
    {
      name: 'haardhout_halen', label: 'Blokje uit de mand halen', dur: 14, outfit: OUTFITS[1],
      onEnter() { this.dropped = false; },
      draw(t) {
        let x, dir = 1, walk = 0, prop, arm = 0, lean = 0;
        if (t < 3.2) { x = lerp(-55, 58, t / 3.2); walk = t * 7.6; }
        else if (t < 5.0) { x = 58; dir = -1; lean = 0.25; prop = 'log'; arm = -0.5; }
        else if (t < 7.2) { x = lerp(58, 178, (t - 5.0) / 2.2); dir = 1; walk = t * 6.5; prop = 'log'; arm = -0.8; }
        else if (t < 10.0) {
          x = 178; dir = -1; lean = 0.16; arm = -0.9;
          if (t > 7.8 && !this.dropped) { this.dropped = true; room.fireBoost = 1.6; }
        } else { x = lerp(178, 1345, (t - 10.0) / 4.0); dir = 1; walk = t * 7.4; }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, lean, frontArm: arm, prop, t });
      }
    },
    {
      name: 'prinsesje_wandeling', label: 'Prinsesje met toverstaf', dur: 16.5,
      draw(t) {
        const x = lerp(-55, 1335, t / 16.5);
        const hop = Math.abs(Math.sin(t * 7.2)) * 5;
        if (App.drawPrincess) App.drawPrincess(x, 642, { dir: 1, walk: t * 7.2, bob: hop, scale: 0.84, t });
        if (Math.random() < 0.25) fx(x + 12 + Math.random() * 14, 594 - hop + (Math.random() - 0.5) * 14, -12, -10 + Math.random() * 14, 1.1, Math.random() < 0.5 ? '#ffe896' : '#f5b8d0', 2.2);
      }
    },
    {
      name: 'peuter_ballon', label: 'Kleintje laat ballon vliegen', dur: 17, outfit: OUTFITS[0],
      draw(t) {
        let x, dir = 1, walk = t * 7.5, arm = -1.2;
        if (t < 6.0) {
          x = lerp(-45, 510, t / 6.0);
          if (App.drawBalloon) App.drawBalloon(x + 14, 540 + Math.sin(t * 3) * 4, '#d9534f', 48, Math.sin(t * 2) * 0.08);
        } else if (t < 11.5) {
          x = 510; walk = 0; arm = -2.0 + Math.sin(t * 8) * 0.25;
          const up = (t - 6.0) / 5.5;
          const by = lerp(540, -50, up);
          const bx = 524 + Math.sin(up * 5) * 26;
          if (App.drawBalloon) App.drawBalloon(bx, by, '#d9534f', 48, Math.sin(t * 3) * 0.14);
        } else {
          x = lerp(510, 1335, (t - 11.5) / 5.5); arm = -0.3;
        }
        drawPerson(x, 642, { outfit: this.outfit, dir, walk, frontArm: arm, scale: 0.72, expr: 'happy', t });
      }
    },
    {
      name: 'mini_stoomtrein', label: 'Speelgoedtreintje langs vloer', dur: 18,
      draw(t) {
        const x = lerp(-60, 1440, t / 18);
        if (App.drawToyTrain) App.drawToyTrain(x, 644, t);
        if (Math.random() < 0.3) fx(x + 8, 598, -14 + Math.random() * 8, -20 - Math.random() * 14, 1.3, 'rgba(255,248,236,0.6)', 5.5);
      }
    },
    {
      name: 'dino_stapper', label: 'Lieve kleine dino op bezoek', dur: 16.5,
      onEnter() { this.sneezed = false; },
      draw(t) {
        let x, dir = 1, walk = t * 6.4;
        if (t < 6.5) x = lerp(-55, 585, t / 6.5);
        else if (t < 10.2) {
          x = 585; walk = 0;
          if (t > 7.6 && !this.sneezed) {
            this.sneezed = true;
            for (let i = 0; i < 10; i++) fx(608, 604, 16 + Math.random() * 28, -24 + Math.random() * 22, 0.9, '#ffe696', 2.4);
            fx(612, 578, 8, -16, 1.2, '#ffe696', 12, 'text', 'hatsjoef!');
          }
        } else x = lerp(585, 1340, (t - 10.2) / 6.3);
        if (App.drawDino) App.drawDino(x, 644, { dir, walk, scale: 1.05, scarf: true });
      }
    },
    {
      name: 'eenhoorn_droom', label: 'Eenhoorntje met glitters', dur: 15.5,
      draw(t) {
        const x = lerp(1340, -60, t / 15.5);
        if (App.drawUnicorn) App.drawUnicorn(x, 644, { dir: -1, walk: t * 8.2, scale: 1.05 });
        if (Math.random() < 0.35) {
          const cols = ['#f5a8c4', '#ffe594', '#a8e2f5', '#fff8e6'];
          fx(x + 28, 616 + (Math.random() - 0.5) * 18, 12, -10 - Math.random() * 12, 1.1, cols[Math.floor(Math.random() * cols.length)], 2.3);
        }
      }
    },
    {
      name: 'speelgoed_auto', label: 'Rode trapauto zoemt langs', dur: 12.5,
      draw(t) {
        const x = lerp(-60, 1345, t / 12.5);
        if (App.drawToyCar) App.drawToyCar(x, 644, t, 1);
        if (Math.random() < 0.25) fx(x - 28, 636, -18, -8 - Math.random() * 8, 0.7, 'rgba(255,244,224,0.45)', 3.2);
      }
    },
    {
      name: 'piraat_schatkaart', label: 'Kleine piraat op schattenjacht', dur: 16,
      draw(t) {
        let x, dir = 1, walk = t * 7.0, lookUp = false;
        if (t < 6.0) x = lerp(-50, 995, t / 6.0);
        else if (t < 10.6) { x = 995; walk = 0; lookUp = true; }
        else { x = lerp(995, -55, (t - 10.6) / 5.4); dir = -1; }
        if (App.drawPirateKid) App.drawPirateKid(x, 642, { dir, walk, lookUp, scale: 0.78 });
      }
    },
    {
      name: 'konijn_huppel', label: 'Wit konijntje huppelt langs', dur: 15,
      draw(t) {
        let x, dir = 1, hop = 0;
        if (t < 5.5) { x = lerp(-40, 390, t / 5.5); hop = Math.abs(Math.sin(t * 7)) * 12; }
        else if (t < 9.5) { x = 390; hop = 0; }
        else { x = lerp(390, 1330, (t - 9.5) / 5.5); hop = Math.abs(Math.sin(t * 7)) * 12; }
        if (App.drawBunny) App.drawBunny(x, 644, { dir, hop, t });
      }
    },
    {
      name: 'ridder_stokpaard', label: 'Kleine ridder op stokpaard', dur: 14,
      draw(t) {
        const x = lerp(1340, -60, t / 14);
        if (App.drawKnightKid) App.drawKnightKid(x, 642, { dir: -1, walk: t * 9.5, scale: 0.8 });
      }
    }
  ];

  // ==================== LONG-STAY RESIDENT SCENES ("Living Painting") ====================
  // These guests & pets settle peacefully into the room for 5–14 minutes!
  App.RESIDENT_SCENES = [
    {
      name: 'res_stoel_lezer', label: 'Lezer in de fauteuil (7 min)', layer: 'chair', dur: 420, outfit: OUTFITS[8],
      draw(t) {
        const sitStart = 7, sitEnd = 412;
        if (t < sitStart) {
          const x = lerp(-45, 708, t / sitStart);
          drawPerson(x, 608, { outfit: this.outfit, dir: 1, walk: t * 6.2, frontArm: -0.65, prop: 'book', glasses: true, scale: 0.92, t });
        } else if (t < sitEnd) {
          const lt = t - sitStart;
          const sip = (lt % 34) > 28 && (lt % 34) < 31.5;
          const arm = sip ? -1.45 : -0.82 + Math.sin(lt * 0.45) * 0.04;
          const prop = sip ? 'mug' : 'book';
          const blink = Math.sin(lt * 0.9) > 0.96;
          drawPerson(708, 602, { outfit: this.outfit, dir: -1, sitting: true, frontArm: arm, prop, glasses: true, blink, scale: 0.92, t });
          if (Math.random() < 0.005 && !sip) fx(694, 540, -6, -12, 1.3, 'rgba(255,244,216,0.55)', 10, 'text', '…');
        } else {
          const p = (t - sitEnd) / 8;
          drawPerson(lerp(708, 1335, p), 608, { outfit: this.outfit, dir: 1, walk: t * 6.4, frontArm: -0.5, prop: 'book', glasses: true, scale: 0.92, t });
        }
      }
    },
    {
      name: 'res_stoel_dutje', label: 'Dutje in de fauteuil (8 min)', layer: 'chair', dur: 480, outfit: OUTFITS[1],
      draw(t) {
        const sitStart = 6.5, wakeAt = 466, leaveAt = 472;
        if (t < sitStart) {
          drawPerson(lerp(1335, 708, t / sitStart), 608, { outfit: this.outfit, dir: -1, walk: t * 6.0, scale: 0.92, t });
        } else if (t < wakeAt) {
          const nod = 0.08 + Math.sin(t * 0.72) * 0.05;
          drawPerson(708, 602, { outfit: this.outfit, dir: -1, sitting: true, lean: nod, blink: true, frontArm: -0.35, scale: 0.92, t });
          if (Math.random() < 0.012) fx(698, 520, -4, -14, 2.2, 'rgba(255,235,190,0.68)', 11, 'text', Math.random() < 0.5 ? 'z' : 'Z');
        } else if (t < leaveAt) {
          drawPerson(708, 602, { outfit: this.outfit, dir: -1, sitting: true, lean: -0.05, expr: 'surprised', frontArm: -1.1, scale: 0.92, t });
        } else {
          drawPerson(lerp(708, -50, (t - leaveAt) / 8), 608, { outfit: this.outfit, dir: -1, walk: t * 6.6, scale: 0.92, t });
        }
      }
    },
    {
      name: 'res_stoel_kat_schoot', label: 'Fauteuil met kat op schoot (9 min)', layer: 'chair', dur: 540, outfit: OUTFITS[4],
      onEnter() {
        const pals = [['#d97834', '#9e4c18'], ['#7b808a', '#4f545e'], ['#e0c7a4', '#b08f64'], ['#3a3c44', '#222328']];
        this.catPal = pals[Math.floor(Math.random() * pals.length)];
      },
      draw(t) {
        const sitStart = 7, sitEnd = 532;
        const cp = this.catPal || ['#d97834', '#9e4c18'];
        if (t < sitStart) {
          drawPerson(lerp(-45, 708, t / sitStart), 608, { outfit: this.outfit, dir: 1, walk: t * 6.0, scale: 0.92, t });
        } else if (t < sitEnd) {
          const stroke = -0.62 + Math.sin(t * 1.2) * 0.08;
          drawPerson(708, 602, { outfit: this.outfit, dir: -1, sitting: true, frontArm: stroke, expr: 'happy', scale: 0.92, t });
          drawCat(694, 584, { dir: 1, sleep: true, noShadow: true, coatColor: cp[0], stripeColor: cp[1], t });
          if (Math.random() < 0.006) fx(694, 560, 0, -12, 1.5, 'rgba(255,196,170,0.65)', 10, 'text', '♥');
        } else {
          drawPerson(lerp(708, 1335, (t - sitEnd) / 8), 608, { outfit: this.outfit, dir: 1, walk: t * 6.2, scale: 0.92, t });
        }
      }
    },
    {
      name: 'res_kat_kussentje', label: 'Kat slaapt op kussentje (10 min)', layer: 'front', dur: 600,
      onEnter() {
        const pals = [['#d97834', '#9e4c18'], ['#3a3c44', '#222328'], ['#7d828c', '#4f545e'], ['#e5cca6', '#b89468']];
        this.catPal = pals[Math.floor(Math.random() * pals.length)];
      },
      draw(t) {
        const cp = this.catPal || ['#d97834', '#9e4c18'];
        if (t < 6) {
          drawCat(lerp(560, 274, t / 6), lerp(642, 606, t / 6), { dir: -1, walk: t * 10, coatColor: cp[0], stripeColor: cp[1], t });
        } else if (t < 592) {
          drawCat(274, 606, { dir: 1, sleep: true, noShadow: true, coatColor: cp[0], stripeColor: cp[1], t });
          if (Math.random() < 0.01) fx(282, 584, 3, -12, 2.0, 'rgba(255,228,176,0.58)', 10, 'text', 'z');
        } else {
          drawCat(lerp(274, -40, (t - 592) / 8), lerp(606, 642, (t - 592) / 8), { dir: -1, walk: t * 10, coatColor: cp[0], stripeColor: cp[1], t });
        }
      }
    },
    {
      name: 'res_hond_kleed', label: 'Hond doet dutje op kleed (10 min)', layer: 'front', dur: 600,
      onEnter() {
        const pals = [['#70492f', '#4d2f1c'], ['#b88a56', '#855f38'], ['#3e3a38', '#23201e']];
        this.dogPal = pals[Math.floor(Math.random() * pals.length)];
      },
      draw(t) {
        const dp = this.dogPal || ['#70492f', '#4d2f1c'];
        if (t < 5.5) {
          drawDog(lerp(-40, 470, t / 5.5), 638, { dir: 1, walk: t * 11, coatColor: dp[0], earColor: dp[1], t });
        } else if (t < 8.5) {
          drawDog(470, 638, { dir: Math.sin(t * 5) > 0 ? 1 : -1, walk: t * 10, coatColor: dp[0], earColor: dp[1], t });
        } else if (t < 592) {
          if (App.drawSleepingDog) App.drawSleepingDog(470, 636, t, dp[0], dp[1]);
          if (Math.random() < 0.009) fx(484, 616, 4, -12, 1.8, 'rgba(255,232,182,0.58)', 10, 'text', 'z');
        } else {
          drawDog(lerp(470, 1330, (t - 592) / 8), 638, { dir: 1, walk: t * 11, coatColor: dp[0], earColor: dp[1], t });
        }
      }
    },
    {
      name: 'res_raam_kijker', label: 'Sneeuw kijken bij raam (5 min)', layer: 'chair', dur: 300, outfit: OUTFITS[2],
      draw(t) {
        if (t < 6.5) {
          drawPerson(lerp(-45, 594, t / 6.5), 602, { outfit: this.outfit, dir: 1, walk: t * 6.0, prop: 'mug', frontArm: -0.65, scale: 0.9, t });
        } else if (t < 292) {
          const sway = Math.sin(t * 0.65) * 0.025;
          const sip = (t % 28) > 22 && (t % 28) < 25.5;
          drawPerson(594, 602, { outfit: this.outfit, dir: 1, lean: sway, prop: 'mug', frontArm: sip ? -1.45 : -0.6, scale: 0.9, t });
        } else {
          drawPerson(lerp(594, 1335, (t - 292) / 8), 602, { outfit: this.outfit, dir: 1, walk: t * 6.0, prop: 'mug', frontArm: -0.65, scale: 0.9, t });
        }
      }
    },
    {
      name: 'res_vinyl_luisteren', label: 'Plaatje luisteren (6 min)', layer: 'chair', dur: 360, outfit: OUTFITS[9],
      onEnter() { room.musicPulse = 240; },
      draw(t) {
        if (t < 5.5) {
          drawPerson(lerp(-45, 540, t / 5.5), 606, { outfit: this.outfit, dir: 1, walk: t * 6.2, scale: 0.9, t });
        } else if (t < 352) {
          const bob = Math.abs(Math.sin(t * 3.1)) * 2.0;
          drawPerson(540, 606, { outfit: this.outfit, dir: -1, bob, expr: 'happy', frontArm: -0.35 + Math.sin(t * 3.1) * 0.12, scale: 0.9, t });
        } else {
          drawPerson(lerp(540, -45, (t - 352) / 8), 606, { outfit: this.outfit, dir: -1, walk: t * 6.2, scale: 0.9, t });
        }
      }
    },
    {
      name: 'res_gitaar_hoekje', label: 'Akoestisch momentje (6 min)', layer: 'chair', dur: 360, outfit: OUTFITS[6],
      draw(t) {
        if (t < 6.0) {
          drawPerson(lerp(1335, 344, t / 6.0), 604, { outfit: this.outfit, dir: -1, walk: t * 6.2, prop: 'guitar', scale: 0.9, t });
        } else if (t < 352) {
          const strum = -0.58 + Math.sin(t * 4.1) * 0.14;
          drawPerson(344, 604, { outfit: this.outfit, dir: 1, frontArm: strum, prop: 'guitar', glasses: true, expr: 'happy', scale: 0.9, t });
          if (Math.random() < 0.012) fx(360 + Math.random() * 14, 546, 5, -18, 1.8, '#ffe696', 12, 'text', Math.random() < 0.5 ? '♪' : '♫');
        } else {
          drawPerson(lerp(344, 1335, (t - 352) / 8), 604, { outfit: this.outfit, dir: 1, walk: t * 6.2, prop: 'guitar', scale: 0.9, t });
        }
      }
    },
    // --- 10 GLOEDNIEUWE RUSTIGE LONG-STAY SCÈNES (7–14 MINUTEN) ---
    {
      name: 'res_stoel_breier', label: 'Breien in de fauteuil (9 min)', layer: 'chair', dur: 540, outfit: OUTFITS[12],
      draw(t) {
        const ctx = App.ctx;
        if (t < 7) {
          drawPerson(lerp(-45, 708, t / 7), 608, { outfit: this.outfit, dir: 1, walk: t * 6, glasses: true, scale: 0.92, t });
        } else if (t < 532) {
          const lt = t - 7;
          const kn = Math.sin(lt * 3.8) * 0.07;
          drawPerson(708, 602, { outfit: this.outfit, dir: -1, sitting: true, frontArm: -0.78 + kn, backArm: -0.72 - kn, glasses: true, expr: 'happy', scale: 0.92, t });
          // Growing knitted scarf draping gently toward the floor!
          const len = Math.min(28, 6 + (lt / 500) * 22);
          ctx.fillStyle = '#c45e4b';
          ctx.fillRect(686, 576, 10, len);
          ctx.fillStyle = '#ebd088';
          for (let sy = 580; sy < 576 + len - 2; sy += 6) ctx.fillRect(686, sy, 10, 2);
          // Delicate wooden knitting needles
          ctx.strokeStyle = '#d9b589'; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(682, 574 + kn * 10); ctx.lineTo(698, 566 - kn * 10);
          ctx.moveTo(698, 574 - kn * 10); ctx.lineTo(682, 566 + kn * 10);
          ctx.stroke();
        } else {
          drawPerson(lerp(708, 1335, (t - 532) / 8), 608, { outfit: this.outfit, dir: 1, walk: t * 6, glasses: true, scale: 0.92, t });
        }
      }
    },
    {
      name: 'res_poes_kleed_slaap', label: 'Poes slaapt op grote kleed (12 min)', layer: 'front', dur: 720,
      onEnter() {
        const pals = [['#7d828c', '#4f545e'], ['#d97834', '#9e4c18'], ['#e5cca6', '#b89468'], ['#3a3c44', '#222328']];
        this.catPal = pals[Math.floor(Math.random() * pals.length)];
      },
      draw(t) {
        const cp = this.catPal || ['#7d828c', '#4f545e'];
        if (t < 7) {
          drawCat(lerp(1320, 565, t / 7), 648, { dir: -1, walk: t * 10, coatColor: cp[0], stripeColor: cp[1], t });
        } else if (t < 712) {
          drawCat(565, 648, { dir: 1, sleep: true, coatColor: cp[0], stripeColor: cp[1], t });
          if (Math.random() < 0.008) fx(576, 626, 3, -12, 2.0, 'rgba(255,228,176,0.58)', 10, 'text', 'z');
        } else {
          drawCat(lerp(565, -45, (t - 712) / 8), 648, { dir: -1, walk: t * 10, coatColor: cp[0], stripeColor: cp[1], t });
        }
      }
    },
    {
      name: 'res_hond_haard_mand', label: 'Hond warmt op bij de haard (11 min)', layer: 'front', dur: 660,
      draw(t) {
        if (t < 6) {
          drawDog(lerp(1320, 340, t / 6), 640, { dir: -1, walk: t * 10.5, coatColor: '#b88a56', earColor: '#855f38', t });
        } else if (t < 652) {
          if (App.drawSleepingDog) App.drawSleepingDog(340, 640, t, '#b88a56', '#855f38');
          if (Math.random() < 0.008) fx(354, 620, 4, -12, 1.8, 'rgba(255,228,180,0.55)', 10, 'text', 'z');
        } else {
          drawDog(lerp(340, 1330, (t - 652) / 8), 640, { dir: 1, walk: t * 10.5, coatColor: '#b88a56', earColor: '#855f38', t });
        }
      }
    },
    {
      name: 'res_peuter_treinbaan', label: 'Peuter bouwt blokkentoren (8 min)', layer: 'front', dur: 480,
      draw(t) {
        const ctx = App.ctx;
        if (!App.drawSittingChild) return;
        const nBlocks = Math.min(5, 1 + Math.floor((t / 360) * 5));
        const bx = 626, by = 648;
        const bCols = ['#c9554a', '#4d7aa8', '#e5b85c', '#588f64', '#9c66a8'];
        App.drawSittingChild(596, 650, { dir: 1, coat: '#4c7a6b', hat: '#d97a4a', arm: Math.sin(t * 0.9) * 0.16, t });
        for (let i = 0; i < nBlocks; i++) {
          ctx.fillStyle = bCols[i % bCols.length];
          ctx.fillRect(bx - 7 + (i % 2) * 1.2, by - (i + 1) * 9, 14, 9);
        }
      }
    },
    {
      name: 'res_twee_bordspel', label: 'Rustig bordspel op kleed (10 min)', layer: 'front', dur: 600,
      onEnter() {
        const list = App.OUTFITS || OUTFITS;
        this.o1 = list[Math.floor(Math.random() * list.length)];
        this.o2 = list[Math.floor(Math.random() * list.length)];
      },
      draw(t) {
        const ctx = App.ctx;
        const o1 = this.o1 || OUTFITS[3], o2 = this.o2 || OUTFITS[7];
        // Tiny wooden board game resting between them
        drawStool(ctx, 592, 654);
        ctx.fillStyle = '#e8d8ba'; ctx.fillRect(576, 625, 32, 5);
        const move = Math.floor(t / 45) % 4;
        ctx.fillStyle = '#c43e36'; ctx.fillRect(580 + move * 4, 621, 3, 5);
        ctx.fillStyle = '#3c6e8f'; ctx.fillRect(602 - move * 3, 621, 3, 5);
        const rArm1 = (t % 45) > 40 ? -0.95 : -0.62;
        const rArm2 = ((t + 22) % 45) > 40 ? -0.95 : -0.62;
        drawPerson(544, 654, { outfit: o1, dir: 1, sitting: true, scale: 0.78, frontArm: rArm1, t });
        drawPerson(640, 654, { outfit: o2, dir: -1, sitting: true, scale: 0.78, frontArm: rArm2, t });
      }
    },
    {
      name: 'res_stoel_thee_dagboek', label: 'Dagboek schrijven in fauteuil (9 min)', layer: 'chair', dur: 540, outfit: OUTFITS[6],
      draw(t) {
        if (t < 7) {
          drawPerson(lerp(1335, 708, t / 7), 608, { outfit: this.outfit, dir: -1, walk: t * 6, prop: 'book', scale: 0.92, t });
        } else if (t < 532) {
          const lt = t - 7;
          const writing = Math.sin(lt * 5.2) * 0.05;
          drawPerson(708, 602, { outfit: this.outfit, dir: -1, sitting: true, frontArm: -0.9 + writing, prop: 'book', glasses: true, scale: 0.92, t });
        } else {
          drawPerson(lerp(708, -45, (t - 532) / 8), 608, { outfit: this.outfit, dir: -1, walk: t * 6, prop: 'book', scale: 0.92, t });
        }
      }
    },
    {
      name: 'res_kat_vensterbank', label: 'Poes kijkt op vensterbank (10 min)', layer: 'front', dur: 600,
      onEnter() {
        const pals = [['#3a3c44', '#222328'], ['#d97834', '#9e4c18'], ['#e5cca6', '#b89468'], ['#7d828c', '#4f545e']];
        this.catPal = pals[Math.floor(Math.random() * pals.length)];
      },
      draw(t) {
        const ctx = App.ctx;
        const cp = this.catPal || ['#3a3c44', '#222328'];
        const alpha = t < 2 ? t / 2 : t > 596 ? (600 - t) / 4 : 1;
        ctx.save(); ctx.globalAlpha = clamp(alpha, 0, 1);
        // Sitting silhouette cat peacefully watching snow fall outside the window
        ctx.translate(648, 478);
        ctx.fillStyle = cp[0];
        ctx.beginPath(); ctx.ellipse(0, -11, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -25, 7, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-6, -29); ctx.lineTo(-4, -37); ctx.lineTo(0, -30); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(4, -37); ctx.lineTo(6, -29); ctx.fill();
        ctx.strokeStyle = cp[0]; ctx.lineWidth = 3.8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-7, -6); ctx.quadraticCurveTo(-20, -4 + Math.sin(t * 0.9) * 3, -24, -12); ctx.stroke();
        ctx.restore();
      }
    },
    {
      name: 'res_puzzelaar_kleed', label: 'Puzzelen op het kleed (8 min)', layer: 'front', dur: 480,
      draw(t) {
        const ctx = App.ctx;
        if (!App.drawSittingChild) return;
        App.drawSittingChild(458, 650, { dir: 1, coat: '#6e4c78', hat: '#e5b85c', arm: Math.sin(t * 0.7) * 0.14, t });
        // Cozy puzzle mat + colorful pieces
        ctx.fillStyle = '#d9cbb3'; ctx.fillRect(482, 646, 38, 6);
        const pcs = ['#c9554a', '#4d7aa8', '#e5b85c', '#588f64'];
        pcs.forEach((c, i) => {
          ctx.fillStyle = c; ctx.fillRect(486 + i * 8, 643, 6, 4);
        });
      }
    },
    {
      name: 'res_kerstboom_cadeaus', label: 'Kindje kijkt naar kerstboom (7 min)', layer: 'front', dur: 420,
      draw(t) {
        if (!App.drawSittingChild) return;
        App.drawSittingChild(1062, 650, { dir: 1, coat: '#a63e36', hat: '#e8c470', arm: -0.3 + Math.sin(t * 0.5) * 0.1, scale: 0.7, t });
      }
    },
    {
      name: 'res_kat_en_hond_samen', label: 'Kat & hond dutten samen (14 min)', layer: 'front', dur: 840,
      draw(t) {
        if (App.drawSleepingDog) App.drawSleepingDog(468, 642, t, '#70492f', '#4d2f1c');
        drawCat(502, 644, { dir: -1, sleep: true, coatColor: '#d97834', stripeColor: '#9e4c18', t });
        if (Math.random() < 0.008) fx(490, 616, 2, -12, 2.0, 'rgba(255,228,176,0.58)', 10, 'text', 'z');
      }
    }
  ];

  // ==================== UPPER-ROOM SCENES (happening higher in the frame!) ====================
  App.UPPER_INDOOR_SCENES = [
    {
      name: 'hoog_papieren_vliegtuigje', label: 'Papieren vliegtuigje (hoog)', dur: 11,
      draw(t) {
        const p = t / 11;
        const x = lerp(-40, 1320, p);
        const y = lerp(115, 250, p) + Math.sin(p * Math.PI * 3) * 32;
        const dy = Math.cos(p * Math.PI * 3) * 0.25 + 0.1;
        if (App.drawPaperPlane) App.drawPaperPlane(x, y, dy);
        if (Math.random() < 0.25) fx(x - 16, y, -8, -4 + Math.random() * 8, 0.7, 'rgba(255,244,218,0.45)', 1.8);
      }
    },
    {
      name: 'hoog_zwevende_ballonnen', label: 'Zwevende ballonnen (hoog)', dur: 16,
      onEnter() {
        this.balls = [
          { x: 260, col: '#e8788a', delay: 0, spd: 0.9 },
          { x: 960, col: '#7ec4b5', delay: 1.8, spd: 0.85 },
          { x: 1120, col: '#f2c96b', delay: 3.4, spd: 1.0 }
        ];
      },
      draw(t) {
        if (!App.drawBalloon) return;
        for (const b of this.balls) {
          const lt = t - b.delay;
          if (lt < 0) continue;
          const p = (lt * b.spd) / 12;
          if (p > 1.2) continue;
          const by = lerp(690, -50, p);
          const bx = b.x + Math.sin(lt * 1.4 + b.x) * 28;
          App.drawBalloon(bx, by, b.col, 42, Math.sin(lt * 1.8) * 0.08);
        }
      }
    },
    {
      name: 'hoog_zeepbellen', label: 'Zwevende zeepbellen (hoog)', dur: 16,
      onEnter() {
        this.bubbles = Array.from({ length: 12 }, (_, i) => ({
          x: 160 + Math.random() * 960,
          y: 360 + Math.random() * 200,
          r: 6 + Math.random() * 9,
          vy: 14 + Math.random() * 14,
          vx: -10 + Math.random() * 20,
          delay: i * 0.9
        }));
      },
      draw(t) {
        const ctx = App.ctx;
        for (const bb of this.bubbles) {
          const lt = t - bb.delay;
          if (lt < 0 || lt > 12) continue;
          const x = bb.x + bb.vx * lt + Math.sin(lt * 2) * 14;
          const y = bb.y - bb.vy * lt;
          const a = lt < 1 ? lt : lt > 10 ? (12 - lt) / 2 : 1;
          ctx.save();
          ctx.globalAlpha = clamp(a * 0.52, 0, 0.55);
          ctx.strokeStyle = '#d8f0ff'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(x, y, bb.r, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.beginPath(); ctx.arc(x - bb.r * 0.35, y - bb.r * 0.35, bb.r * 0.25, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }
    },
    {
      name: 'hoog_feeensterretjes', label: 'Gouden feeënspoor (hoog)', dur: 12,
      draw(t) {
        const p = t / 12;
        const x = lerp(1320, -40, p);
        const y = 165 + Math.sin(p * Math.PI * 4) * 52;
        const ctx = App.ctx;
        const glow = ctx.createRadialGradient(x, y, 2, x, y, 22);
        glow.addColorStop(0, 'rgba(255, 240, 175, 0.85)');
        glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff5cc';
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
        if (Math.random() < 0.65) {
          fx(x + (Math.random() - 0.5) * 8, y + (Math.random() - 0.5) * 8, 6, 8 + Math.random() * 12, 1.3, Math.random() < 0.5 ? '#ffe594' : '#f7bdd6', 2.2);
        }
      }
    },
    {
      name: 'hoog_guirlande_golf', label: 'Lichtjesgolf langs plafond', dur: 10,
      draw(t) {
        const p = t / 10;
        const wx = lerp(-40, 1320, p);
        const ctx = App.ctx;
        for (let i = 0; i < 3; i++) {
          const lx = wx - i * 65;
          const seg = Math.floor(clamp(lx, 0, 1279) / 320);
          const u = (lx - seg * 320) / 320;
          const ly = 6 + 4 * u * (1 - u) * 50;
          const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 36);
          glow.addColorStop(0, `rgba(255, 232, 148, ${0.55 - i * 0.14})`);
          glow.addColorStop(1, 'rgba(255, 200, 95, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(lx, ly, 36, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
  ];
})();
