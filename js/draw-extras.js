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

    // Bodice
    ctx.fillStyle = '#d95d87';
    rrect(ctx, -9, -60 - bob, 18, 16, 4); ctx.fill();

    // Waving magic wand arm
    const wAng = -1.15 + Math.sin(t * 7) * 0.28;
    ctx.save();
    ctx.translate(7, -56 - bob);
    ctx.rotate(wAng);
    ctx.strokeStyle = '#f5c6d6'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 16); ctx.stroke();
    ctx.fillStyle = '#f2c5a4';
    ctx.beginPath(); ctx.arc(0, 18, 3.2, 0, Math.PI * 2); ctx.fill();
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

    // Long braided hair + sweet head
    ctx.fillStyle = '#85532c';
    ctx.beginPath(); ctx.ellipse(-7, -64 - bob, 6, 13, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4cfb3';
    ctx.beginPath(); ctx.arc(0, -72 - bob, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#996032';
    ctx.beginPath(); ctx.arc(-2, -76 - bob, 9.5, Math.PI * 0.9, Math.PI * 1.95); ctx.fill();
    ctx.fillStyle = 'rgba(240, 110, 120, 0.45)';
    ctx.beginPath(); ctx.ellipse(5, -69 - bob, 3, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241812';
    ctx.beginPath(); ctx.arc(5, -73 - bob, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#73382e'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(5.5, -68.5 - bob, 2.8, 0.1, 1.3); ctx.stroke();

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
    const bob = Math.abs(Math.sin(walk)) * 3.5;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 1, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
    // Legs
    ctx.strokeStyle = '#2b2421'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
    const ls = Math.sin(walk) * 7;
    ctx.beginPath(); ctx.moveTo(-2, -24 - bob); ctx.lineTo(-2 - ls, -3); ctx.moveTo(2, -24 - bob); ctx.lineTo(2 + ls, -3); ctx.stroke();
    // Striped coat
    ctx.fillStyle = '#a8342d';
    rrect(ctx, -11, -54 - bob, 22, 32, 4); ctx.fill();
    ctx.fillStyle = '#f2e8d4';
    ctx.fillRect(-10, -44 - bob, 20, 4); ctx.fillRect(-10, -34 - bob, 20, 4);
    // Head + eyepatch
    ctx.fillStyle = '#f2c8a4';
    ctx.beginPath(); ctx.arc(0, -68 - bob, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1d1614'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-10, -70 - bob); ctx.lineTo(10, -69 - bob); ctx.stroke();
    ctx.fillStyle = '#1d1614';
    ctx.beginPath(); ctx.arc(5, -69.5 - bob, 3, 0, Math.PI * 2); ctx.fill();
    // Pirate tricorne hat
    ctx.fillStyle = '#242024';
    ctx.beginPath(); ctx.moveTo(-16, -74 - bob); ctx.quadraticCurveTo(0, -92 - bob, 16, -74 - bob); ctx.lineTo(11, -70 - bob); ctx.lineTo(-11, -70 - bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd563'; ctx.beginPath(); ctx.arc(0, -77 - bob, 2.2, 0, Math.PI * 2); ctx.fill();
    // Spyglass arm
    ctx.save(); ctx.translate(6, -50 - bob); ctx.rotate(o.lookUp ? -1.65 : -1.05);
    ctx.strokeStyle = '#a8342d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2, 16); ctx.stroke();
    ctx.fillStyle = '#d4a34c'; rrect(ctx, -2, 14, 16, 6, 2); ctx.fill();
    ctx.restore();
    ctx.restore();
  };

  App.drawKnightKid = function(x, y, o) {
    const ctx = App.ctx;
    const sc = o.scale || 0.78;
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const hop = Math.abs(Math.sin(walk)) * 6;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc, sc);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 1, 18, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    // Red cape fluttering
    ctx.fillStyle = '#c43a32';
    ctx.beginPath(); ctx.moveTo(-4, -52 - hop); ctx.quadraticCurveTo(-24, -44 - hop, -28, -22 - hop); ctx.lineTo(-10, -24 - hop); ctx.closePath(); ctx.fill();
    // Legs
    ctx.strokeStyle = '#404856'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-2, -24 - hop); ctx.lineTo(-5 - Math.sin(walk) * 5, -3); ctx.moveTo(3, -24 - hop); ctx.lineTo(6 + Math.sin(walk) * 5, -3); ctx.stroke();
    // Hobby horse stick & cute head!
    ctx.strokeStyle = '#875732'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-14, -14 - hop); ctx.lineTo(22, -46 - hop); ctx.stroke();
    ctx.fillStyle = '#a66f42';
    ctx.beginPath(); ctx.ellipse(24, -48 - hop, 8.5, 5.5, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c361d'; ctx.beginPath(); ctx.arc(21, -54 - hop, 3, 0, Math.PI * 2); ctx.fill();
    // Tunic & shiny helmet
    ctx.fillStyle = '#9aa5b5';
    rrect(ctx, -10, -54 - hop, 20, 30, 4); ctx.fill();
    ctx.fillStyle = '#c43a32'; ctx.fillRect(-2, -52 - hop, 4, 24);
    ctx.fillStyle = '#f2c8a4'; ctx.beginPath(); ctx.arc(0, -68 - hop, 10, 0, Math.PI * 2); ctx.fill();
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
})();
