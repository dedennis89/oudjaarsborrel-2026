(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});
  const { OUTFITS, room, lerp, clamp, drawPerson, drawDog, drawKoolmees, drawRobin, drawSquirrel, drawFox, drawDeer, drawOwl, drawBike, drawSled } = App;
  const fxOut = (...args) => App.spawnOutdoorFx(...args);

  // 20 unieke buiten-scènes (netjes geclipt binnen het raam, of op de vensterbank!)
  // layer: 'sky' (achter heuvels), 'ground' (in de tuin/op het veld), 'sill' (op de vensterbank)
  App.OUTDOOR_SCENES = [
    // --- ORIGINELE 8 ---
    {
      name: 'buiten_wandelaar_hond', label: 'Wandelaar met hond', layer: 'ground', dur: 14,
      draw(t) {
        const ctx = App.ctx;
        const x = lerp(310, 965, t / 14);
        drawPerson(x, 466, { silhouette: true, silColor: '#1f2b3f', scale: 0.56, dir: 1, walk: t * 7.5, longScarf: true, t });
        ctx.strokeStyle = 'rgba(40,52,72,0.75)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(x + 8, 444); ctx.lineTo(x + 28, 456); ctx.stroke();
        drawDog(x + 38, 466, { silColor: '#1f2b3f', scale: 0.62, dir: 1, walk: t * 12, t });
      }
    },
    {
      name: 'buiten_sneeuwschepper', label: 'Sneeuwschepper', layer: 'ground', dur: 15,
      draw(t) {
        let x, dir = -1, walk = t * 6, arm = -0.5;
        if (t < 11) {
          x = lerp(965, 420, t / 11);
          if (Math.random() < 0.14) fxOut(x - 24, 462, -16 - Math.random() * 14, -12 - Math.random() * 12, 0.7, '#eef6ff', 2);
        } else { x = lerp(420, 300, (t - 11) / 4); arm = -0.9; }
        drawPerson(x, 466, { silhouette: true, silColor: '#223147', scale: 0.58, dir, walk, frontArm: arm, prop: 'shovel', t });
      }
    },
    {
      name: 'buiten_slee', label: 'Slee met cadeautje', layer: 'ground', dur: 14.5,
      draw(t) {
        const x = lerp(310, 990, t / 14.5);
        drawSled(x - 36, 466, '#27354d');
        drawPerson(x, 466, { silhouette: true, silColor: '#202e42', scale: 0.56, dir: 1, walk: t * 7, frontArm: -0.4, prop: 'rope', t });
      }
    },
    {
      name: 'buiten_koolmees', label: 'Koolmees op vensterbank', layer: 'sill', dur: 12,
      draw(t) {
        let x, y = 478, dir = 1, peck = 0, fly = false;
        if (t < 2.2) { x = lerp(330, 480, t / 2.2); y = lerp(380, 478, t / 2.2); fly = true; }
        else if (t < 9.5) {
          const hop = (t > 4.2 && t < 4.7) || (t > 6.5 && t < 7.0) ? -8 : 0;
          x = t < 4.5 ? 480 : t < 6.8 ? 520 : 560;
          y = 478 + hop; dir = t > 5.0 && t < 6.2 ? -1 : 1;
          if ((t > 3.0 && t < 3.6) || (t > 7.4 && t < 8.1)) peck = Math.abs(Math.sin(t * 14));
        } else { x = lerp(560, 955, (t - 9.5) / 2.5); y = lerp(478, 355, (t - 9.5) / 2.5); fly = true; }
        drawKoolmees(x, y, { dir, peck, fly, t });
      }
    },
    {
      name: 'buiten_vos', label: 'Wintervos in de sneeuw', layer: 'ground', dur: 14,
      draw(t) {
        let x, walk = t * 6.5;
        if (t < 5.5) x = lerp(320, 620, t / 5.5);
        else if (t < 8.5) { x = 620; walk = 0; }
        else x = lerp(620, 965, (t - 8.5) / 5.5);
        drawFox(x, 463, { dir: 1, walk, t });
      }
    },
    {
      name: 'buiten_sterretje', label: 'F1-sterretje in de tuin', layer: 'ground', dur: 13,
      draw(t) {
        let x, dir = 1, walk = t * 6.8, arm = -1.2, prop = null;
        if (t < 3.6) x = lerp(310, 640, t / 3.6);
        else if (t < 9.5) {
          x = 640; walk = 0; prop = 'sparkler'; arm = -1.9 + Math.sin(t * 3.5) * 0.4;
          const sx = 641.7 + (22 * Math.cos(arm) - 6 * Math.sin(arm)) * 0.58;
          const sy = 434.1 + (22 * Math.sin(arm) + 6 * Math.cos(arm)) * 0.58;
          if (Math.random() < 0.75) fxOut(sx, sy, -36 + Math.random() * 72, -36 + Math.random() * 54, 0.45, Math.random() < 0.5 ? '#ffe794' : '#ffba52', 1.8);
        } else x = lerp(640, 965, (t - 9.5) / 3.5);
        drawPerson(x, 466, { outfit: OUTFITS[1], scale: 0.58, dir, walk, frontArm: arm, prop, t });
      }
    },
    {
      name: 'buiten_sneeuwpop', label: 'Sneeuwpop bouwen', layer: 'ground', dur: 13,
      onEnter() { this.built = false; },
      draw(t) {
        let x, dir = -1, walk = t * 7.5, arm = 0;
        if (t < 4.2) x = lerp(965, 818, t / 4.2);
        else if (t < 8.6) {
          x = 818; walk = 0; arm = -1.35 + Math.sin(t * 6) * 0.25;
          if (t > 6.8 && !this.built) {
            this.built = true;
            room.snowmanStage = Math.min(5, room.snowmanStage + 1);
            for (let i = 0; i < 12; i++) fxOut(782, 438, -22 + Math.random() * 44, -22 + Math.random() * 30, 0.75, '#f0f7ff', 2.2);
          }
        } else { x = lerp(818, 975, (t - 8.6) / 4.4); dir = 1; }
        drawPerson(x, 466, { silhouette: true, silColor: '#23334a', scale: 0.58, dir, walk, frontArm: arm, t });
      }
    },
    {
      name: 'buiten_uil', label: 'Zwevende winteruil', layer: 'sky', dur: 11,
      draw(t) {
        drawOwl(lerp(985, 295, t / 11), 215 + Math.sin(t * 1.4) * 18, t, -1);
      }
    },

    // --- 12 GLOEDNIEUWE BUITEN-SCÈNES ---
    {
      name: 'buiten_vallende_ster', label: 'Vallende ster', layer: 'sky', dur: 6.5,
      draw(t) {
        const ctx = App.ctx;
        const p = clamp(t / 3.6, 0, 1);
        if (p < 1) {
          const x = lerp(370, 910, p);
          const y = lerp(165, 315, p);
          const fade = Math.sin(p * Math.PI);
          const tg = ctx.createLinearGradient(x - 110, y - 30, x, y);
          tg.addColorStop(0, 'rgba(255,244,204,0)');
          tg.addColorStop(1, `rgba(255,244,204,${0.9 * fade})`);
          ctx.strokeStyle = tg; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(x - 110, y - 30); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = `rgba(255,252,230,${fade})`;
          ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      }
    },
    {
      name: 'buiten_langlaufer', label: 'Langlaufer op het veld', layer: 'ground', dur: 13.5,
      draw(t) {
        const ctx = App.ctx;
        const x = lerp(300, 980, t / 13.5);
        // Thin skis
        ctx.strokeStyle = '#202d42'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(x - 20, 466); ctx.lineTo(x + 22, 466); ctx.lineTo(x + 26, 462); ctx.stroke();
        drawPerson(x, 465, {
          silhouette: true, silColor: '#1f2b3f', scale: 0.56, dir: 1,
          walk: t * 5.2, lean: 0.14, frontArm: -0.6 + Math.sin(t * 5.2) * 0.45,
          prop: 'poles', longScarf: true, t
        });
      }
    },
    {
      name: 'buiten_schaatser', label: 'Schaatser in de verte', layer: 'ground', dur: 13,
      draw(t) {
        const ctx = App.ctx;
        const x = lerp(985, 295, t / 13);
        const y = 456 + Math.sin(t * 2.2) * 7;
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(x + 8, y); ctx.lineTo(x + 36, y + Math.sin(t * 2) * 3); ctx.stroke();
        drawPerson(x, y, {
          silhouette: true, silColor: '#25334a', scale: 0.48, dir: -1,
          walk: t * 3.8, lean: 0.16, longScarf: true, t
        });
      }
    },
    {
      name: 'buiten_eekhoorn', label: 'Eekhoorn met eikel', layer: 'sill', dur: 12.5,
      draw(t) {
        let x, sit = false, dir = 1, y = 478;
        if (t < 3.2) { x = lerp(950, 740, t / 3.2); dir = -1; y = 478 - Math.abs(Math.sin(t * 10)) * 7; }
        else if (t < 9.2) { x = 740; dir = -1; sit = true; }
        else { x = lerp(740, 960, (t - 9.2) / 3.3); dir = 1; y = 478 - Math.abs(Math.sin(t * 10)) * 7; }
        drawSquirrel(x, y, { dir, sit, t });
      }
    },
    {
      name: 'buiten_roodborstje', label: 'Roodborstje op vensterbank', layer: 'sill', dur: 12.5,
      onEnter() { this.sang = false; },
      draw(t) {
        let x, y = 478, dir = -1, peck = 0, fly = false;
        if (t < 2.2) { x = lerp(945, 760, t / 2.2); y = lerp(370, 478, t / 2.2); fly = true; }
        else if (t < 9.8) {
          x = t < 5.6 ? 760 : 720;
          y = 478 + ((t > 5.3 && t < 5.7) ? -9 : 0);
          dir = t > 3.6 && t < 5.0 ? 1 : -1;
          if (t > 6.6 && t < 7.2) peck = Math.abs(Math.sin(t * 12));
          if (t > 4.0 && !this.sang) {
            this.sang = true;
            fxOut(x - 10, 456, -8, -22, 1.4, '#ffe696', 13, 'text', '♪');
          }
        } else { x = lerp(720, 330, (t - 9.8) / 2.7); y = lerp(478, 345, (t - 9.8) / 2.7); fly = true; }
        drawRobin(x, y, { dir, peck, fly, t });
      }
    },
    {
      name: 'buiten_sneeuwballen', label: 'Sneeuwballengevechtje', layer: 'ground', dur: 14,
      draw(t) {
        const ctx = App.ctx;
        let lx = 485, rx = 740, lw = 0, rw = 0, lArm = -0.6, rArm = -0.6;
        if (t < 3.0) { lx = lerp(310, 485, t / 3.0); rx = lerp(965, 740, t / 3.0); lw = t * 7; rw = t * 7; }
        else if (t < 11.0) {
          const cycle = (t - 3.0) % 4.0;
          if (cycle < 1.6) {
            const p = cycle / 1.6; lArm = -1.6;
            const bx = lerp(496, 728, p), by = 438 - Math.sin(p * Math.PI) * 38;
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(bx, by, 3, 0, Math.PI * 2); ctx.fill();
            if (p > 0.94 && Math.random() < 0.7) fxOut(732, 438, 12, -16, 0.5, '#f0f7ff', 1.8);
          } else if (cycle > 2.0 && cycle < 3.6) {
            const p = (cycle - 2.0) / 1.6; rArm = -1.6;
            const bx = lerp(728, 496, p), by = 438 - Math.sin(p * Math.PI) * 38;
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(bx, by, 3, 0, Math.PI * 2); ctx.fill();
            if (p > 0.94 && Math.random() < 0.7) fxOut(492, 438, -12, -16, 0.5, '#f0f7ff', 1.8);
          }
        } else { lx = lerp(485, 300, (t - 11.0) / 3.0); rx = lerp(740, 975, (t - 11.0) / 3.0); lw = t * 7; rw = t * 7; }
        drawPerson(lx, 466, { silhouette: true, silColor: '#213047', scale: 0.54, dir: t < 11 ? 1 : -1, walk: lw, frontArm: lArm, t });
        drawPerson(rx, 466, { silhouette: true, silColor: '#213047', scale: 0.54, dir: t < 11 ? -1 : 1, walk: rw, frontArm: rArm, t });
      }
    },
    {
      name: 'buiten_hert', label: 'Hert aan de bosrand', layer: 'ground', dur: 16,
      draw(t) {
        let x, walk = t * 5.2, headUp = 0;
        if (t < 6.0) x = lerp(310, 585, t / 6.0);
        else if (t < 10.5) { x = 585; walk = 0; headUp = Math.sin(clamp((t - 6.2) / 3.2, 0, 1) * Math.PI); }
        else x = lerp(585, 975, (t - 10.5) / 5.5);
        drawDeer(x, 456, { dir: 1, walk, headUp, silColor: '#213044' });
      }
    },
    {
      name: 'buiten_fiets', label: 'Fietser met koplamp', layer: 'ground', dur: 11.5,
      draw(t) {
        drawBike(lerp(295, 995, t / 11.5), 466, t, '#1e283b');
      }
    },
    {
      name: 'buiten_noorderlicht', label: 'Zacht noorderlicht', layer: 'sky', dur: 18,
      draw(t) {
        const ctx = App.ctx;
        const fade = Math.sin(clamp(t / 18, 0, 1) * Math.PI);
        ctx.save();
        ctx.globalAlpha = 0.28 * fade;
        const cols = ['#56c7a0', '#63d9b8', '#b8e090'];
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = cols[i];
          ctx.lineWidth = 26 - i * 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          for (let px = 345; px <= 940; px += 28) {
            const py = 195 + i * 16 + Math.sin(px * 0.012 + t * 0.45 + i * 1.1) * 20;
            if (px === 345) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.restore();
      }
    },
    {
      name: 'buiten_lantaarn', label: 'Lantaarn-wandelaar', layer: 'ground', dur: 14.5,
      draw(t) {
        const x = lerp(970, 305, t / 14.5);
        drawPerson(x, 466, { silhouette: true, silColor: '#1b2638', scale: 0.58, dir: -1, walk: t * 6.8, frontArm: -0.65, prop: 'lantern', t });
      }
    },
    {
      name: 'buiten_zwaai_koppel', label: 'Zwaaiende buren buiten', layer: 'ground', dur: 13.5,
      draw(t) {
        let x, walk = t * 6.8, arm = 0;
        if (t < 4.5) x = lerp(310, 560, t / 4.5);
        else if (t < 9.0) { x = 560; walk = 0; arm = -2.2 + Math.sin(t * 10) * 0.3; }
        else x = lerp(560, 965, (t - 9.0) / 4.5);
        drawPerson(x, 466, { silhouette: true, silColor: '#1f2b3f', scale: 0.56, dir: 1, walk, frontArm: arm, t });
        drawPerson(x - 24, 466, { silhouette: true, silColor: '#25344c', scale: 0.53, dir: 1, walk, frontArm: walk ? 0 : -2.1 + Math.sin(t * 11 + 1) * 0.25, t });
      }
    },
    {
      name: 'buiten_vliegtuig', label: 'Hoog vliegtuiglichtje', layer: 'sky', dur: 16,
      draw(t) {
        const ctx = App.ctx;
        const x = lerp(335, 955, t / 16);
        const y = 178 + Math.sin(t * 0.25) * 4;
        // Faint contrail
        const cg = ctx.createLinearGradient(x - 95, y, x, y);
        cg.addColorStop(0, 'rgba(220,232,248,0)');
        cg.addColorStop(1, 'rgba(220,232,248,0.22)');
        ctx.strokeStyle = cg; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 95, y); ctx.lineTo(x, y); ctx.stroke();
        // Blinking navigation light + white strobe
        ctx.fillStyle = '#e8ecf2';
        ctx.beginPath(); ctx.ellipse(x, y, 5, 1.8, 0, 0, Math.PI * 2); ctx.fill();
        if (Math.sin(t * 6) > 0.6) {
          ctx.fillStyle = '#ff6b63';
          ctx.beginPath(); ctx.arc(x - 2, y + 1.5, 2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#fff5cf';
        ctx.beginPath(); ctx.arc(x + 4, y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    },
    {
      name: 'buiten_voederhuisje_roodborstje', label: 'Roodborstje bij voederhuisje (lang)', layer: 'ground', dur: 58,
      onEnter() { this.sang = false; },
      draw(t) {
        let x, y, dir = -1, peck = 0, fly = false;
        if (t < 2.8) { x = lerp(955, 836, t / 2.8); y = lerp(310, 412, t / 2.8); fly = true; }
        else if (t < 54) {
          x = 836 + (Math.sin(t * 0.5) > 0.6 ? -6 : 5);
          y = 412;
          dir = Math.sin(t * 0.35) > 0 ? 1 : -1;
          if ((t % 9) > 3 && (t % 9) < 4.5) peck = Math.abs(Math.sin(t * 14));
          if (Math.random() < 0.012) fxOut(x + dir * 10, 392, dir * 6, -16, 1.5, '#ffe696', 11, 'text', '♪');
        } else { x = lerp(836, 955, (t - 54) / 4); y = lerp(412, 300, (t - 54) / 4); fly = true; dir = 1; }
        drawRobin(x, y, { dir, peck, fly, t });
      }
    },
    {
      name: 'buiten_voederhuisje_koolmees', label: 'Koolmees bij voederhuisje (lang)', layer: 'ground', dur: 48,
      draw(t) {
        let x, y, dir = 1, peck = 0, fly = false;
        if (t < 2.5) { x = lerp(680, 834, t / 2.5); y = lerp(315, 412, t / 2.5); fly = true; }
        else if (t < 44.5) {
          x = 834 + (Math.sin(t * 0.8) > 0.3 ? 6 : -6);
          y = 412 + ((t % 7) > 6.5 ? -5 : 0);
          dir = Math.sin(t * 0.55) > 0 ? -1 : 1;
          if ((t % 6) > 2 && (t % 6) < 3.4) peck = Math.abs(Math.sin(t * 16));
        } else { x = lerp(834, 650, (t - 44.5) / 3.5); y = lerp(412, 300, (t - 44.5) / 3.5); fly = true; dir = -1; }
        drawKoolmees(x, y, { dir, peck, fly, t });
      }
    },
    {
      name: 'buiten_vuurwerk_ver', label: 'Stil vuurwerk in de verte', layer: 'sky', dur: 11,
      onEnter() { this.bursts = [0.6, 3.2, 6.2]; this.done = {}; },
      draw(t) {
        this.bursts.forEach((bt, idx) => {
          if (t >= bt && !this.done[idx]) {
            this.done[idx] = true;
            if (App.spawnFirework) App.spawnFirework();
          }
        });
      }
    },
    {
      name: 'buiten_kat_hek', label: 'Buurkat op het hekje', layer: 'ground', dur: 18,
      draw(t) {
        const ctx = App.ctx;
        const x = lerp(364, 544, t / 18);
        const y = 434;
        const bob = Math.abs(Math.sin(t * 5)) * 1.2;
        ctx.save();
        ctx.translate(x, y - bob);
        ctx.scale(0.62, 0.62);
        ctx.fillStyle = '#1f2838';
        ctx.beginPath(); ctx.ellipse(0, -10, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(11, -15, 6.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(7, -20); ctx.lineTo(9, -26); ctx.lineTo(13, -21); ctx.fill();
        ctx.beginPath(); ctx.moveTo(12, -21); ctx.lineTo(16, -26); ctx.lineTo(17, -19); ctx.fill();
        ctx.strokeStyle = '#1f2838'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-10, -10); ctx.quadraticCurveTo(-20, -24 + Math.sin(t * 4) * 5, -14, -30); ctx.stroke();
        ctx.restore();
      }
    },
    {
      name: 'buiten_koppel_lantaarn', label: 'Koppel bij de lantaarnpaal', layer: 'ground', dur: 24,
      draw(t) {
        let x, walk = t * 5.2, arm = 0;
        if (t < 8) x = lerp(330, 588, t / 8);
        else if (t < 15.5) { x = 588; walk = 0; arm = -1.7 + Math.sin(t * 6) * 0.2; }
        else x = lerp(588, 965, (t - 15.5) / 8.5);
        drawPerson(x, 466, { silhouette: true, silColor: '#1d283b', scale: 0.56, dir: 1, walk, frontArm: arm, t });
        drawPerson(x - 19, 466, { silhouette: true, silColor: '#25334a', scale: 0.53, dir: 1, walk, frontArm: walk ? 0 : -0.45, t });
      }
    },
    {
      name: 'buiten_rendier_heuvel', label: 'Rendieren op de heuvelrug', layer: 'ground', dur: 19,
      draw(t) {
        const x1 = lerp(955, 330, t / 19);
        const x2 = x1 + 48;
        const y1 = 414 + Math.sin(x1 * 0.015) * 6;
        const y2 = 416 + Math.sin(x2 * 0.015) * 6;
        const ctx = App.ctx;
        ctx.save();
        ctx.translate(x1, y1); ctx.scale(0.68, 0.68);
        drawDeer(0, 0, { dir: -1, walk: t * 5.5, silColor: '#223146' });
        ctx.restore();
        ctx.save();
        ctx.translate(x2, y2); ctx.scale(0.56, 0.56);
        drawDeer(0, 0, { dir: -1, walk: t * 5.8 + 1.2, silColor: '#293b52' });
        ctx.restore();
      }
    },
    {
      name: 'buiten_groot_sneeuwbalgevecht', label: 'Vrolijk sneeuwbalgevecht', layer: 'ground', dur: 22,
      draw(t) {
        const ctx = App.ctx;
        const p1x = 468 + Math.sin(t * 1.1) * 14;
        const p2x = 696 + Math.sin(t * 1.3 + 2) * 14;
        const duck1 = (t > 5.4 && t < 6.4) || (t > 13.8 && t < 14.8);
        const duck2 = (t > 2.2 && t < 3.2) || (t > 10.6 && t < 11.6);
        const throw1 = (t > 1.2 && t < 2.2) || (t > 9.6 && t < 10.6) || (t > 16.4 && t < 17.4);
        const throw2 = (t > 4.4 && t < 5.4) || (t > 12.8 && t < 13.8);
        drawPerson(p1x, 466, { silhouette: true, silColor: '#2a3e58', scale: duck1 ? 0.44 : 0.56, dir: 1, walk: t * 3, frontArm: throw1 ? -2.2 : -0.4, lean: duck1 ? 0.25 : 0, t });
        drawPerson(p2x, 466, { silhouette: true, silColor: '#4c3238', scale: duck2 ? 0.44 : 0.56, dir: -1, walk: t * 3, frontArm: throw2 ? -2.2 : -0.4, lean: duck2 ? 0.25 : 0, t });
        // Arcing snowballs
        const balls = [
          [1.6, 2.8, p1x + 12, p2x - 8],
          [4.8, 6.0, p2x - 12, p1x + 8],
          [10.0, 11.2, p1x + 12, p2x - 8],
          [13.2, 14.4, p2x - 12, p1x + 8],
          [16.8, 18.0, p1x + 12, p2x - 8]
        ];
        for (const [ts, te, x0, x1] of balls) {
          if (t >= ts && t <= te) {
            const u = (t - ts) / (te - ts);
            const bx = lerp(x0, x1, u);
            const by = 434 - Math.sin(u * Math.PI) * 56;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(bx, by, 3.6, 0, Math.PI * 2); ctx.fill();
            if (u > 0.92 && Math.random() < 0.7) fxOut(bx, by, (Math.random() - 0.5) * 40, -18 - Math.random() * 20, 0.7, '#eef6ff', 2.6);
          }
        }
      }
    },
    {
      name: 'buiten_dino_tuin', label: 'Sneeuw-dino in de tuin', layer: 'ground', dur: 17,
      draw(t) {
        const x = lerp(335, 955, t / 17);
        if (App.drawDino) App.drawDino(x, 466, { dir: 1, walk: t * 5.2, scale: 0.62, scarf: true, noShadow: true });
      }
    },
    {
      name: 'buiten_draak_vlieger', label: 'Vlieger in de winterwind', layer: 'ground', dur: 20,
      draw(t) {
        let kx = 540 + Math.sin(t * 0.9) * 32;
        let ky = 250 + Math.cos(t * 1.1) * 18;
        const kidX = lerp(340, 620, clamp(t / 7, 0, 1)) - (t > 14 ? lerp(0, 290, (t - 14) / 6) : 0);
        if (t < 7) kx = kidX + 60;
        else if (t > 14) kx = kidX + 60;
        drawPerson(kidX, 466, { silhouette: true, silColor: '#25344c', scale: 0.44, dir: t > 14 ? -1 : 1, walk: t < 7 || t > 14 ? t * 7 : 0, frontArm: -1.4, t });
        if (App.drawKite) App.drawKite(kx, ky, t, kidX + 6, 444);
      }
    }
  ];

  // ==================== LONG-STAY OUTDOOR VILLAGE EVENTS (6–15 min!) ====================
  App.OUTDOOR_EVENTS = [
    {
      name: 'ev_oliebollenkraam', label: 'Oliebollenkar op het plein (12 min)', dur: 720,
      draw(t) {
        const arriveEnd = 10, departStart = 708;
        let cx = 532;
        if (t < arriveEnd) cx = lerp(290, 532, t / arriveEnd);
        else if (t > departStart) cx = lerp(532, 990, (t - departStart) / (720 - departStart));

        if (App.drawOliebollenCart) App.drawOliebollenCart(cx, 456, t);
        if (Math.random() < 0.14) {
          fxOut(cx + 25, 392, 6 + Math.random() * 8, -14 - Math.random() * 8, 2.2, 'rgba(240, 244, 250, 0.36)', 4.2);
        }
        if (t >= arriveEnd && t <= departStart) {
          const lt = t - arriveEnd;
          const cyc = lt % 36;
          let ux = -100, dir = 1, walk = 0, prop = null;
          if (cyc < 8) { ux = lerp(330, cx - 34, cyc / 8); walk = cyc * 6; }
          else if (cyc < 16) { ux = cx - 34; walk = 0; if (cyc > 12) prop = 'oliebol'; }
          else if (cyc < 25) { ux = lerp(cx - 34, 330, (cyc - 16) / 9); dir = -1; walk = cyc * 6; prop = 'oliebol'; }
          if (ux > 320) {
            drawPerson(ux, 462, { silhouette: true, silColor: '#25334a', scale: 0.46, dir, walk, frontArm: prop ? -0.8 : 0, t });
          }
          const cyc2 = (lt + 17) % 44;
          let rux = 1000, rdir = -1, rwalk = 0;
          if (cyc2 < 8) { rux = lerp(955, cx + 38, cyc2 / 8); rwalk = cyc2 * 5.8; }
          else if (cyc2 < 16) { rux = cx + 38; rwalk = 0; }
          else if (cyc2 < 26) { rux = lerp(cx + 38, 955, (cyc2 - 16) / 10); rdir = 1; rwalk = cyc2 * 5.8; }
          if (rux < 960) {
            drawPerson(rux, 463, { silhouette: true, silColor: '#3a2b35', scale: 0.43, dir: rdir, walk: rwalk, t });
          }
        }
      }
    },
    {
      name: 'ev_sneeuwpop_kinderen', label: 'Kinderen spelen in de sneeuw (7 min)', dur: 420,
      draw(t) {
        const ctx = App.ctx;
        const p1 = 448 + Math.sin(t * 0.6) * 18;
        const p2 = 548 + Math.cos(t * 0.72) * 16;
        const hop1 = Math.abs(Math.sin(t * 4.0)) * 2.2;
        const hop2 = Math.abs(Math.sin(t * 3.8 + 1)) * 2.2;
        ctx.fillStyle = '#f2f7fc';
        ctx.beginPath(); ctx.arc(498, 456, 8, 0, Math.PI * 2); ctx.arc(498, 444, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e87834'; ctx.fillRect(498, 443, 5, 2);
        const cyc = t % 13;
        const throwing = cyc > 3 && cyc < 4;
        drawPerson(p1, 464 - hop1, { silhouette: true, silColor: '#2d4560', scale: 0.42, dir: 1, walk: t * 3.2, frontArm: throwing ? -2.0 : -0.4, t });
        drawPerson(p2, 464 - hop2, { silhouette: true, silColor: '#5c3438', scale: 0.40, dir: -1, walk: t * 3.0, frontArm: cyc > 8 && cyc < 9 ? -2.0 : -0.4, t });
        if (cyc >= 3.2 && cyc <= 4.4) {
          const u = (cyc - 3.2) / 1.2;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(lerp(p1 + 8, p2 - 6, u), 442 - Math.sin(u * Math.PI) * 34, 2.8, 0, Math.PI * 2); ctx.fill();
        }
        if (cyc >= 8.2 && cyc <= 9.4) {
          const u = (cyc - 8.2) / 1.2;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(lerp(p2 - 8, p1 + 6, u), 442 - Math.sin(u * Math.PI) * 34, 2.8, 0, Math.PI * 2); ctx.fill();
        }
      }
    },
    {
      name: 'ev_kampvuurtje', label: 'Kampvuurtje in de sneeuw (10 min)', dur: 600,
      draw(t) {
        const ctx = App.ctx;
        const fx = 698, fy = 458;
        const flick = 0.85 + Math.sin(t * 10) * 0.15;
        const glow = ctx.createRadialGradient(fx, fy - 4, 3, fx, fy - 4, 52 * flick);
        glow.addColorStop(0, 'rgba(255, 178, 72, 0.48)');
        glow.addColorStop(1, 'rgba(255, 128, 40, 0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(fx, fy - 2, 52 * flick, 28, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#472a18'; ctx.fillRect(fx - 9, fy - 2, 18, 4);
        ctx.fillStyle = '#f28b29';
        ctx.beginPath(); ctx.moveTo(fx - 6, fy - 2); ctx.quadraticCurveTo(fx, fy - 22 * flick, fx + 6, fy - 2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffe082';
        ctx.beginPath(); ctx.moveTo(fx - 3, fy - 2); ctx.quadraticCurveTo(fx, fy - 14 * flick, fx + 3, fy - 2); ctx.closePath(); ctx.fill();
        if (Math.random() < 0.2) fxOut(fx + (Math.random() - 0.5) * 6, fy - 10, (Math.random() - 0.5) * 10, -24 - Math.random() * 14, 1.1, '#ffd470', 1.6);
        drawPerson(fx - 26, fy + 4, { silhouette: true, silColor: '#242f42', scale: 0.46, dir: 1, frontArm: -1.1, t });
        drawPerson(fx + 26, fy + 4, { silhouette: true, silColor: '#302b3d', scale: 0.44, dir: -1, frontArm: -1.1, t });
      }
    },
    {
      name: 'ev_schaats_kring', label: 'Schaatsers op het ijs (8 min)', dur: 480,
      draw(t) {
        const ctx = App.ctx;
        ctx.fillStyle = 'rgba(182, 214, 238, 0.52)';
        ctx.beginPath(); ctx.ellipse(540, 456, 78, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(540, 456, 70, 9, 0, 0, Math.PI * 2); ctx.stroke();
        const x1 = 540 + Math.cos(t * 0.6) * 52;
        const x2 = 540 + Math.cos(t * 0.6 + Math.PI) * 44;
        const d1 = -Math.sin(t * 0.6) >= 0 ? 1 : -1;
        const d2 = -Math.sin(t * 0.6 + Math.PI) >= 0 ? 1 : -1;
        drawPerson(x1, 456 + Math.sin(t * 0.6) * 5, { silhouette: true, silColor: '#263850', scale: 0.4, dir: d1, lean: d1 * 0.14, walk: t * 3, t });
        drawPerson(x2, 456 + Math.sin(t * 0.6 + Math.PI) * 5, { silhouette: true, silColor: '#4c323c', scale: 0.37, dir: d2, lean: d2 * 0.14, walk: t * 3, t });
      }
    },
    // --- 10 GLOEDNIEUWE RUSTIGE BUITEN-EVENTS (8–15 MINUTEN) ---
    {
      name: 'ev_kerststalletje', label: 'Glühweinkraampje buiten (11 min)', dur: 660,
      draw(t) {
        if (App.drawGluhweinStall) App.drawGluhweinStall(520, 456, t);
        if (Math.random() < 0.11) fxOut(520 + (Math.random() - 0.5) * 14, 412, 4, -14 - Math.random() * 6, 2.0, 'rgba(255,244,230,0.34)', 3.6);
        const cyc = t % 48;
        if (cyc < 26) {
          let ux = cyc < 8 ? lerp(340, 488, cyc / 8) : cyc < 17 ? 488 : lerp(488, 340, (cyc - 17) / 9);
          drawPerson(ux, 462, { silhouette: true, silColor: '#2a374d', scale: 0.44, dir: cyc < 17 ? 1 : -1, walk: cyc >= 8 && cyc < 17 ? 0 : cyc * 6, t });
        }
      }
    },
    {
      name: 'ev_lichtjesboom_plein', label: 'Verlichte dorps-kerstboom (14 min)', dur: 840,
      draw(t) {
        if (App.drawVillageTree) App.drawVillageTree(550, 462, t);
        const cyc = t % 60;
        if (cyc > 12 && cyc < 40) {
          const lt = cyc - 12;
          let ux = lt < 8 ? lerp(330, 502, lt / 8) : lt < 20 ? 502 : lerp(502, 330, (lt - 20) / 8);
          drawPerson(ux, 463, { silhouette: true, silColor: '#223045', scale: 0.43, dir: lt < 20 ? 1 : -1, walk: lt >= 8 && lt < 20 ? 0 : lt * 5.8, t });
        }
      }
    },
    {
      name: 'ev_bankje_stelletje', label: 'Stelletje op parkbankje (10 min)', dur: 600,
      draw(t) {
        if (App.drawParkBenchCouple) App.drawParkBenchCouple(612, 458, t);
      }
    },
    {
      name: 'ev_sneeuwfort', label: 'Sneeuwfort met vlaggetje (9 min)', dur: 540,
      draw(t) {
        if (App.drawSnowFort) App.drawSnowFort(488, 458, t);
        const peek = Math.sin(t * 0.45) > 0.2;
        if (peek) {
          drawPerson(488, 450, { silhouette: true, silColor: '#2e445c', scale: 0.36, dir: 1, frontArm: -1.8, t });
        }
      }
    },
    {
      name: 'ev_ijsbaan_priklicht', label: 'Schaatsvijver met priklichtjes (15 min)', dur: 900,
      draw(t) {
        const ctx = App.ctx;
        ctx.fillStyle = 'rgba(182, 214, 238, 0.54)';
        ctx.beginPath(); ctx.ellipse(542, 456, 86, 13, 0, 0, Math.PI * 2); ctx.fill();
        // Little wooden poles + draped string lights overhead!
        ctx.strokeStyle = '#3b281c'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(458, 456); ctx.lineTo(458, 412); ctx.moveTo(626, 456); ctx.lineTo(626, 412); ctx.stroke();
        ctx.strokeStyle = 'rgba(42, 32, 24, 0.75)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(458, 414); ctx.quadraticCurveTo(542, 434, 626, 414); ctx.stroke();
        for (let i = 0; i < 7; i++) {
          const u = (i + 1) / 8;
          const bx = lerp(458, 626, u);
          const by = (1 - u) * (1 - u) * 414 + 2 * (1 - u) * u * 434 + u * u * 414;
          const tw = 0.65 + 0.35 * Math.sin(t * 2.1 + i * 1.3);
          ctx.fillStyle = `rgba(255, 224, 138, ${tw})`;
          ctx.beginPath(); ctx.arc(bx, by + 2, 2.2, 0, Math.PI * 2); ctx.fill();
        }
        const x1 = 542 + Math.cos(t * 0.55) * 58;
        const x2 = 542 + Math.cos(t * 0.55 + Math.PI) * 50;
        const d1 = -Math.sin(t * 0.55) >= 0 ? 1 : -1;
        const d2 = -Math.sin(t * 0.55 + Math.PI) >= 0 ? 1 : -1;
        drawPerson(x1, 456 + Math.sin(t * 0.55) * 5, { silhouette: true, silColor: '#25354c', scale: 0.39, dir: d1, lean: d1 * 0.14, walk: t * 2.8, t });
        drawPerson(x2, 456 + Math.sin(t * 0.55 + Math.PI) * 5, { silhouette: true, silColor: '#4c323c', scale: 0.37, dir: d2, lean: d2 * 0.14, walk: t * 2.8, t });
      }
    },
    {
      name: 'ev_vogelhuis_feest', label: 'Vogeltjes bij het voederhuis (8 min)', dur: 480,
      draw(t) {
        const hop1 = Math.abs(Math.sin(t * 3.5)) * 2;
        const b1 = (t % 24) < 16;
        const b2 = ((t + 10) % 28) < 18;
        if (b1) drawKoolmees(828, 410 - hop1, { dir: 1, peck: Math.sin(t * 4) > 0.7 ? 0.8 : 0, t });
        if (b2) drawRobin(846, 410, { dir: -1, peck: Math.sin(t * 3 + 1) > 0.75 ? 0.7 : 0, t });
      }
    },
    {
      name: 'ev_hert_familie', label: 'Hertenfamilie aan bosrand (12 min)', dur: 720,
      draw(t) {
        const up = Math.sin(t * 0.25) > 0.55 ? 0.85 : 0;
        drawDeer(504, 444, { dir: 1, walk: 0, headUp: up, silColor: '#223248' });
        const ctx = App.ctx;
        ctx.save(); ctx.translate(540, 446); ctx.scale(0.68, 0.68);
        drawDeer(0, 0, { dir: -1, walk: 0, headUp: up * 0.8, silColor: '#2a3c54' });
        ctx.restore();
      }
    },
    {
      name: 'ev_caravan_gluhwein', label: 'Chocomel-camper op het plein (13 min)', dur: 780,
      draw(t) {
        const cx = t < 12 ? lerp(285, 535, t / 12) : t > 768 ? lerp(535, 995, (t - 768) / 12) : 535;
        if (App.drawCamperTruck) App.drawCamperTruck(cx, 458, t);
        if (Math.random() < 0.08) fxOut(cx - 12, 405, 5, -14, 2.0, 'rgba(245,248,252,0.34)', 3.6);
      }
    },
    {
      name: 'ev_sneeuw_lantaarns', label: 'IJslantaarns langs het pad (15 min)', dur: 900,
      draw(t) {
        if (App.drawIceLanterns) App.drawIceLanterns([420, 488, 560, 646, 718], 460, t);
      }
    },
    {
      name: 'ev_kerstman_pauze', label: 'Kerstman neemt korte pauze (9 min)', dur: 540,
      draw(t) {
        if (App.drawSantaSleigh) {
          const ctx = App.ctx;
          ctx.save(); ctx.translate(658, 434); ctx.scale(0.68, 0.68);
          App.drawSantaSleigh(0, 0, t);
          ctx.restore();
        }
        drawPerson(626, 458, { silhouette: true, silColor: '#7a2c2a', scale: 0.44, dir: 1, frontArm: -1.1, prop: 'mug', t });
      }
    }
  ];

  // ==================== HIGH-SKY AMBIENT SCENES (sailing way up high!) ====================
  App.OUTDOOR_SKY_SCENES = [
    {
      name: 'sky_kerstman_slee', label: 'Kerstman-slee heel hoog!', dur: 20,
      draw(t) {
        const x = lerp(310, 985, t / 20);
        const y = lerp(225, 175, t / 20) + Math.sin(t * 1.1) * 10;
        if (App.drawSantaSleigh) App.drawSantaSleigh(x, y, t);
        if (Math.random() < 0.35) fxOut(x - 24, y + 6, -12, 4 + Math.random() * 8, 1.3, '#ffe896', 1.8);
      }
    },
    {
      name: 'sky_luchtballon', label: 'Warme luchtballon hoog', dur: 28,
      onEnter() {
        const pals = [['#c95b42', '#f0cf88'], ['#4b7a8c', '#f2e0ba'], ['#8e4b66', '#f2c88c']];
        this.pal = pals[Math.floor(Math.random() * pals.length)];
      },
      draw(t) {
        const x = lerp(965, 315, t / 28);
        const y = 205 + Math.sin(t * 0.5) * 12;
        if (App.drawHotAirBalloon) App.drawHotAirBalloon(x, y, t, this.pal);
      }
    },
    {
      name: 'sky_zwerm_vogels', label: 'Vogelzwerm hoog in de lucht', dur: 15,
      draw(t) {
        const ctx = App.ctx;
        const bx = lerp(320, 965, t / 15);
        const by = 195 + Math.sin(t * 0.6) * 8;
        const offs = [[0, 0], [-14, -7], [-14, 7], [-28, -13], [-28, 13], [-42, -18]];
        ctx.strokeStyle = 'rgba(28, 38, 56, 0.72)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        offs.forEach(([ox, oy], i) => {
          const fl = Math.sin(t * 9 + i * 0.7) * 3.5;
          ctx.beginPath();
          ctx.moveTo(bx + ox - 5, by + oy + fl);
          ctx.quadraticCurveTo(bx + ox - 2, by + oy - 3, bx + ox, by + oy);
          ctx.quadraticCurveTo(bx + ox + 2, by + oy - 3, bx + ox + 5, by + oy + fl);
          ctx.stroke();
        });
      }
    },
    {
      name: 'sky_sterrenregen', label: 'Vallende sterren hoog', dur: 13,
      draw(t) {
        const ctx = App.ctx;
        const stars = [[0.5, 420, 165, 180, 62], [4.2, 760, 160, 140, 56], [8.5, 510, 185, 175, 58]];
        for (const [ts, sx, sy, dx, dy] of stars) {
          const lt = t - ts;
          if (lt < 0 || lt > 1.5) continue;
          const u = lt / 1.5;
          const x = sx + dx * u, y = sy + dy * u;
          const a = Math.sin(u * Math.PI);
          const g = ctx.createLinearGradient(x - 42, y - 16, x, y);
          g.addColorStop(0, 'rgba(255, 248, 220, 0)');
          g.addColorStop(1, `rgba(255, 248, 220, ${0.9 * a})`);
          ctx.strokeStyle = g; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(x - 42, y - 16); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = `rgba(255, 252, 232, ${a})`;
          ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
        }
      }
    },
    {
      name: 'sky_zeppelintje', label: 'Dromerige zeppelin hoog', dur: 25,
      draw(t) {
        const x = lerp(310, 975, t / 25);
        const y = 188 + Math.sin(t * 0.45) * 6;
        if (App.drawAirship) App.drawAirship(x, y, t);
      }
    }
  ];
})();
