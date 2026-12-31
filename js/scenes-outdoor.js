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
    }
  ];
})();
