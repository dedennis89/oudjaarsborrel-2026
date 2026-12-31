(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});
  const { rrect, drawGiftBox } = App;

  // ==================== KID-FRIENDLY MAGICAL CHARACTERS ====================

  App.drawPrincess = function(x, y, o) {
    const ctx = App.ctx;
    const sc = o.scale || 0.78;
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const bob = o.bob !== undefined ? o.bob : Math.abs(Math.sin(walk)) * 4;
    const t = o.t || 0;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);

    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 1, 18, 4.5, 0, 0, Math.PI * 2); ctx.fill();

    // Flowing pink & gold ballgown skirt
    ctx.fillStyle = '#e6789c';
    ctx.beginPath();
    ctx.moveTo(-9, -46 - bob);
    ctx.lineTo(9, -46 - bob);
    ctx.quadraticCurveTo(22, -20 - bob * 0.5, 21, -3 - bob * 0.25);
    ctx.lineTo(-21, -3 - bob * 0.25);
    ctx.quadraticCurveTo(-22, -20 - bob * 0.5, -9, -46 - bob);
    ctx.closePath(); ctx.fill();
    // Soft gold sash & scalloped trim
    ctx.fillStyle = '#f5c6d6';
    ctx.beginPath();
    ctx.moveTo(-5, -45 - bob); ctx.lineTo(5, -45 - bob); ctx.lineTo(10, -4 - bob * 0.25); ctx.lineTo(-10, -4 - bob * 0.25);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2c96b';
    ctx.fillRect(-10, -47 - bob, 20, 4);
    ctx.fillRect(-20, -6 - bob * 0.25, 40, 2.5);

    // Bodice with soft side shading
    ctx.fillStyle = '#d95d87';
    rrect(ctx, -9, -60 - bob, 18, 16, 4); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(-9, -60 - bob, 5, 16);

    // Waving magic wand arm (volumetric tapered sleeve!)
    const wAng = -1.15 + Math.sin(t * 7) * 0.28;
    ctx.save();
    ctx.translate(7, -56 - bob);
    ctx.rotate(wAng);
    if (App.drawLimb) App.drawLimb(ctx, 0, 0, 0, 16, 4.2, 3.0, '#f5c6d6');
    else { ctx.strokeStyle = '#f5c6d6'; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 16); ctx.stroke(); }
    ctx.fillStyle = '#f2c5a4';
    ctx.beginPath(); ctx.arc(0, 18, 3.4, 0, Math.PI * 2); ctx.fill();
    // Magic wand & glowing star tip
    ctx.strokeStyle = '#e8c468'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(16, 26); ctx.stroke();
    ctx.fillStyle = 'rgba(255, 228, 130, 0.45)';
    ctx.beginPath(); ctx.arc(18, 27, 8 + Math.sin(t * 14) * 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe585';
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const a = (p * Math.PI) / 5 - Math.PI / 2;
      const r = p % 2 === 0 ? 5.5 : 2.3;
      if (p === 0) ctx.moveTo(18 + Math.cos(a) * r, 27 + Math.sin(a) * r);
      else ctx.lineTo(18 + Math.cos(a) * r, 27 + Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();

    // Neck + long braided hair + expressive storybook face
    ctx.fillStyle = '#f4cfb3';
    ctx.fillRect(-3.2, -64 - bob, 6.4, 6);
    ctx.fillStyle = '#85532c';
    ctx.beginPath(); ctx.ellipse(-7, -64 - bob, 6.2, 13.5, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4cfb3';
    ctx.beginPath(); ctx.ellipse(0.4, -72.5 - bob, 10.2, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-7.5, -72 - bob, 2.3, 3, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10.2, -71 - bob, 2.0, 1.7, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#996032';
    ctx.beginPath(); ctx.arc(-1.8, -76 - bob, 9.8, Math.PI * 0.85, Math.PI * 1.95); ctx.fill();
    ctx.fillStyle = 'rgba(240, 110, 120, 0.42)';
    ctx.beginPath(); ctx.ellipse(5, -69 - bob, 3.2, 1.9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6e4025'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(2.8, -76.5 - bob); ctx.quadraticCurveTo(5.2, -77.6 - bob, 7.6, -76.4 - bob); ctx.stroke();
    ctx.fillStyle = '#241812';
    ctx.beginPath(); ctx.ellipse(5.4, -73 - bob, 1.7, 1.9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(5.9, -73.7 - bob, 0.65, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#73382e'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(5.5, -68.5 - bob, 2.6, 0.15, 1.3); ctx.stroke();

    // Shiny golden crown
    ctx.fillStyle = '#ffd563';
    ctx.beginPath();
    ctx.moveTo(-8, -81 - bob);
    ctx.lineTo(-9, -91 - bob);
    ctx.lineTo(-3, -85 - bob);
    ctx.lineTo(0, -94 - bob);
    ctx.lineTo(3, -85 - bob);
    ctx.lineTo(9, -91 - bob);
    ctx.lineTo(8, -81 - bob);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e85d88';
    ctx.beginPath(); ctx.arc(0, -84.5 - bob, 1.6, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  };

  App.drawDino = function(x, y, o) {
    const ctx = App.ctx;
    const sc = o.scale || 1;
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const step = Math.sin(walk) * 5;
    const bob = Math.abs(Math.sin(walk)) * 2.5;
    const col = o.color || '#5da86a';
    const belly = o.belly || '#bfe0a6';
    const spike = o.spike || '#f0b654';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);

    if (!o.noShadow) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.ellipse(0, 1, 20, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Tail
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-8, -18 - bob);
    ctx.quadraticCurveTo(-24, -14 - bob, -30, -24 + Math.sin(walk * 0.5) * 3 - bob);
    ctx.quadraticCurveTo(-22, -4 - bob, -4, -9 - bob);
    ctx.closePath(); ctx.fill();
    // Little spikes on back/tail
    ctx.fillStyle = spike;
    for (const [sx, sy] of [[-18, -17], [-11, -24], [-6, -34], [0, -43]]) {
      ctx.beginPath(); ctx.arc(sx, sy - bob, 3.2, Math.PI * 0.7, Math.PI * 1.9); ctx.fill();
    }
    // Cute stubby legs
    ctx.fillStyle = col;
    rrect(ctx, -9 - step, -12, 8, 12, 3); ctx.fill();
    rrect(ctx, 2 + step, -12, 8, 12, 3); ctx.fill();
    // Round tummy body
    ctx.beginPath(); ctx.ellipse(0, -21 - bob, 14, 15, 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = belly;
    ctx.beginPath(); ctx.ellipse(5, -19 - bob, 8.5, 11, 0.15, 0, Math.PI * 2); ctx.fill();
    // Head + friendly snout
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(9, -40 - bob, 11, 9, 0.05, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(18, -38 - bob, 7.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    // Tiny cute arms
    ctx.strokeStyle = col; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(9, -26 - bob); ctx.lineTo(17, -23 - bob + Math.sin(walk) * 3); ctx.stroke();
    // Happy eye & rosy cheek
    ctx.fillStyle = '#1b241c';
    ctx.beginPath(); ctx.arc(13, -42 - bob, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(13.6, -42.6 - bob, 0.65, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(235, 115, 105, 0.45)';
    ctx.beginPath(); ctx.ellipse(17, -37.5 - bob, 2.5, 1.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2e5936'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(18, -36 - bob, 3.2, 0.15, 1.4); ctx.stroke();

    if (o.scarf) {
      ctx.fillStyle = '#d44c3c';
      rrect(ctx, -4, -34 - bob, 20, 6, 3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-2, -30 - bob); ctx.lineTo(-10, -21 - bob); ctx.lineTo(-5, -19 - bob); ctx.lineTo(2, -29 - bob); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };

  App.drawUnicorn = function(x, y, o) {
    const ctx = App.ctx;
    const sc = o.scale || 1;
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const l = Math.sin(walk) * 6;
    const bob = Math.abs(Math.sin(walk)) * 3;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);

    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.ellipse(0, 1, 19, 4, 0, 0, Math.PI * 2); ctx.fill();

    // Rainbow pastel tail
    const tCols = ['#f299b6', '#ffd985', '#a9def0'];
    tCols.forEach((c, i) => {
      ctx.strokeStyle = c; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-14, -20 - bob);
      ctx.quadraticCurveTo(-26, -24 + i * 5 + Math.sin(walk * 0.6) * 3 - bob, -30 + i * 2, -12 + i * 4 - bob);
      ctx.stroke();
    });

    // Legs
    ctx.strokeStyle = '#f8f3eb'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-9, -15 - bob); ctx.lineTo(-9 - l, -2);
    ctx.moveTo(-4, -15 - bob); ctx.lineTo(-4 + l * 0.6, -2);
    ctx.moveTo(8, -15 - bob); ctx.lineTo(8 + l, -2);
    ctx.moveTo(12, -15 - bob); ctx.lineTo(12 - l * 0.6, -2);
    ctx.stroke();

    // Body + neck + head
    ctx.fillStyle = '#fcf8f2';
    ctx.beginPath(); ctx.ellipse(0, -19 - bob, 15, 9.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(7, -20 - bob); ctx.lineTo(13, -38 - bob); ctx.lineTo(20, -34 - bob); ctx.lineTo(14, -16 - bob); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(19, -36 - bob, 8.5, 5.5, 0.25, 0, Math.PI * 2); ctx.fill();

    // Pastel mane
    ctx.fillStyle = '#f299b6';
    ctx.beginPath(); ctx.ellipse(11, -33 - bob, 4.5, 7, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a9def0';
    ctx.beginPath(); ctx.ellipse(9, -27 - bob, 3.8, 5, 0.35, 0, Math.PI * 2); ctx.fill();

    // Golden horn!
    ctx.fillStyle = '#ffd563';
    ctx.beginPath(); ctx.moveTo(19, -40 - bob); ctx.lineTo(28, -51 - bob); ctx.lineTo(23, -38 - bob); ctx.closePath(); ctx.fill();

    // Sweet eye & pink ear
    ctx.fillStyle = '#f299b6';
    ctx.beginPath(); ctx.moveTo(15, -40 - bob); ctx.lineTo(14, -46 - bob); ctx.lineTo(18, -41 - bob); ctx.fill();
    ctx.fillStyle = '#241b24';
    ctx.beginPath(); ctx.arc(21, -37 - bob, 1.4, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  };

  App.drawBunny = function(x, y, o) {
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const hop = o.hop || 0;
    const wiggle = Math.sin((o.t || 0) * 6) * 0.1;
    ctx.save();
    ctx.translate(x, y - hop);
    ctx.scale(dir, 1);

    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath(); ctx.ellipse(0, hop + 1, 11, 3, 0, 0, Math.PI * 2); ctx.fill();

    // Fluffy tail
    ctx.fillStyle = '#f7f2eb';
    ctx.beginPath(); ctx.arc(-11, -7, 4.5, 0, Math.PI * 2); ctx.fill();
    // Body & head
    ctx.beginPath(); ctx.ellipse(-1, -8, 10, 7.5, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(9, -14, 6.8, 0, Math.PI * 2); ctx.fill();
    // Tall ears
    ctx.save();
    ctx.translate(7, -19); ctx.rotate(-0.2 + wiggle);
    ctx.fillStyle = '#f7f2eb'; ctx.beginPath(); ctx.ellipse(0, -8, 2.8, 8.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2b8c2'; ctx.beginPath(); ctx.ellipse(0, -7, 1.4, 5.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(10, -19); ctx.rotate(0.15 - wiggle);
    ctx.fillStyle = '#f7f2eb'; ctx.beginPath(); ctx.ellipse(0, -8, 2.6, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2b8c2'; ctx.beginPath(); ctx.ellipse(0, -7, 1.2, 5.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Eye & pink nose
    ctx.fillStyle = '#241812'; ctx.beginPath(); ctx.arc(12, -15, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f29ea9'; ctx.beginPath(); ctx.arc(15.5, -13, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  App.drawToyTrain = function(x, y, t) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(-42, 2, 74, 5, 0, 0, Math.PI * 2); ctx.fill();

    // Couplings
    ctx.strokeStyle = '#302520'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-24, -10); ctx.lineTo(-98, -10); ctx.stroke();

    // Wagon 2 (blue carrying gift)
    ctx.fillStyle = '#3e5e87';
    rrect(ctx, -112, -24, 34, 16, 3); ctx.fill();
    drawGiftBox(ctx, -104, -24, 18, 12, '#e8a848', '#f7f0d6');

    // Wagon 1 (forest green carrying gift)
    ctx.fillStyle = '#2d634a';
    rrect(ctx, -68, -24, 34, 16, 3); ctx.fill();
    drawGiftBox(ctx, -60, -24, 18, 13, '#b83c36', '#ffd982');

    // Vintage red locomotive engine
    ctx.fillStyle = '#a8342d';
    rrect(ctx, -24, -28, 38, 20, 3); ctx.fill();
    rrect(ctx, -24, -42, 20, 18, 2); ctx.fill();
    ctx.fillStyle = '#f5d27a';
    ctx.fillRect(-26, -44, 24, 4);
    ctx.fillStyle = '#fff0b8';
    ctx.fillRect(-20, -37, 12, 8);
    // Brass chimney
    ctx.fillStyle = '#d9a84c';
    ctx.fillRect(4, -40, 8, 13);
    rrect(ctx, 2, -43, 12, 4, 1.5); ctx.fill();
    // Little warm headlight glow
    ctx.fillStyle = '#ffe59c';
    ctx.beginPath(); ctx.arc(15, -20, 3, 0, Math.PI * 2); ctx.fill();

    // Wheels
    for (const wx of [-104, -86, -60, -42, -16, -2, 10]) {
      ctx.fillStyle = '#241e1b';
      ctx.beginPath(); ctx.arc(wx, -6, wx === -16 ? 7 : 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e5bd6c';
      const ang = t * 12;
      ctx.beginPath(); ctx.arc(wx + Math.cos(ang) * 2, -6 + Math.sin(ang) * 2, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  App.drawToyCar = function(x, y, t, dir) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir || 1, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 1, 26, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // Cute kid driver head + goggles + scarf
    ctx.fillStyle = '#f4cfb3';
    ctx.beginPath(); ctx.arc(-4, -34, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4f3a2a';
    ctx.beginPath(); ctx.arc(-5, -37, 8.8, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#b9e0ff';
    ctx.beginPath(); ctx.arc(2, -35, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffd563'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-10, -28); ctx.quadraticCurveTo(-22, -29 + Math.sin(t * 16) * 3, -30, -26); ctx.stroke();
    // Retro red pedal car body
    ctx.fillStyle = '#c43a32';
    rrect(ctx, -24, -24, 48, 16, 6); ctx.fill();
    ctx.fillStyle = '#f5e2a8';
    ctx.fillRect(-14, -20, 28, 3);
    ctx.fillStyle = '#fff0b8';
    ctx.beginPath(); ctx.arc(24, -16, 3.2, 0, Math.PI * 2); ctx.fill();
    for (const wx of [-14, 14]) {
      ctx.fillStyle = '#241c1a'; ctx.beginPath(); ctx.arc(wx, -7, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8d8bc'; ctx.beginPath(); ctx.arc(wx, -7, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  App.drawPirateKid = function(x, y, o) {
    const ctx = App.ctx;
    const sc = o.scale || 0.78;
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const bob = Math.abs(Math.cos(walk)) * 2.5;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.beginPath(); ctx.ellipse(0, 1, 16, 4.2, 0, 0, Math.PI * 2); ctx.fill();
    // Tapered pirate legs & little boots
    const ls = Math.sin(walk) * 7;
    if (App.drawLimb) {
      App.drawLimb(ctx, -2.5, -24 - bob, -2.5 - ls, -3.5, 4.4, 3.3, '#221c19');
      App.drawLimb(ctx, 2.5, -24 - bob, 2.5 + ls, -3.5, 4.4, 3.3, '#2b2421');
    }
    if (App.drawBoot) {
      App.drawBoot(ctx, -2.5 - ls, -3, 0, '#1e1612', false, null);
      App.drawBoot(ctx, 2.5 + ls, -3, 0, '#2a1c15', false, null);
    }
    // Striped coat with soft side shading
    ctx.fillStyle = '#a8342d';
    rrect(ctx, -11.5, -54 - bob, 23, 32, 5); ctx.fill();
    ctx.fillStyle = '#f2e8d4';
    ctx.fillRect(-10.5, -44 - bob, 21, 4); ctx.fillRect(-10.5, -34 - bob, 21, 4);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(-11.5, -54 - bob, 6, 32);
    // Neck + head + ear + nose + eyepatch
    ctx.fillStyle = '#f2c8a4';
    ctx.fillRect(-3, -59 - bob, 6, 6);
    ctx.beginPath(); ctx.ellipse(0.4, -68 - bob, 10.2, 10.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-7.5, -67.5 - bob, 2.2, 2.8, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10.1, -67 - bob, 2.0, 1.7, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1d1614'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-9.5, -70 - bob); ctx.lineTo(10, -69 - bob); ctx.stroke();
    ctx.fillStyle = '#1d1614';
    ctx.beginPath(); ctx.arc(5, -69.5 - bob, 3.1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6e3a2d'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(5.5, -64.5 - bob, 2.6, 0.2, 1.3); ctx.stroke();
    // Pirate tricorne hat
    ctx.fillStyle = '#242024';
    ctx.beginPath(); ctx.moveTo(-16, -74 - bob); ctx.quadraticCurveTo(0, -92 - bob, 16, -74 - bob); ctx.lineTo(11, -70 - bob); ctx.lineTo(-11, -70 - bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd563'; ctx.beginPath(); ctx.arc(0, -77 - bob, 2.3, 0, Math.PI * 2); ctx.fill();
    // Tapered spyglass arm & hand
    ctx.save(); ctx.translate(6, -50 - bob); ctx.rotate(o.lookUp ? -1.65 : -1.05);
    if (App.drawLimb) App.drawLimb(ctx, 0, 0, 2, 16, 4.4, 3.2, '#a8342d');
    ctx.fillStyle = '#f2c8a4'; ctx.beginPath(); ctx.arc(2, 17, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d4a34c'; rrect(ctx, -2, 14, 16, 6, 2); ctx.fill();
    ctx.restore();
    ctx.restore();
  };

  App.drawKnightKid = function(x, y, o) {
    const ctx = App.ctx;
    const sc = o.scale || 0.78;
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const hop = Math.abs(Math.sin(walk)) * 5.2;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.beginPath(); ctx.ellipse(0, 1, 18, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // Red cape fluttering
    ctx.fillStyle = '#c43a32';
    ctx.beginPath(); ctx.moveTo(-4, -52 - hop); ctx.quadraticCurveTo(-24, -44 - hop, -28, -22 - hop); ctx.lineTo(-10, -24 - hop); ctx.closePath(); ctx.fill();
    // Tapered knight legs & boots
    const ls = Math.sin(walk) * 6;
    if (App.drawLimb) {
      App.drawLimb(ctx, -2.5, -24 - hop, -4.5 - ls, -3.5, 4.2, 3.2, '#353c4a');
      App.drawLimb(ctx, 2.5, -24 - hop, 5.5 + ls, -3.5, 4.2, 3.2, '#475061');
    }
    if (App.drawBoot) {
      App.drawBoot(ctx, -4.5 - ls, -3, 0, '#2a2420', false, null);
      App.drawBoot(ctx, 5.5 + ls, -3, 0, '#362d26', false, null);
    }
    // Hobby horse stick & cute head!
    ctx.strokeStyle = '#875732'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-14, -14 - hop); ctx.lineTo(22, -46 - hop); ctx.stroke();
    ctx.fillStyle = '#a66f42';
    ctx.beginPath(); ctx.ellipse(24, -48 - hop, 8.5, 5.5, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c361d'; ctx.beginPath(); ctx.arc(21, -54 - hop, 3, 0, Math.PI * 2); ctx.fill();
    // Tunic with shading, neck, face & shiny helmet
    ctx.fillStyle = '#9aa5b5';
    rrect(ctx, -10.5, -54 - hop, 21, 30, 5); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(-10.5, -54 - hop, 6, 30);
    ctx.fillStyle = '#c43a32'; ctx.fillRect(-2, -52 - hop, 4, 24);
    ctx.fillStyle = '#f2c8a4';
    ctx.fillRect(-3, -59 - hop, 6, 6);
    ctx.beginPath(); ctx.ellipse(0.4, -68 - hop, 9.8, 10.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9.8, -67 - hop, 1.9, 1.6, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241812'; ctx.beginPath(); ctx.ellipse(5, -69 - hop, 1.5, 1.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(5.4, -69.6 - hop, 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b4bfcc';
    ctx.beginPath(); ctx.arc(0, -72 - hop, 12, Math.PI, 0); ctx.fill();
    ctx.fillRect(-13, -74 - hop, 26, 5);
    ctx.fillStyle = '#e85d50';
    ctx.beginPath(); ctx.ellipse(0, -86 - hop, 4, 6, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  // ==================== OUTDOOR VILLAGE & HIGH-SKY PROPS ====================

  App.drawOliebollenCart = function(x, y, t) {
    // Classic Dutch vintage oliebollenkraam with warm striped awning & glowing bulbs!
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    // Warm glow pool on snow around cart
    const cg = ctx.createRadialGradient(0, -24, 6, 0, -24, 64);
    cg.addColorStop(0, 'rgba(255, 212, 122, 0.34)');
    cg.addColorStop(1, 'rgba(255, 180, 82, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(0, -14, 64, 34, 0, 0, Math.PI * 2); ctx.fill();

    // Cart body
    ctx.fillStyle = '#6b2c26';
    rrect(ctx, -38, -44, 76, 40, 4); ctx.fill();
    // Glowing warm service window
    ctx.fillStyle = '#ffdf92';
    ctx.fillRect(-28, -36, 56, 17);
    // Counter ledge with golden oliebollen mound!
    ctx.fillStyle = '#e8d8bc';
    ctx.fillRect(-32, -20, 64, 4);
    ctx.fillStyle = '#a86022';
    for (const ox of [-10, -3, 4, 11, -6, 1, 7, 0]) {
      ctx.beginPath(); ctx.arc(ox, ox % 2 === 0 ? -22 : -25, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    // Red & cream striped vintage awning
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#b83c32' : '#f5ebd6';
      ctx.fillRect(-42 + i * 14, -52, 14, 11);
    }
    // Tiny warm glowing bulbs under awning
    for (let i = 0; i < 5; i++) {
      const tw = 0.7 + 0.3 * Math.sin(t * 3 + i * 1.4);
      ctx.fillStyle = `rgba(255, 240, 175, ${tw})`;
      ctx.beginPath(); ctx.arc(-34 + i * 17, -41, 2, 0, Math.PI * 2); ctx.fill();
    }
    // Chimney flue
    ctx.fillStyle = '#3b3330';
    ctx.fillRect(22, -62, 6, 12);
    // Wheels
    for (const wx of [-24, 24]) {
      ctx.fillStyle = '#261e1a';
      ctx.beginPath(); ctx.arc(wx, -3, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d4a44e';
      ctx.beginPath(); ctx.arc(wx, -3, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  App.drawHotAirBalloon = function(x, y, t, cols) {
    const ctx = App.ctx;
    const c1 = cols?.[0] || '#c95b42';
    const c2 = cols?.[1] || '#f0cf88';
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 0.8) * 5);
    // Ropes & wicker basket
    ctx.strokeStyle = 'rgba(220,200,175,0.5)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-4, 14); ctx.lineTo(-3, 24); ctx.moveTo(4, 14); ctx.lineTo(3, 24); ctx.stroke();
    ctx.fillStyle = '#734b28';
    rrect(ctx, -5, 24, 10, 7, 1.5); ctx.fill();
    // Subtle flickering burner glow!
    const bg = ctx.createRadialGradient(0, 18, 1, 0, 18, 14);
    bg.addColorStop(0, `rgba(255, 215, 110, ${0.45 + Math.sin(t * 7) * 0.25})`);
    bg.addColorStop(1, 'rgba(255, 175, 70, 0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 18, 14, 0, Math.PI * 2); ctx.fill();
    // Envelope stripes
    ctx.fillStyle = c1;
    ctx.beginPath(); ctx.arc(0, -2, 18, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-6, 16); ctx.lineTo(6, 16); ctx.lineTo(14, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c2;
    ctx.beginPath(); ctx.ellipse(0, -2, 8.5, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  App.drawSantaSleigh = function(x, y, t) {
    // Graceful distant silhouette of Santa's sleigh pulled by two tiny reindeer!
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 1.4) * 3);
    ctx.fillStyle = '#182235';
    // Sleigh runners & body
    ctx.strokeStyle = '#182235'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-28, 8); ctx.lineTo(-4, 8); ctx.quadraticCurveTo(2, 8, 3, 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-26, 4); ctx.lineTo(-8, 4); ctx.lineTo(-4, -3); ctx.lineTo(-14, -3); ctx.lineTo(-18, 0); ctx.lineTo(-27, -2); ctx.closePath(); ctx.fill();
    // Tiny Santa + sack silhouette
    ctx.beginPath(); ctx.arc(-16, -6, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-22, -4, 4, 0, Math.PI * 2); ctx.fill();
    // Reins
    ctx.strokeStyle = 'rgba(255, 224, 140, 0.35)'; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(-4, -1); ctx.lineTo(44, -2); ctx.stroke();
    // Two prancing reindeer silhouettes
    for (const [rx, ry, ph] of [[18, 1, 0], [40, -1, 1.4]]) {
      const l = Math.sin(t * 9 + ph) * 3;
      ctx.fillStyle = '#1a2438';
      ctx.beginPath(); ctx.ellipse(rx, ry, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(rx + 7, ry - 4, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1a2438'; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(rx - 4, ry + 2); ctx.lineTo(rx - 7 - l, ry + 7);
      ctx.moveTo(rx + 4, ry + 2); ctx.lineTo(rx + 7 + l, ry + 7);
      ctx.moveTo(rx + 6, ry - 6); ctx.lineTo(rx + 4, ry - 11);
      ctx.moveTo(rx + 8, ry - 6); ctx.lineTo(rx + 10, ry - 11);
      ctx.stroke();
    }
    // Cute tiny glowing Rudolph red nose on the lead reindeer!
    ctx.fillStyle = 'rgba(255, 95, 85, 0.55)';
    ctx.beginPath(); ctx.arc(49, -5, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff6b5f';
    ctx.beginPath(); ctx.arc(49, -5, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  App.drawAirship = function(x, y, t) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 0.6) * 2.5);
    ctx.fillStyle = '#2d3b54';
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-24, -6); ctx.lineTo(-32, -12); ctx.lineTo(-28, 0); ctx.lineTo(-32, 10); ctx.lineTo(-24, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4c5f7d';
    ctx.beginPath(); ctx.ellipse(0, -3, 20, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e2736';
    rrect(ctx, -7, 11, 14, 5, 1.5); ctx.fill();
    ctx.fillStyle = Math.sin(t * 5) > 0.2 ? '#ffe59c' : 'rgba(255,220,130,0.4)';
    ctx.beginPath(); ctx.arc(0, 13.5, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  App.drawBalloon = function(x, y, col, stringLen, sway) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(sway || 0);
    ctx.strokeStyle = 'rgba(245, 232, 210, 0.52)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.quadraticCurveTo(Math.sin(sway * 10) * 6, 14 + stringLen * 0.5, 0, 14 + stringLen); ctx.stroke();
    ctx.fillStyle = col || '#d9534f';
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 14.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-2, 14); ctx.lineTo(2, 14); ctx.lineTo(0, 17); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.beginPath(); ctx.ellipse(-4, -5, 3, 5, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  App.drawPaperPlane = function(x, y, ang) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang || 0);
    ctx.fillStyle = '#f2e8d4';
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-14, -9); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d4c5ab';
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-8, 0); ctx.lineTo(-12, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  App.drawKite = function(x, y, t, ax, ay) {
    const ctx = App.ctx;
    ctx.save();
    ctx.strokeStyle = 'rgba(245, 240, 228, 0.45)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + x) * 0.5, (ay + y) * 0.5 + 16, x, y); ctx.stroke();
    ctx.translate(x, y);
    ctx.rotate(0.28 + Math.sin(t * 2.4) * 0.14);
    ctx.fillStyle = '#e8684c';
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(10, 0); ctx.lineTo(0, 14); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd563';
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(10, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    // Fluttering kite tail with little bows
    ctx.strokeStyle = '#f5ebd6'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.quadraticCurveTo(-8 + Math.sin(t * 5) * 4, 24, -14 + Math.sin(t * 4) * 5, 34);
    ctx.stroke();
    ctx.fillStyle = '#e8a848';
    ctx.beginPath(); ctx.arc(-6, 22, 2, 0, Math.PI * 2); ctx.arc(-11, 29, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  // ==================== CALM LONG-STAY SCENE HELPERS ====================

  App.drawSleepingDog = function(x, y, t, col, earCol) {
    const ctx = App.ctx;
    const c = col || '#70492f';
    const ec = earCol || '#4d2f1c';
    const breath = Math.sin(t * 1.4) * 0.8;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(0, -5 - breath * 0.3, 19, 8.5 + breath * 0.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(13, -7, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ec;
    ctx.beginPath(); ctx.ellipse(11, -4, 3.2, 5.5, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    const wag = Math.sin(t * 0.38) > 0.85 ? Math.sin(t * 8) * 3.5 : 0.4;
    ctx.beginPath(); ctx.moveTo(-16, -4); ctx.lineTo(-22, -6 + wag); ctx.stroke();
    ctx.fillStyle = '#1f140d';
    ctx.beginPath(); ctx.arc(18, -6.5, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#241710'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(14.5, -8.5, 1.8, 0.1, Math.PI - 0.1); ctx.stroke();
    ctx.restore();
  };

  App.drawSittingChild = function(x, y, o) {
    const ctx = App.ctx;
    const sc = o.scale || 0.72;
    const dir = o.dir || 1;
    const t = o.t || 0;
    const coat = o.coat || '#c95e52';
    const hat = o.hat || '#3d6370';
    const skin = o.skin || '#f2c8a6';
    const bob = Math.sin(t * 1.6) * 0.8;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.beginPath(); ctx.ellipse(0, 2, 18, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // Sitting tapered legs stretched forward + cute little boots
    if (App.drawLimb) {
      App.drawLimb(ctx, -1, -9, 17, -4.5, 4.6, 3.6, '#282321');
      App.drawLimb(ctx, 2, -8, 19, -4.2, 4.6, 3.6, '#36302d');
    }
    if (App.drawBoot) {
      App.drawBoot(ctx, 18, -3.5, 0, '#5c3c28', false, null);
    }
    // Cozy shaded jumper body + knit rib hem
    ctx.fillStyle = coat;
    rrect(ctx, -11.5, -34.5 - bob, 23, 27, 7); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(-11.5, -31 - bob, 6, 20);
    ctx.fillStyle = 'rgba(255,244,218,0.25)';
    ctx.fillRect(-10, -11.5 - bob, 20, 3);
    // Tapered reaching play arm & cute mitten/hand
    const reach = o.arm !== undefined ? o.arm : Math.sin(t * 1.3) * 0.14;
    ctx.save();
    ctx.translate(6, -27 - bob); ctx.rotate(-0.45 + reach);
    if (App.drawLimb) App.drawLimb(ctx, 0, 0, 15.5, 3.8, 4.2, 3.0, coat);
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(16.8, 4.1, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Neck + sweet oval head + ear + nose + brows + catchlight eye + ribbed beanie
    ctx.fillStyle = skin;
    ctx.fillRect(-2.8, -39 - bob, 6.2, 6);
    ctx.beginPath(); ctx.ellipse(0.8, -46.5 - bob, 10.4, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-7.2, -46 - bob, 2.3, 2.9, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10.8, -45.2 - bob, 2.1, 1.8, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5c3c28'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(3.5, -50 - bob); ctx.quadraticCurveTo(6, -51 - bob, 8.5, -49.8 - bob); ctx.stroke();
    ctx.fillStyle = '#241812'; ctx.beginPath(); ctx.ellipse(6.5, -46.4 - bob, 1.6, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(7.0, -47.0 - bob, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(235, 115, 100, 0.42)';
    ctx.beginPath(); ctx.ellipse(6.5, -42.5 - bob, 3.0, 1.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hat;
    ctx.beginPath(); ctx.arc(0, -50.5 - bob, 11.2, Math.PI, 0); ctx.fill();
    rrect(ctx, -11.5, -53.5 - bob, 23, 5.2, 2.5); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1;
    for (let kx = -8; kx <= 8; kx += 4) {
      ctx.beginPath(); ctx.moveTo(kx, -53.2 - bob); ctx.lineTo(kx, -48.6 - bob); ctx.stroke();
    }
    ctx.fillStyle = '#f5ead4'; ctx.beginPath(); ctx.arc(0, -62.5 - bob, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  App.drawGluhweinStall = function(x, y, t) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    // Warm glow spilling across snow
    const g = ctx.createRadialGradient(0, -24, 6, 0, -24, 66);
    g.addColorStop(0, 'rgba(255, 206, 116, 0.44)');
    g.addColorStop(1, 'rgba(255, 180, 82, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, -14, 66, 36, 0, 0, Math.PI * 2); ctx.fill();
    // Wooden stall body & counter
    ctx.fillStyle = '#5c341f'; ctx.fillRect(-30, -26, 60, 26);
    ctx.fillStyle = '#754428'; rrect(ctx, -33, -29, 66, 6, 2); ctx.fill();
    // Warm lit interior window
    ctx.fillStyle = 'rgba(255, 218, 140, 0.8)';
    ctx.fillRect(-25, -48, 50, 20);
    // Little wooden posts
    ctx.fillStyle = '#472816';
    ctx.fillRect(-29, -54, 4, 28);
    ctx.fillRect(25, -54, 4, 28);
    // Cozy shopkeeper silhouette
    ctx.fillStyle = '#3b2824';
    ctx.beginPath(); ctx.arc(0, -39, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-6, -34, 12, 8);
    // Striped red-cream holiday awning & snow roof
    ctx.fillStyle = '#8f2d2a';
    ctx.beginPath(); ctx.moveTo(-36, -50); ctx.lineTo(-28, -64); ctx.lineTo(28, -64); ctx.lineTo(36, -50); ctx.closePath(); ctx.fill();
    for (let sx = -24; sx <= 16; sx += 16) {
      ctx.fillStyle = '#f2e6cf';
      ctx.fillRect(sx, -56, 8, 6);
    }
    ctx.fillStyle = '#eef5fc';
    ctx.beginPath(); ctx.moveTo(-34, -55); ctx.lineTo(-27, -66); ctx.lineTo(27, -66); ctx.lineTo(34, -55); ctx.lineTo(26, -59); ctx.lineTo(-26, -59); ctx.closePath(); ctx.fill();
    // Pine garland + twinkling fairy bulbs along front beam
    ctx.strokeStyle = '#20452e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-29, -50); ctx.quadraticCurveTo(0, -45, 29, -50); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const bx = -20 + i * 10;
      const tw = 0.65 + 0.35 * Math.sin(t * 2.5 + i * 1.4);
      ctx.fillStyle = `rgba(255, 232, 150, ${tw})`;
      ctx.beginPath(); ctx.arc(bx, -48 + (i % 2) * 2, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  App.drawVillageTree = function(x, y, t) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    const glow = ctx.createRadialGradient(0, -44, 6, 0, -44, 58);
    glow.addColorStop(0, 'rgba(255, 222, 138, 0.28)');
    glow.addColorStop(1, 'rgba(255, 198, 96, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, -44, 58, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#472816'; ctx.fillRect(-4, -14, 8, 14);
    for (const [ty, tw, th, col] of [[-12, 54, 34, '#1b3f2c'], [-34, 44, 32, '#224f36'], [-54, 32, 28, '#286040'], [-70, 20, 22, '#2f6e49']]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(-tw / 2, ty); ctx.lineTo(0, ty - th); ctx.lineTo(tw / 2, ty); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(235, 245, 255, 0.45)';
      ctx.beginPath(); ctx.moveTo(-tw * 0.22, ty - th + 10); ctx.lineTo(0, ty - th); ctx.lineTo(tw * 0.22, ty - th + 10); ctx.closePath(); ctx.fill();
    }
    const pts = [[-16, -20], [14, -22], [0, -34], [-12, -44], [11, -46], [-5, -62], [6, -64], [0, -76]];
    pts.forEach(([bx, by], i) => {
      const tw = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.1);
      ctx.fillStyle = i % 2 === 0 ? `rgba(255,222,128,${0.7 + tw * 0.3})` : `rgba(255,152,102,${0.6 + tw * 0.4})`;
      ctx.beginPath(); ctx.arc(bx, by, 1.9, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#ffe082';
    ctx.beginPath(); ctx.arc(0, -94, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  App.drawParkBenchCouple = function(x, y, t) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    // Wooden bench legs & slats
    ctx.fillStyle = '#3b2618';
    ctx.fillRect(-20, -10, 3.5, 10);
    ctx.fillRect(16.5, -10, 3.5, 10);
    ctx.fillStyle = '#5c3b26';
    ctx.fillRect(-23, -13, 46, 4);
    ctx.fillRect(-23, -24, 46, 4);
    ctx.fillRect(-23, -19, 46, 3);
    // Tiny snow dusting on bench corners
    ctx.fillStyle = '#eef5fc';
    ctx.fillRect(-22, -26, 12, 2.5);
    ctx.fillRect(11, -26, 11, 2.5);
    // Cozy couple silhouettes leaning gently together!
    const sway = Math.sin(t * 0.7) * 0.04;
    ctx.save(); ctx.translate(-7, -13); ctx.rotate(0.14 + sway);
    ctx.fillStyle = '#243248';
    ctx.beginPath(); ctx.ellipse(0, -11, 6.2, 10.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -25, 5.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.translate(6, -13); ctx.rotate(-0.14 - sway);
    ctx.fillStyle = '#472c38';
    ctx.beginPath(); ctx.ellipse(0, -10, 5.8, 9.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -23, 5.0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Shared warm scarf draped across both
    ctx.strokeStyle = '#d98a52'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-11, -30); ctx.quadraticCurveTo(0, -27, 10, -29); ctx.stroke();
    ctx.restore();
  };

  App.drawSnowFort = function(x, y, t) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    // Stacked snow bricks wall
    ctx.fillStyle = '#e8f1fa';
    rrect(ctx, -28, -14, 56, 14, 5); ctx.fill();
    rrect(ctx, -22, -24, 18, 12, 4); ctx.fill();
    rrect(ctx, 4, -24, 18, 12, 4); ctx.fill();
    ctx.fillStyle = 'rgba(155, 182, 210, 0.45)';
    ctx.fillRect(-26, -7, 52, 2);
    // Tiny cute fluttering red pennant flag
    ctx.strokeStyle = '#5c3c24'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-18, -24); ctx.lineTo(-18, -44); ctx.stroke();
    ctx.fillStyle = '#c4423a';
    const fl = Math.sin(t * 4) * 2.5;
    ctx.beginPath(); ctx.moveTo(-18, -44); ctx.lineTo(-4, -40 + fl); ctx.lineTo(-18, -35); ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  App.drawCamperTruck = function(x, y, t) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    // Warm serving glow on snow
    const g = ctx.createRadialGradient(4, -20, 6, 4, -20, 62);
    g.addColorStop(0, 'rgba(255, 212, 124, 0.36)');
    g.addColorStop(1, 'rgba(255, 184, 88, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(4, -14, 62, 30, 0, 0, Math.PI * 2); ctx.fill();
    // Wheels
    ctx.fillStyle = '#1f232b';
    ctx.beginPath(); ctx.arc(-22, -5, 7.5, 0, Math.PI * 2); ctx.arc(20, -5, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d4cbb8';
    ctx.beginPath(); ctx.arc(-22, -5, 3, 0, Math.PI * 2); ctx.arc(20, -5, 3, 0, Math.PI * 2); ctx.fill();
    // Retro two-tone cream & pine camper body
    ctx.fillStyle = '#2d5444';
    rrect(ctx, -38, -28, 76, 23, 6); ctx.fill();
    ctx.fillStyle = '#f0e4cd';
    rrect(ctx, -38, -46, 70, 22, 7); ctx.fill();
    // Serving hatch glowing warmly
    ctx.fillStyle = 'rgba(255, 222, 145, 0.9)';
    ctx.fillRect(-16, -40, 32, 16);
    // Tiny angled hatch roof & fairy bulbs
    ctx.fillStyle = '#b54638';
    ctx.beginPath(); ctx.moveTo(-20, -40); ctx.lineTo(20, -40); ctx.lineTo(26, -46); ctx.lineTo(-14, -46); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const tw = 0.6 + 0.4 * Math.sin(t * 2.8 + i * 1.3);
      ctx.fillStyle = `rgba(255, 235, 162, ${tw})`;
      ctx.beginPath(); ctx.arc(-14 + i * 10, -43, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    // Snow cap
    ctx.fillStyle = '#eef5fc';
    rrect(ctx, -34, -49, 62, 4, 2); ctx.fill();
    ctx.restore();
  };

  App.drawIceLanterns = function(xs, y, t) {
    const ctx = App.ctx;
    xs.forEach((lx, i) => {
      const fl = 0.78 + Math.sin(t * 6.5 + i * 2.1) * 0.22;
      const g = ctx.createRadialGradient(lx, y - 5, 2, lx, y - 5, 26 * fl);
      g.addColorStop(0, 'rgba(255, 212, 122, 0.42)');
      g.addColorStop(1, 'rgba(255, 185, 92, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(lx, y - 3, 26 * fl, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(222, 238, 250, 0.78)';
      rrect(ctx, lx - 5.5, y - 10, 11, 10, 3); ctx.fill();
      ctx.fillStyle = '#ffdb78';
      ctx.beginPath(); ctx.arc(lx, y - 5, 2.3 * fl, 0, Math.PI * 2); ctx.fill();
    });
  };

  // Subtle kids' hide-and-seek items tucked gently around the room!
  App.HIDE_SEEK_ITEMS = [
    'red_hat_chimney',
    'squirrel_tree',
    'golden_star_shelf',
    'teddy_chair',
    'gingerbread_sill',
    'mini_car_table',
    'mouse_basket'
  ];

  App.drawHideSeekItem = function(ctx, hs, t) {
    if (!hs || !hs.id) return;
    const peekCycle = Math.sin(t * 0.42);
    const peek = peekCycle > -0.35 ? Math.min(1, (peekCycle + 0.35) / 0.5) : 0.12;
    const gentleFade = hs.t < 2 ? hs.t / 2 : 1;
    ctx.save();
    ctx.globalAlpha = gentleFade;
    if (hs.id === 'red_hat_chimney') {
      // Tiny red pom-pom hat peeking from behind chimney right edge
      const px = 200 + peek * 11, py = 460;
      ctx.fillStyle = '#c43e36';
      ctx.beginPath(); ctx.arc(px, py, 9, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#f5ead4';
      ctx.fillRect(px - 9, py - 2, 18, 4);
      ctx.beginPath(); ctx.arc(px, py - 10, 3, 0, Math.PI * 2); ctx.fill();
    } else if (hs.id === 'squirrel_tree') {
      // Tiny squirrel peeking behind left branch of larger Christmas tree
      const sx = 1114 - peek * 8, sy = 606;
      if (App.drawSquirrel) App.drawSquirrel(sx, sy, { dir: -1, sit: true, t });
    } else if (hs.id === 'golden_star_shelf') {
      // Glowing little golden star tucked on bookshelf 3rd shelf
      const pulse = 0.75 + 0.25 * Math.sin(t * 2.5);
      ctx.save(); ctx.translate(284, 398); ctx.rotate(Math.sin(t * 0.8) * 0.15);
      ctx.fillStyle = `rgba(255, 224, 125, ${0.35 * pulse})`;
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe078';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? 7 : 3;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill(); ctx.restore();
    } else if (hs.id === 'teddy_chair') {
      // Cute mini teddy bear peeking beneath the right armchair
      const tx = 750, ty = 609;
      ctx.fillStyle = '#9c683d';
      ctx.beginPath(); ctx.arc(tx, ty - 8, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(tx - 5, ty - 14, 2.8, 0, Math.PI * 2); ctx.arc(tx + 5, ty - 14, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d4a67a'; ctx.beginPath(); ctx.ellipse(tx, ty - 6, 3.2, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1f1510';
      ctx.beginPath(); ctx.arc(tx - 2.4, ty - 9, 1.1, 0, Math.PI * 2); ctx.arc(tx + 2.4, ty - 9, 1.1, 0, Math.PI * 2); ctx.fill();
    } else if (hs.id === 'gingerbread_sill') {
      // Mini gingerbread friend standing cheerfully beside left plant on windowsill
      const gx = 434, gy = 478;
      ctx.fillStyle = '#b5743c';
      ctx.beginPath(); ctx.arc(gx, gy - 14, 4.5, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, gx - 4, gy - 10, 8, 8, 2); ctx.fill();
      ctx.strokeStyle = '#b5743c'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gx - 7, gy - 8); ctx.lineTo(gx + 7, gy - 8); ctx.stroke();
      ctx.fillStyle = '#c43e36'; ctx.beginPath(); ctx.arc(gx, gy - 7, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2d1c12'; ctx.beginPath(); ctx.arc(gx - 1.5, gy - 14.5, 0.9, 0, Math.PI * 2); ctx.arc(gx + 1.5, gy - 14.5, 0.9, 0, Math.PI * 2); ctx.fill();
    } else if (hs.id === 'mini_car_table') {
      // Cute tiny blue wooden toy car parked beneath the borrel table
      const cx = 868, cy = 638;
      ctx.fillStyle = '#4f7ca8';
      rrect(ctx, cx - 12, cy - 9, 24, 7, 2); ctx.fill();
      rrect(ctx, cx - 7, cy - 15, 13, 7, 2); ctx.fill();
      ctx.fillStyle = '#22262e';
      ctx.beginPath(); ctx.arc(cx - 7, cy - 2, 3.2, 0, Math.PI * 2); ctx.arc(cx + 7, cy - 2, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (hs.id === 'mouse_basket') {
      // Tiny grey mouse peeking out beside firewood basket with a tiny cheese wedge
      const mx = 52 + peek * 6, my = 638;
      ctx.fillStyle = '#8b8d94';
      ctx.beginPath(); ctx.ellipse(mx, my - 4, 6.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(mx + 4, my - 8.5, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2b8b8'; ctx.beginPath(); ctx.arc(mx + 4, my - 8.5, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f0cb5c';
      ctx.beginPath(); ctx.moveTo(mx + 9, my - 1); ctx.lineTo(mx + 16, my - 1); ctx.lineTo(mx + 13, my - 6); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };
})();
