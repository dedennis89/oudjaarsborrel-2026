(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});
  const { room, clamp } = App;

  // 16 iconic, unmistakably recognizable recurring winter characters (varied height, build, accessories & palettes!)
  const OUTFITS = [
    { name: 'Bram', coat: '#b8322c', scarf: '#f0c454', scarfStripe: '#fff5d4', hat: '#e0a938', pomColor: '#fff5d4', skin: '#f0c5a4', pants: '#2c2725', hair: '#4a3122', shoes: '#2b1b14', garment: 'coat', hairStyle: 'short', hatStyle: 'beanie', hMul: 1.03, wMul: 1.02 },
    { name: 'Kees', coat: '#245e4b', scarf: '#d9483b', scarfStripe: '#f2e8d0', plaidScarf: true, hat: '#e06b2d', pomColor: '#f7e5be', skin: '#e8b792', pants: '#262b33', hair: '#2e1d16', shoes: '#1f1612', garment: 'puffer', hairStyle: 'short', hatStyle: 'beanie', beard: true, hMul: 1.08, wMul: 1.1 },
    { name: 'Lotte', coat: '#2d5396', scarf: '#f5d47a', hat: '#c93832', skin: '#f4cfb3', pants: '#2e2928', hair: '#d19843', shoes: '#4a2e1e', garment: 'sweater', hairStyle: 'bob', hatStyle: 'earmuffs', hMul: 0.94, wMul: 0.93 },
    { name: 'Sam', coat: '#d4872a', scarf: '#214d40', scarfStripe: '#f2d98d', hat: '#3d3352', skin: '#dca57e', pants: '#2b241f', hair: '#241812', shoes: '#241a15', garment: 'vest', sleeve: '#f5ead4', hairStyle: 'curly', glasses: true, hatStyle: 'none', hMul: 1.01, wMul: 1.02 },
    { name: 'Mila', coat: '#732949', scarf: '#f2d27e', hat: '#a8342d', skin: '#f2cba9', pants: '#25262e', hair: '#522c1d', shoes: '#361f23', garment: 'cardigan', inner: '#f5ead4', hairStyle: 'bun', flower: '#ffe478', glasses: true, hatStyle: 'none', hMul: 0.93, wMul: 0.95 },
    { name: 'Henk', coat: '#2b5f73', scarf: '#eb9350', hat: '#8f2929', skin: '#c88d65', pants: '#242120', hair: '#1d1512', shoes: '#1f1814', garment: 'sweater', suspenders: '#b83c32', hairStyle: 'short', hatStyle: 'beret', mustache: true, hMul: 1.05, wMul: 1.06 },
    { name: 'Roos', coat: '#c45b2b', scarf: '#bcd9be', hat: '#285942', skin: '#f0c8a8', pants: '#2b2421', hair: '#a83b1e', shoes: '#382218', garment: 'coat', flower: '#f7c6d4', hairStyle: 'long', hatStyle: 'beret', hMul: 0.97, wMul: 0.94 },
    { name: 'Fien', coat: '#496e39', scarf: '#eb8c7a', hat: '#e8b948', skin: '#dfac84', pants: '#262926', hair: '#2b2019', shoes: '#2e241b', garment: 'apron', inner: '#f5ead4', hairStyle: 'ponytail', hatStyle: 'bow', hMul: 0.92, wMul: 0.94 },
    { name: 'Opa Wim', coat: '#75533e', scarf: '#c93c32', hat: '#2f4b52', skin: '#f3d0b5', pants: '#302b28', hair: '#d8d4cc', shoes: '#2e2119', garment: 'cardigan', inner: '#e8d7bc', bowtie: '#c43a32', hairStyle: 'silver', hatStyle: 'none', beard: true, glasses: true, hMul: 0.98, wMul: 1.13 },
    { name: 'Daan', coat: '#4f386e', scarf: '#f2adc2', scarfStripe: '#fff5fa', hat: '#f0c43e', pomColor: '#ffffff', skin: '#b97f59', pants: '#212028', hair: '#1a1412', shoes: '#1b181b', garment: 'puffer', hairStyle: 'curly', hatStyle: 'beanie', hMul: 1.05, wMul: 1.02 },
    { name: 'Noor', coat: '#b84b3b', scarf: '#f7e5be', hat: '#2c4c52', skin: '#f0c8aa', pants: '#2b2522', hair: '#e0b458', shoes: '#40281c', garment: 'sweater', hairStyle: 'long', flower: '#fff2b0', hatStyle: 'none', hMul: 0.96, wMul: 0.91 },
    { name: 'Mo', coat: '#1e666e', scarf: '#f2b84b', hat: '#6b332f', skin: '#8f5d40', pants: '#23272c', hair: '#1a1310', shoes: '#1b1412', garment: 'vest', sleeve: '#d9ead4', bowtie: '#f0c454', hairStyle: 'short', hatStyle: 'cap', mustache: true, hMul: 1.08, wMul: 1.04 },
    { name: 'Oma Ans', coat: '#8a325c', scarf: '#a8d1e8', hat: '#c98838', skin: '#f4d3b8', pants: '#2e292c', hair: '#dbd6cf', shoes: '#382722', garment: 'coat', flower: '#ffe478', hairStyle: 'bun', hatStyle: 'beret', glasses: true, hMul: 0.90, wMul: 1.07 },
    { name: 'Eva', coat: '#4d783e', scarf: '#f7eed6', hat: '#e06b2d', pomColor: '#ffd966', skin: '#e6b896', pants: '#292924', hair: '#694025', shoes: '#2c2017', garment: 'puffer', hairStyle: 'ponytail', hatStyle: 'beanie', hMul: 0.98, wMul: 0.96 },
    { name: 'Tess', coat: '#b86c2c', scarf: '#2e4e78', hat: '#c93832', skin: '#dca882', pants: '#2b2520', hair: '#211610', shoes: '#261a14', garment: 'sweater', polka: '#fff5e0', hairStyle: 'bob', hatStyle: 'bow', hMul: 0.93, wMul: 0.94 },
    { name: 'Joost', coat: '#333b6e', scarf: '#e87858', hat: '#e0a938', skin: '#f2cca8', pants: '#26242b', hair: '#9e3e22', shoes: '#201b21', garment: 'cardigan', inner: '#f2e6cf', suspenders: '#c93a32', hairStyle: 'short', hatStyle: 'cap', beard: true, hMul: 1.04, wMul: 1.07 }
  ];
  App.OUTFITS = OUTFITS;

  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  App.rrect = rrect;

  function drawGiftBox(ctx, x, y, w, h, bodyCol, ribCol) {
    ctx.save();
    ctx.fillStyle = bodyCol || '#a83630';
    rrect(ctx, x, y - h, w, h, 2.5);
    ctx.fill();
    // Lid lip
    ctx.fillStyle = bodyCol || '#a83630';
    rrect(ctx, x - 2, y - h - 4, w + 4, 6, 2);
    ctx.fill();
    // Ribbon cross
    ctx.fillStyle = ribCol || '#ecd088';
    ctx.fillRect(x + w / 2 - 2.5, y - h - 4, 5, h + 4);
    ctx.fillRect(x, y - h / 2 - 2, w, 4.5);
    // Cute bow loops
    ctx.beginPath();
    ctx.ellipse(x + w / 2 - 5, y - h - 6, 5, 3, -0.35, 0, Math.PI * 2);
    ctx.ellipse(x + w / 2 + 5, y - h - 6, 5, 3, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  App.drawGiftBox = drawGiftBox;

  function drawCardboardBox(ctx, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(x, y + 2, w * 0.56, 5, 0, 0, Math.PI * 2); ctx.fill();
    // Back flaps
    ctx.fillStyle = '#996f43';
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y - h);
    ctx.lineTo(x - w / 2 - 10, y - h - 10);
    ctx.lineTo(x + w / 2 + 10, y - h - 10);
    ctx.lineTo(x + w / 2, y - h);
    ctx.closePath(); ctx.fill();
    // Main box front
    ctx.fillStyle = '#b98957';
    rrect(ctx, x - w / 2, y - h, w, h, 2); ctx.fill();
    // Tape stripe
    ctx.fillStyle = '#d4b487';
    ctx.fillRect(x - 4, y - h, 8, h * 0.45);
    ctx.restore();
  }
  App.drawCardboardBox = drawCardboardBox;

  function drawStool(ctx, x, y) {
    ctx.save();
    ctx.fillStyle = '#4a2a18';
    ctx.fillRect(x - 13, y - 20, 5, 20);
    ctx.fillRect(x + 8, y - 20, 5, 20);
    ctx.fillStyle = '#704427';
    rrect(ctx, x - 18, y - 26, 36, 7, 3); ctx.fill();
    ctx.restore();
  }
  App.drawStool = drawStool;

  // Smooth filled tapered limb segment (replaces thin stick-figure strokes!)
  function drawLimb(ctx, x1, y1, x2, y2, r1, r2, color) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
    ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
    ctx.arc(x2, y2, r2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
    ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
    ctx.arc(x1, y1, r1, Math.atan2(-ny, -nx), Math.atan2(ny, nx), false);
    ctx.closePath();
    ctx.fill();
  }
  App.drawLimb = drawLimb;

  // Shaped cozy winter boot with rounded toe, heel step & warm sole
  function drawBoot(ctx, x, y, rot, col, sil, cuffCol) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot || 0);
    if (!sil && cuffCol) {
      ctx.fillStyle = cuffCol;
      rrect(ctx, -5.2, -5.8, 9.2, 3.6, 1.5);
      ctx.fill();
    }
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-5.2, -3.4);
    ctx.lineTo(3.2, -3.4);
    ctx.quadraticCurveTo(9.2, -3.0, 9.5, 1.4);
    ctx.quadraticCurveTo(9.4, 3.8, 6.2, 3.8);
    ctx.lineTo(-5.6, 3.8);
    ctx.quadraticCurveTo(-6.4, 1.0, -5.2, -3.4);
    ctx.closePath();
    ctx.fill();
    if (!sil) {
      // Dark sturdy sole & subtle leather toe highlight
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.fillRect(-5.6, 2.2, 14.8, 2.0);
      ctx.fillStyle = 'rgba(255,236,210,0.2)';
      ctx.beginPath();
      ctx.ellipse(4.2, -0.6, 3.2, 1.1, 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  App.drawBoot = drawBoot;

  function drawPerson(x, y, o) {
    const ctx = App.ctx;
    const c = o.outfit || OUTFITS[0];
    const sc = o.scale || 1;
    const hMul = o.silhouette ? 1 : (c.hMul || 1);
    const wMul = o.silhouette ? 1 : (c.wMul || 1);
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const sit = !!o.sitting;
    const isMoving = Math.abs(walk) > 0.001 && !sit;
    const bob = o.bob !== undefined ? o.bob : (isMoving ? Math.abs(Math.cos(walk)) * 2.0 : 0);
    const legSwing = sit ? 0 : Math.sin(walk) * 8.2;
    const liftA = isMoving ? Math.max(0, Math.cos(walk)) * 4.2 : 0;
    const liftB = isMoving ? Math.max(0, -Math.cos(walk)) * 4.2 : 0;
    const lean = (o.lean || 0) + (isMoving ? 0.03 + Math.sin(walk) * 0.015 : 0);
    const sil = !!o.silhouette;
    const sleeveCol = sil ? o.silColor : (c.sleeve || c.coat);
    const shoeCol = sil ? o.silColor : (c.shoes || '#241813');
    const pantsCol = sil ? o.silColor : c.pants;

    // Articulated limb drawing helper (2 segments with soft joint volume)
    function drawLeg(hipX, hipY, kneeX, kneeY, ankX, ankY, isBack) {
      drawLimb(ctx, hipX, hipY, kneeX, kneeY, 5.4, 4.4, pantsCol);
      drawLimb(ctx, kneeX, kneeY, ankX, ankY, 4.3, 3.5, pantsCol);
      if (!sil && isBack) {
        ctx.save();
        ctx.globalAlpha = 0.24;
        drawLimb(ctx, hipX, hipY, kneeX, kneeY, 5.4, 4.4, '#000000');
        drawLimb(ctx, kneeX, kneeY, ankX, ankY, 4.3, 3.5, '#000000');
        ctx.restore();
      }
      // Subtle trouser cuff
      if (!sil) {
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.fillRect(ankX - 4.0, ankY - 2.6, 8.0, 2.2);
      }
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc * wMul, sc * hMul);
    ctx.rotate(lean);

    // Soft grounded ambient shadow
    if (!sil) {
      const shG = ctx.createRadialGradient(0, 1, 2, 0, 1, sit ? 21 : 19);
      shG.addColorStop(0, 'rgba(0,0,0,0.34)');
      shG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shG;
      ctx.beginPath();
      ctx.ellipse(0, 1, sit ? 21 : 19, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // ---- ARTICULATED VOLUMETRIC LEGS & BOOTS ----
    if (sit) {
      drawLeg(-2, -25, 11, -21, 12, -5.5, true);
      drawBoot(ctx, 13, -3.5, 0, shoeCol, sil, c.scarf);
      drawLeg(2, -24, 15, -20, 16, -5.5, false);
      drawBoot(ctx, 17, -3.5, 0, shoeCol, sil, c.scarf);
    } else {
      // Back stepping leg (hip -> knee bending naturally forward -> ankle)
      const backAnkX = -2.5 - legSwing;
      const backAnkY = -4.2 - liftA;
      const backKneeX = -1.5 - legSwing * 0.42 + (liftA > 0.4 ? 3.2 : 1.0);
      const backKneeY = -15.5 - bob * 0.5 - liftA * 0.45;
      drawLeg(-2.8, -28 - bob, backKneeX, backKneeY, backAnkX, backAnkY, true);
      drawBoot(ctx, backAnkX, backAnkY + 0.6, isMoving ? Math.cos(walk) * 0.16 : 0, shoeCol, sil, null);

      // Front stepping leg
      const frontAnkX = 2.5 + legSwing;
      const frontAnkY = -4.2 - liftB;
      const frontKneeX = 2.0 + legSwing * 0.42 + (liftB > 0.4 ? 3.2 : 1.0);
      const frontKneeY = -15.5 - bob * 0.5 - liftB * 0.45;
      drawLeg(2.2, -28 - bob, frontKneeX, frontKneeY, frontAnkX, frontAnkY, false);
      drawBoot(ctx, frontAnkX, frontAnkY + 0.6, isMoving ? -Math.cos(walk) * 0.16 : 0, shoeCol, sil, null);
    }

    // ---- LONG HAIR / PONYTAIL BEHIND SHOULDERS ----
    if (!sil && (c.hairStyle === 'long' || c.hairStyle === 'ponytail')) {
      ctx.fillStyle = c.hair;
      if (c.hairStyle === 'long') {
        ctx.beginPath();
        ctx.moveTo(-4, -78 - bob);
        ctx.quadraticCurveTo(-15, -72 - bob, -15, -52 - bob);
        ctx.quadraticCurveTo(-12, -45 - bob, -5, -47 - bob);
        ctx.quadraticCurveTo(-2, -58 - bob, -4, -78 - bob);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255,240,210,0.12)';
        ctx.beginPath(); ctx.ellipse(-10.5, -62 - bob, 2.2, 9, 0.12, 0, Math.PI * 2); ctx.fill();
      } else {
        const pSwing = Math.sin(walk + (o.t || 0) * 2.5) * 2.4;
        ctx.beginPath(); ctx.ellipse(-13.5, -69 - bob + pSwing * 0.3, 6.2, 9.2, 0.48, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,240,210,0.14)';
        ctx.beginPath(); ctx.ellipse(-12.5, -71 - bob, 2, 4.5, 0.45, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.scarf;
        ctx.beginPath(); ctx.arc(-9.2, -73.5 - bob, 2.6, 0, Math.PI * 2); ctx.fill();
      }
    }

    // ---- BACK ARM (shaded tapered upper arm + forearm + mitten) ----
    const bArm = o.backArm !== undefined ? o.backArm : (sit ? -0.42 : -legSwing * 0.042);
    ctx.save();
    ctx.translate(-4.5, -54.5 - bob);
    ctx.rotate(bArm);
    drawLimb(ctx, 0, 0, 1.5, 11.5, 4.8, 4.2, sleeveCol);
    drawLimb(ctx, 1.5, 11.5, 2.5, 21.0, 4.0, 3.2, sleeveCol);
    if (!sil) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      drawLimb(ctx, 0, 0, 1.5, 11.5, 4.8, 4.2, '#000000');
      drawLimb(ctx, 1.5, 11.5, 2.5, 21.0, 4.0, 3.2, '#000000');
      ctx.restore();
      // Cozy knit cuff & shaped mitten
      ctx.fillStyle = 'rgba(255,242,216,0.22)';
      ctx.fillRect(-0.8, 18.2, 6.8, 2.2);
      ctx.fillStyle = c.scarf;
      ctx.beginPath(); ctx.ellipse(2.6, 22.8, 3.6, 4.2, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(5.5, 21.5, 1.7, 2.2, 0.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // ---- TORSO / VOLUMETRIC WINTER GARMENTS ----
    const gType = sil ? 'coat' : (c.garment || 'coat');
    ctx.fillStyle = sil ? o.silColor : c.coat;

    function traceTorsoShape(topW, botW, topY, botY) {
      ctx.beginPath();
      ctx.moveTo(-topW + 3, topY);
      ctx.quadraticCurveTo(0, topY - 3.5, topW - 3, topY);
      ctx.quadraticCurveTo(topW + 2.5, topY + 2, topW + 1, topY + 11);
      ctx.lineTo(botW, botY - 3);
      ctx.quadraticCurveTo(0, botY + 2, -botW, botY - 3);
      ctx.lineTo(-topW - 1, topY + 11);
      ctx.quadraticCurveTo(-topW - 2.5, topY + 2, -topW + 3, topY);
      ctx.closePath();
    }

    if (gType === 'puffer') {
      traceTorsoShape(14.5, 15.5, -58 - bob, -24 - bob);
      ctx.fill();
      if (!sil) {
        // Soft quilted horizontal puffer chambers
        for (const qy of [-49, -40, -31]) {
          ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(-14.5, qy - bob); ctx.quadraticCurveTo(0, qy + 1.8 - bob, 14.5, qy - bob); ctx.stroke();
          ctx.strokeStyle = 'rgba(255,244,225,0.12)'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(-13.5, qy - 2 - bob); ctx.quadraticCurveTo(0, qy - 0.5 - bob, 13.5, qy - 2 - bob); ctx.stroke();
        }
        // Center zipper line
        ctx.strokeStyle = 'rgba(0,0,0,0.26)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(4, -58 - bob); ctx.lineTo(4.5, -24 - bob); ctx.stroke();
      }
    } else if (gType === 'sweater') {
      traceTorsoShape(12.5, 13.5, -58 - bob, -25 - bob);
      ctx.fill();
      if (!sil) {
        // Cozy Nordic Fair-Isle motif band
        ctx.strokeStyle = 'rgba(255,244,218,0.62)'; ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let sx = -10; sx <= 10; sx += 5) {
          if (sx === -10) ctx.moveTo(sx, -46 - bob);
          else ctx.lineTo(sx, ((sx / 5) % 2 === 0 ? -46 : -41) - bob);
        }
        ctx.stroke();
        // Tiny snowflake dots & ribbed bottom hem
        ctx.fillStyle = 'rgba(255,244,218,0.45)';
        for (const sx of [-7.5, -2.5, 2.5, 7.5]) {
          ctx.beginPath(); ctx.arc(sx, -49 - bob, 1.1, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        ctx.fillRect(-13, -29 - bob, 26, 4);
        ctx.strokeStyle = 'rgba(255,240,210,0.25)'; ctx.lineWidth = 1;
        for (let rx = -10; rx <= 10; rx += 4) {
          ctx.beginPath(); ctx.moveTo(rx, -29 - bob); ctx.lineTo(rx, -25 - bob); ctx.stroke();
        }
      }
    } else if (gType === 'vest') {
      // Soft knit shirt underneath
      traceTorsoShape(12.2, 12.8, -58 - bob, -25 - bob);
      ctx.fillStyle = c.sleeve || '#f0e2c6';
      ctx.fill();
      ctx.fillStyle = c.coat;
      traceTorsoShape(13.2, 14.0, -58 - bob, -29 - bob);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(3.5, -57 - bob); ctx.lineTo(4, -29 - bob); ctx.stroke();
      // Cozy quilted pocket
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      rrect(ctx, 5.5, -39 - bob, 6.2, 5.5, 1.5); ctx.fill();
    } else if (gType === 'cardigan') {
      traceTorsoShape(12.5, 15.2, -58 - bob, -24 - bob);
      ctx.fill();
      ctx.fillStyle = c.inner || '#f2e6cf';
      ctx.beginPath();
      ctx.moveTo(-1.5, -58 - bob); ctx.lineTo(8.5, -58 - bob);
      ctx.lineTo(9.5, -24 - bob); ctx.lineTo(-1, -24 - bob);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(-1.6, -57 - bob, 1.4, 33);
      ctx.fillStyle = '#3d281c';
      for (const by of [-48, -40, -32]) {
        ctx.beginPath(); ctx.arc(-3.5, by - bob, 1.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (gType === 'apron') {
      traceTorsoShape(12.0, 14.0, -58 - bob, -24 - bob);
      ctx.fill();
      ctx.fillStyle = c.inner || '#efe3cd';
      ctx.beginPath();
      ctx.moveTo(-4, -50 - bob); ctx.lineTo(10.5, -50 - bob);
      ctx.lineTo(13, -24 - bob); ctx.lineTo(-4.5, -24 - bob);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(120,90,62,0.32)'; ctx.lineWidth = 1;
      ctx.strokeRect(1, -38 - bob, 8.5, 7);
    } else {
      // Classic tailored wool winter coat with lapels, buttons & pocket flap
      traceTorsoShape(12.2, 15.8, -58 - bob, -23 - bob);
      ctx.fill();
      if (!sil) {
        ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(4, -56 - bob); ctx.lineTo(5.2, -23 - bob); ctx.stroke();
        // Subtle coat lapel V-fold
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.beginPath(); ctx.moveTo(0, -58 - bob); ctx.lineTo(4.2, -48 - bob); ctx.lineTo(8.5, -58 - bob); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ebd088';
        for (const by of [-46, -38, -30]) {
          ctx.beginPath(); ctx.arc(5.2, by - bob, 1.45, 0, Math.PI * 2); ctx.fill();
        }
        // Pocket flap
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        rrect(ctx, -9.5, -37 - bob, 8, 2.6, 1); ctx.fill();
      }
    }

    // Soft volumetric lighting across torso (subtle darker back edge + warm front rim!)
    if (!sil) {
      const tg = ctx.createLinearGradient(-15, 0, 15, 0);
      tg.addColorStop(0, 'rgba(0,0,0,0.22)');
      tg.addColorStop(0.45, 'rgba(0,0,0,0)');
      tg.addColorStop(1, 'rgba(255,232,195,0.12)');
      ctx.fillStyle = tg;
      traceTorsoShape(12.5, 15, -58 - bob, -24 - bob);
      ctx.fill();
    }

    if (!sil && o.snowy) {
      ctx.fillStyle = 'rgba(240,248,255,0.88)';
      ctx.beginPath(); ctx.ellipse(-7, -57 - bob, 5.5, 2.2, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7, -57 - bob, 5.5, 2.2, 0.2, 0, Math.PI * 2); ctx.fill();
    }

    // Iconic memorable character touches (polka dots, suspenders, lapel flower, bow tie!)
    if (!sil) {
      if (c.polka) {
        ctx.fillStyle = c.polka;
        for (const [px, py] of [[-7, -50], [4, -49], [-2, -41], [8, -39], [-8, -33], [2, -31]]) {
          ctx.beginPath(); ctx.arc(px, py - bob, 2.0, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (c.suspenders) {
        ctx.fillStyle = c.suspenders;
        ctx.fillRect(-7, -56 - bob, 2.8, 30);
        ctx.fillRect(4, -56 - bob, 2.8, 30);
        ctx.fillStyle = '#e8c468';
        ctx.fillRect(-7.5, -28 - bob, 3.8, 2.2);
        ctx.fillRect(3.5, -28 - bob, 3.8, 2.2);
      }
      if (c.flower) {
        ctx.fillStyle = c.flower;
        ctx.beginPath(); ctx.arc(6.5, -49 - bob, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff5cc';
        ctx.beginPath(); ctx.arc(6.5, -49 - bob, 1.0, 0, Math.PI * 2); ctx.fill();
      }
      if (c.bowtie) {
        ctx.fillStyle = c.bowtie;
        ctx.beginPath(); ctx.moveTo(-2, -53 - bob); ctx.lineTo(-7, -56 - bob); ctx.lineTo(-7, -50 - bob); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(4, -53 - bob); ctx.lineTo(9, -56 - bob); ctx.lineTo(9, -50 - bob); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(1, -53 - bob, 1.8, 0, Math.PI * 2); ctx.fill();
      }
    }

    // ---- NECK (natural bridge between shoulders & head!) ----
    ctx.fillStyle = sil ? o.silColor : c.skin;
    ctx.fillRect(-3.6, -65 - bob, 7.6, 7);
    if (!sil) {
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.fillRect(-3.6, -64.5 - bob, 7.6, 2.5);
    }

    // ---- VOLUMETRIC SCARF WITH FOLDS & FRINGE ----
    ctx.fillStyle = sil ? o.silColor : c.scarf;
    rrect(ctx, -11.8, -63.5 - bob, 23.6, 9.2, 4.5); ctx.fill();
    const tailLen = o.longScarf ? 30 : 16;
    const flap = Math.sin((o.t || 0) * 3.8 + walk * 0.65) * 2.2;
    ctx.beginPath();
    ctx.moveTo(-7.5, -56.5 - bob);
    ctx.lineTo(-12 - tailLen * 0.42, -56 + tailLen * 0.72 - bob + flap);
    ctx.lineTo(-18.2 - tailLen * 0.42, -50.8 + tailLen * 0.72 - bob + flap);
    ctx.lineTo(-13, -55 - bob);
    ctx.closePath(); ctx.fill();
    if (!sil) {
      // Scarf fold crease & tiny tassel fringe
      ctx.strokeStyle = 'rgba(0,0,0,0.14)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-10, -58.5 - bob); ctx.quadraticCurveTo(0, -56 - bob, 10.5, -59 - bob); ctx.stroke();
      if (c.scarfStripe || c.plaidScarf) {
        ctx.fillStyle = c.scarfStripe || '#fff0c4';
        ctx.fillRect(-5, -62.5 - bob, 3.5, 7.2);
        ctx.fillRect(3, -62.5 - bob, 3.5, 7.2);
        if (c.plaidScarf) {
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.fillRect(-10, -59.5 - bob, 20, 2);
        }
      }
      ctx.strokeStyle = c.scarf; ctx.lineWidth = 1.2;
      const fxEnd = -12 - tailLen * 0.42, fyEnd = -56 + tailLen * 0.72 - bob + flap;
      ctx.beginPath();
      ctx.moveTo(fxEnd, fyEnd); ctx.lineTo(fxEnd - 1.5, fyEnd + 3);
      ctx.moveTo(fxEnd - 3, fyEnd + 2.5); ctx.lineTo(fxEnd - 4.5, fyEnd + 5.5);
      ctx.stroke();
    }

    // ---- EXPRESSIVE STORYBOOK HEAD (soft oval + ear + nose + brows + catchlight eyes!) ----
    ctx.fillStyle = sil ? o.silColor : c.skin;
    ctx.beginPath(); ctx.ellipse(0.4, -73.8 - bob, 10.6, 11.4, 0, 0, Math.PI * 2); ctx.fill();

    if (!sil) {
      // Subtle soft jawline shade on back of head
      const hg = ctx.createLinearGradient(-10, 0, 10, 0);
      hg.addColorStop(0, 'rgba(120,60,35,0.14)');
      hg.addColorStop(0.55, 'rgba(0,0,0,0)');
      hg.addColorStop(1, 'rgba(255,240,220,0.12)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.ellipse(0.4, -73.8 - bob, 10.6, 11.4, 0, 0, Math.PI * 2); ctx.fill();

      // Tiny delicate ear
      ctx.fillStyle = c.skin;
      ctx.beginPath(); ctx.ellipse(-7.8, -73 - bob, 2.5, 3.2, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(140,70,45,0.22)';
      ctx.beginPath(); ctx.ellipse(-7.6, -73 - bob, 1.2, 1.8, -0.1, 0, Math.PI * 2); ctx.fill();

      // Cute soft profile nose tip
      ctx.fillStyle = c.skin;
      ctx.beginPath(); ctx.ellipse(10.6, -72.2 - bob, 2.4, 2.0, 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(180,90,65,0.2)';
      ctx.beginPath(); ctx.ellipse(10.6, -71.3 - bob, 1.6, 0.8, 0, 0, Math.PI * 2); ctx.fill();

      // Layered Hairstyles with soft highlight!
      ctx.fillStyle = c.hair;
      const hs = c.hairStyle || 'short';
      if (hs === 'curly') {
        for (const [hx, hy, hr] of [[-9, -76, 5.2], [-6, -83.5, 5.4], [0, -84.5, 5.2], [6, -82, 4.4], [-9.5, -70, 4.2]]) {
          ctx.beginPath(); ctx.arc(hx, hy - bob, hr, 0, Math.PI * 2); ctx.fill();
        }
      } else if (hs === 'bob') {
        ctx.beginPath(); ctx.arc(-1.6, -76.5 - bob, 11.4, Math.PI * 0.65, Math.PI * 1.9); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-6.8, -69 - bob, 5.2, 8.8, 0.12, 0, Math.PI * 2); ctx.fill();
      } else if (hs === 'bun') {
        ctx.beginPath(); ctx.arc(-1, -76.5 - bob, 11.0, Math.PI * 0.72, Math.PI * 1.95); ctx.fill();
        ctx.beginPath(); ctx.arc(-7.5, -85.5 - bob, 5.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,244,225,0.16)';
        ctx.beginPath(); ctx.arc(-6, -87 - bob, 2.2, 0, Math.PI * 2); ctx.fill();
      } else if (hs === 'silver') {
        ctx.beginPath(); ctx.arc(-7, -75 - bob, 5.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-3, -81.5 - bob, 5.2, Math.PI * 0.8, Math.PI * 1.6); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(-1.8, -76.5 - bob, 10.6, Math.PI * 0.65, Math.PI * 1.9); ctx.fill();
        ctx.fillStyle = 'rgba(255,240,210,0.12)';
        ctx.beginPath(); ctx.ellipse(-2, -82 - bob, 4.5, 1.8, -0.15, 0, Math.PI * 2); ctx.fill();
      }

      // Soft blended rosy cheek
      ctx.fillStyle = o.blush ? 'rgba(235, 95, 85, 0.48)' : 'rgba(230, 115, 95, 0.28)';
      ctx.beginPath(); ctx.ellipse(5.2, -69.5 - bob, 3.4, 2.0, 0, 0, Math.PI * 2); ctx.fill();

      // Textured cozy beard or friendly mustache
      if (c.beard && !o.creamMustache) {
        ctx.fillStyle = c.hair;
        ctx.beginPath();
        ctx.moveTo(-2, -69 - bob);
        ctx.quadraticCurveTo(4.5, -60 - bob, 10.5, -66.5 - bob);
        ctx.quadraticCurveTo(7.5, -69.5 - bob, -2, -69 - bob);
        ctx.closePath(); ctx.fill();
      } else if (c.mustache && !o.creamMustache) {
        ctx.fillStyle = c.hair;
        ctx.beginPath(); ctx.ellipse(5.5, -67.8 - bob, 2.6, 1.3, -0.18, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(8.8, -67.8 - bob, 2.4, 1.2, 0.18, 0, Math.PI * 2); ctx.fill();
      }

      // Expressive Eyebrow
      ctx.strokeStyle = c.hair; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
      ctx.beginPath();
      if (o.expr === 'surprised') {
        ctx.moveTo(2.8, -78.8 - bob); ctx.quadraticCurveTo(5.6, -80.4 - bob, 8.2, -78.8 - bob);
      } else {
        ctx.moveTo(2.8, -77.6 - bob); ctx.quadraticCurveTo(5.6, -78.8 - bob, 8.2, -77.4 - bob);
      }
      ctx.stroke();

      // Expressive Eyes with tiny crisp catchlight sparkle!
      if (o.blink || o.expr === 'happy') {
        ctx.strokeStyle = '#241812'; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.arc(5.4, -74.0 - bob, 2.3, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      } else {
        ctx.fillStyle = '#241812';
        ctx.beginPath(); ctx.ellipse(5.8, -74.2 - bob, 1.7, 1.9, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(6.3, -74.9 - bob, 0.65, 0, Math.PI * 2); ctx.fill();
      }

      if (o.glasses || c.glasses) {
        ctx.strokeStyle = '#2e2118'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(5.8, -74.2 - bob, 3.6, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(2.2, -74.2 - bob); ctx.lineTo(-5.8, -73.8 - bob); ctx.stroke();
      }
      if (o.creamMustache) {
        ctx.fillStyle = '#fff9ee';
        ctx.beginPath(); ctx.ellipse(8.2, -67.8 - bob, 3.4, 1.6, 0, 0, Math.PI * 2); ctx.fill();
      }

      ctx.strokeStyle = '#6e3a2d'; ctx.lineWidth = 1.4;
      if (o.expr === 'surprised') {
        ctx.fillStyle = '#6e3a2d'; ctx.beginPath(); ctx.arc(7.4, -67 - bob, 2, 0, Math.PI * 2); ctx.fill();
      } else if (o.expr === 'meh') {
        ctx.beginPath(); ctx.moveTo(3.5, -67.8 - bob); ctx.lineTo(8.8, -67.8 - bob); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(6.0, -69.2 - bob, 2.8, 0.15, 1.25); ctx.stroke();
      }
    }

    // ---- DETAILED HEADWEAR ----
    const hStyle = o.noHat ? 'none' : (o.partyHat ? 'party' : (sil ? 'beanie' : (c.hatStyle || 'beanie')));
    if (hStyle !== 'none') {
      if (hStyle === 'party') {
        ctx.fillStyle = sil ? o.silColor : '#e8b44c';
        ctx.beginPath(); ctx.moveTo(-8.5, -81.5 - bob); ctx.lineTo(0, -102 - bob); ctx.lineTo(8.5, -81.5 - bob); ctx.closePath(); ctx.fill();
        if (!sil) {
          ctx.strokeStyle = '#c43a32'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-4, -89 - bob); ctx.lineTo(5, -91 - bob); ctx.stroke();
        }
        ctx.fillStyle = '#fff3cf';
        ctx.beginPath(); ctx.arc(0, -102.5 - bob, 3.3, 0, Math.PI * 2); ctx.fill();
      } else if (hStyle === 'beret') {
        ctx.fillStyle = c.hat;
        ctx.save(); ctx.translate(-1, -83.5 - bob); ctx.rotate(-0.18);
        ctx.beginPath(); ctx.ellipse(0, 0, 14.5, 6.4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(0, 2.8, 12.2, 2.5, 0, 0, Math.PI); ctx.fill();
        ctx.fillStyle = c.hat;
        ctx.beginPath(); ctx.arc(0, -6.5, 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (hStyle === 'cap') {
        ctx.fillStyle = c.hat;
        ctx.beginPath(); ctx.arc(-0.5, -78.5 - bob, 11.8, Math.PI, 0); ctx.fill();
        rrect(ctx, -10, -81.5 - bob, 26.5, 4.6, 2.2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fillRect(-1, -80.5 - bob, 15, 1.5);
      } else if (hStyle === 'earmuffs') {
        ctx.strokeStyle = c.hat; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(0, -75.5 - bob, 12.0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
        ctx.fillStyle = '#f5ead4';
        ctx.beginPath(); ctx.arc(-1.2, -73.2 - bob, 5.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = c.hat; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(-1.2, -73.2 - bob, 5.4, 0, Math.PI * 2); ctx.stroke();
      } else if (hStyle === 'bow') {
        ctx.fillStyle = c.hat;
        ctx.beginPath(); ctx.ellipse(-7, -83.5 - bob, 5.8, 3.3, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-1, -85.5 - bob, 5.4, 3.1, 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffe59c';
        ctx.beginPath(); ctx.arc(-4, -84.5 - bob, 2.1, 0, Math.PI * 2); ctx.fill();
      } else {
        // Textured knit pom-pom beanie
        ctx.fillStyle = sil ? o.silColor : c.hat;
        ctx.beginPath(); ctx.arc(0, -77.5 - bob, 12, Math.PI, 0); ctx.fill();
        rrect(ctx, -12.8, -81.5 - bob, 25.6, 6.2, 3); ctx.fill();
        if (!sil) {
          ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1.1;
          for (let kx = -9; kx <= 9; kx += 4.5) {
            ctx.beginPath(); ctx.moveTo(kx, -81.2 - bob); ctx.lineTo(kx, -75.8 - bob); ctx.stroke();
          }
        }
        ctx.fillStyle = sil ? o.silColor : (c.pomColor || '#f7ead6');
        ctx.beginPath(); ctx.arc(0, -90.8 - bob, 4.4, 0, Math.PI * 2); ctx.fill();
      }
      if (o.snowy && !sil && hStyle !== 'earmuffs' && hStyle !== 'bow') {
        ctx.fillStyle = 'rgba(245,250,255,0.9)';
        ctx.beginPath(); ctx.ellipse(0, -86.5 - bob, 9, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      }
    }

    // ---- FRONT ARM (volumetric upper sleeve + elbow + forearm + cuff + mitten + held prop!) ----
    const fArm = o.frontArm !== undefined ? o.frontArm : (sit ? -0.58 : legSwing * 0.042);
    ctx.save();
    ctx.translate(3.2, -54.5 - bob);
    ctx.rotate(fArm);
    drawLimb(ctx, 0, 0, 1.4, 11.2, 5.0, 4.3, sleeveCol);
    drawLimb(ctx, 1.4, 11.2, 2.2, 20.6, 4.2, 3.3, sleeveCol);
    if (!sil) {
      // Soft shoulder & forearm highlight rim
      ctx.strokeStyle = 'rgba(255,240,215,0.16)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(3.2, 2); ctx.lineTo(4.0, 16); ctx.stroke();
      // Cozy knit wrist cuff & shaped mitten with thumb
      ctx.fillStyle = 'rgba(255,242,216,0.28)';
      ctx.fillRect(-1.0, 17.8, 6.8, 2.4);
      ctx.fillStyle = c.scarf;
      ctx.beginPath(); ctx.ellipse(2.2, 22.8, 3.8, 4.4, -0.08, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(5.6, 21.4, 1.8, 2.3, 0.45, 0, Math.PI * 2); ctx.fill();
    }

    if (o.prop === 'mug') {
      ctx.fillStyle = '#d95b43';
      rrect(ctx, -2, 16, 12, 12, 2); ctx.fill();
      ctx.fillStyle = '#fff8ee';
      ctx.beginPath(); ctx.ellipse(4, 16, 5.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    } else if (o.prop === 'oliebol') {
      ctx.fillStyle = '#9c5a22';
      ctx.beginPath(); ctx.arc(7, 20, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,252,245,0.88)';
      ctx.beginPath(); ctx.arc(7, 16, 4.2, 0, Math.PI); ctx.fill();
    } else if (o.prop === 'carafe') {
      ctx.fillStyle = '#751f26';
      ctx.beginPath(); ctx.ellipse(7, 23, 6.5, 8.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(4.5, 11, 5, 7);
    } else if (o.prop === 'log') {
      ctx.fillStyle = '#5c361d';
      rrect(ctx, -3, 14, 24, 9, 4); ctx.fill();
      ctx.fillStyle = '#b9895d';
      ctx.beginPath(); ctx.ellipse(20, 18.5, 2.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
    } else if (o.prop === 'plate') {
      ctx.fillStyle = '#e7dcc8';
      ctx.beginPath(); ctx.ellipse(10, 20, 15, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9c5a22';
      for (const ox of [2, 10, 17]) { ctx.beginPath(); ctx.arc(ox, 15, 5.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,252,245,0.88)';
      ctx.beginPath(); ctx.arc(10, 12, 4, 0, Math.PI); ctx.fill();
    } else if (o.prop === 'newspaper') {
      ctx.fillStyle = '#ece2cc';
      ctx.fillRect(1, 7, 19, 22);
      ctx.fillStyle = '#33281f';
      ctx.font = 'bold 6px Georgia, serif';
      ctx.fillText('2026', 2.5, 13);
      ctx.fillStyle = '#736552';
      ctx.fillRect(3, 15.5, 14, 1.5);
      ctx.fillRect(3, 19, 11, 1.5);
      ctx.fillRect(3, 22.5, 13, 1.5);
    } else if (o.prop === 'phone') {
      ctx.fillStyle = '#1b1d24';
      rrect(ctx, 2, 14, 7, 12, 1.5); ctx.fill();
      ctx.fillStyle = '#b9e0ff';
      ctx.fillRect(3, 16, 5, 7);
    } else if (o.prop === 'sparkler') {
      ctx.strokeStyle = '#d4d4d4'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(2, 22); ctx.lineTo(22, 6); ctx.stroke();
      ctx.fillStyle = '#fff5bf';
      ctx.beginPath(); ctx.arc(22, 6, 4.5 + Math.sin((o.t || 0) * 35) * 1.5, 0, Math.PI * 2); ctx.fill();
    } else if (o.prop === 'shovel') {
      ctx.strokeStyle = sil ? o.silColor : '#6e492e'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-4, 10); ctx.lineTo(30, 32); ctx.stroke();
      ctx.fillStyle = sil ? o.silColor : '#b8c3cf';
      rrect(ctx, 26, 28, 13, 8, 2); ctx.fill();
    } else if (o.prop === 'rope') {
      ctx.strokeStyle = sil ? o.silColor : '#b38b59'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(2, 22); ctx.lineTo(-42, 34); ctx.stroke();
    } else if (o.prop === 'gift') {
      drawGiftBox(ctx, -4, 30, 20, 16, o.giftCol || '#a83630', o.ribCol || '#ecd088');
    } else if (o.prop === 'creamcan') {
      ctx.fillStyle = '#f2f0ea';
      rrect(ctx, 0, 11, 9, 17, 2); ctx.fill();
      ctx.fillStyle = '#cc4135';
      ctx.fillRect(0, 18, 9, 4);
      ctx.fillStyle = '#e8e8e8';
      ctx.beginPath(); ctx.moveTo(3, 11); ctx.lineTo(4.5, 6); ctx.lineTo(6, 11); ctx.fill();
    } else if (o.prop === 'guitar') {
      // Acoustic guitar tilted across torso
      ctx.save();
      ctx.translate(4, 16); ctx.rotate(0.5);
      ctx.fillStyle = '#b87439';
      ctx.beginPath(); ctx.ellipse(0, 6, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -4, 6.2, 6.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3b2113';
      ctx.beginPath(); ctx.arc(0, 2, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(-1.5, -24, 3, 20);
      ctx.restore();
    } else if (o.prop === 'broom') {
      ctx.strokeStyle = '#734b2c'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(14, 48); ctx.stroke();
      ctx.fillStyle = '#c9a35d';
      ctx.beginPath(); ctx.moveTo(6, 44); ctx.lineTo(22, 44); ctx.lineTo(26, 56); ctx.lineTo(4, 56); ctx.closePath(); ctx.fill();
    } else if (o.prop === 'book') {
      ctx.fillStyle = '#752f2f';
      rrect(ctx, 1, 12, 14, 16, 2); ctx.fill();
      ctx.fillStyle = '#f2e8d4';
      ctx.fillRect(3, 14, 10, 12);
    } else if (o.prop === 'poker') {
      ctx.strokeStyle = '#2e2b2b'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(28, 32); ctx.stroke();
      ctx.fillStyle = '#d9b262';
      ctx.beginPath(); ctx.arc(0, 18, 3, 0, Math.PI * 2); ctx.fill();
    } else if (o.prop === 'popper') {
      ctx.fillStyle = '#d9a441';
      ctx.beginPath(); ctx.moveTo(2, 22); ctx.lineTo(18, 12); ctx.lineTo(15, 25); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#a8342d'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(6, 20); ctx.lineTo(13, 18); ctx.stroke();
    } else if (o.prop === 'lantern') {
      // Soft glowing handheld brass lantern!
      const gx = 7, gy = 30;
      const lg = ctx.createRadialGradient(gx, gy, 2, gx, gy, 34);
      lg.addColorStop(0, 'rgba(255, 212, 112, 0.85)');
      lg.addColorStop(0.5, 'rgba(255, 178, 72, 0.25)');
      lg.addColorStop(1, 'rgba(255, 178, 72, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(gx, gy, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#26211c';
      rrect(ctx, gx - 5, gy - 7, 10, 13, 2); ctx.fill();
      ctx.fillStyle = '#ffe59c';
      ctx.fillRect(gx - 3.2, gy - 4, 6.4, 7);
    } else if (o.prop === 'poles') {
      ctx.strokeStyle = sil ? o.silColor : '#b5bdc9'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(2, 20); ctx.lineTo(-24, 52); ctx.stroke();
    } else if (o.prop === 'napkin') {
      ctx.fillStyle = '#f5eedf';
      ctx.fillRect(3, 16, 10, 10);
    }

    ctx.restore();

    // Dynamic warm hearth rim wash when standing near the fireplace
    if (!sil && x < 460) {
      const prox = clamp(1 - (x - 130) / 330, 0, 1);
      const glow = prox * (0.14 + (room.fireBoost || 0) * 0.04) * (0.9 + Math.sin((o.t || 0) * 7.5) * 0.1);
      const hg = ctx.createRadialGradient(-10, -48 - bob, 4, -8, -48 - bob, 48);
      hg.addColorStop(0, `rgba(255, 178, 86, ${glow.toFixed(3)})`);
      hg.addColorStop(1, 'rgba(255, 140, 48, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.ellipse(-6, -48 - bob, 28, 46, 0, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
  }
  App.drawPerson = drawPerson;

  function drawCat(x, y, o) {
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const t = o.t || 0;
    const catCol = o.coatColor || '#d97834';
    const stripeCol = o.stripeColor || '#9e4c18';
    const tailCol = o.coatColor ? catCol : '#e88b43';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);

    if (!o.noShadow) {
      const shG = ctx.createRadialGradient(0, 0, 2, 0, 0, o.sleep ? 20 : 18);
      shG.addColorStop(0, 'rgba(0,0,0,0.28)'); shG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shG;
      ctx.beginPath(); ctx.ellipse(0, 0, o.sleep ? 20 : 18, 4.8, 0, 0, Math.PI * 2); ctx.fill();
    }

    if (o.sleep) {
      const br = Math.sin(t * 1.4) * 0.7;
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.ellipse(0, -8 - br * 0.25, 17.5, 10 + br * 0.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.beginPath(); ctx.ellipse(-1, -4, 15, 5, 0, 0, Math.PI); ctx.fill();
      ctx.strokeStyle = stripeCol; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-7, -15); ctx.lineTo(-5, -8); ctx.moveTo(0, -16); ctx.lineTo(1, -9); ctx.moveTo(6, -15); ctx.lineTo(7, -9); ctx.stroke();
      ctx.strokeStyle = tailCol; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.arc(-6, -6, 10.2, 0.2, 1.55 + Math.sin(t * 1.6) * 0.22); ctx.stroke();
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.arc(10.5, -10.5, 8.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(5.5, -16); ctx.lineTo(8, -23); ctx.lineTo(12.2, -16.5); ctx.fill();
      ctx.beginPath(); ctx.moveTo(11, -16.5); ctx.lineTo(15.2, -23); ctx.lineTo(17.4, -15.5); ctx.fill();
      ctx.fillStyle = '#f2b8b5';
      ctx.beginPath(); ctx.moveTo(7.4, -17); ctx.lineTo(8.5, -20.5); ctx.lineTo(10.8, -17); ctx.fill();
      ctx.beginPath(); ctx.moveTo(12.5, -17); ctx.lineTo(14.8, -20.5); ctx.lineTo(16, -16.2); ctx.fill();
      ctx.strokeStyle = '#331c10'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(12.8, -10.2, 2, 0.1, Math.PI - 0.1); ctx.stroke();
      ctx.fillStyle = '#f2a29d'; ctx.beginPath(); ctx.arc(16.8, -8.8, 1.1, 0, Math.PI * 2); ctx.fill();
    } else if (o.headOnly) {
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.arc(0, -8, 8.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-6, -13); ctx.lineTo(-4, -21); ctx.lineTo(0, -14); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(4, -21); ctx.lineTo(6, -13); ctx.fill();
      ctx.fillStyle = '#f2b8b5';
      ctx.beginPath(); ctx.moveTo(-4.8, -14); ctx.lineTo(-3.8, -18.8); ctx.lineTo(-1.2, -14.5); ctx.fill();
      ctx.beginPath(); ctx.moveTo(1.2, -14.5); ctx.lineTo(3.8, -18.8); ctx.lineTo(4.8, -14); ctx.fill();
      ctx.fillStyle = '#24150c';
      ctx.beginPath(); ctx.arc(-3, -9, 1.4, 0, Math.PI * 2); ctx.arc(3, -9, 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-2.6, -9.5, 0.5, 0, Math.PI * 2); ctx.arc(3.4, -9.5, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2a29d';
      ctx.beginPath(); ctx.arc(0, -6, 1.2, 0, Math.PI * 2); ctx.fill();
    } else {
      const jumpY = o.jumpY || 0;
      const w = Math.sin(o.walk || 0) * 5;
      ctx.translate(0, -jumpY);
      // Plush tail curving softly
      ctx.strokeStyle = tailCol; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-13, -15);
      ctx.quadraticCurveTo(-22, -28 + Math.sin(t * 5) * 4.5, -16, -34);
      ctx.stroke();
      // 4 tapered paws/legs (back pair subtly shaded!)
      drawLimb(ctx, -10.5, -11, -10.5 + w * 0.7, -1.5, 2.8, 2.1, stripeCol);
      drawLimb(ctx, 6.5, -11, 6.5 - w * 0.7, -1.5, 2.8, 2.1, stripeCol);
      drawLimb(ctx, -8.5, -11, -8.5 - w, -1.5, 3.0, 2.2, catCol);
      drawLimb(ctx, 8.5, -11, 8.5 + w, -1.5, 3.0, 2.2, catCol);
      // Body with soft belly highlight & tabby stripes
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.ellipse(0, -15, 14.5, 8.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,244,225,0.22)';
      ctx.beginPath(); ctx.ellipse(1, -10.5, 10, 3.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = stripeCol; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-5, -22); ctx.lineTo(-4, -15); ctx.moveTo(1, -23); ctx.lineTo(2, -16); ctx.stroke();
      // Expressive head + inner pink ears + whiskers + eye catchlight
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.arc(13, -21.2, 8.0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(8, -26); ctx.lineTo(10, -33.5); ctx.lineTo(14, -27); ctx.fill();
      ctx.beginPath(); ctx.moveTo(13, -27); ctx.lineTo(17, -33.5); ctx.lineTo(19, -25); ctx.fill();
      ctx.fillStyle = '#f2b8b5';
      ctx.beginPath(); ctx.moveTo(9.4, -27); ctx.lineTo(10.5, -31.2); ctx.lineTo(12.6, -27.5); ctx.fill();
      ctx.beginPath(); ctx.moveTo(14.5, -27.5); ctx.lineTo(16.6, -31.2); ctx.lineTo(17.8, -26.5); ctx.fill();
      ctx.fillStyle = '#24150c';
      ctx.beginPath(); ctx.arc(16.2, -21.6, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(16.6, -22.2, 0.55, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2a29d';
      ctx.beginPath(); ctx.arc(20.4, -19.5, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,250,240,0.48)'; ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(18.5, -19.2); ctx.lineTo(24.5, -19.8);
      ctx.moveTo(18.5, -18.4); ctx.lineTo(24.0, -17.4);
      ctx.stroke();
    }
    ctx.restore();
  }
  App.drawCat = drawCat;

  function drawDog(x, y, o) {
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const t = o.t || 0;
    const w = Math.sin(o.walk || 0) * 5;
    const col = o.silColor || o.coatColor || '#70492f';
    const earCol = o.silColor || o.earColor || '#4d2f1c';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * (o.scale || 1), o.scale || 1);
    if (!o.silColor) {
      const shG = ctx.createRadialGradient(0, 0, 2, 0, 0, 19);
      shG.addColorStop(0, 'rgba(0,0,0,0.26)'); shG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shG;
      ctx.beginPath(); ctx.ellipse(0, 0, 19, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Wagging fluffy tail
    ctx.strokeStyle = col; ctx.lineWidth = 3.8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(-22, -23 + Math.sin(t * 20) * 5);
    ctx.stroke();
    // 4 tapered dog legs (back shaded)
    drawLimb(ctx, -11.5, -10.5, -11.5 + w * 0.65, -1.5, 3.0, 2.2, earCol);
    drawLimb(ctx, 7.5, -10.5, 7.5 - w * 0.65, -1.5, 3.0, 2.2, earCol);
    drawLimb(ctx, -9.5, -10.5, -9.5 - w, -1.5, 3.2, 2.4, col);
    drawLimb(ctx, 9.5, -10.5, 9.5 + w, -1.5, 3.2, 2.4, col);
    // Warm body with soft chest highlight
    ctx.fillStyle = col;
    rrect(ctx, -15.5, -18.5, 31, 11.5, 5.8); ctx.fill();
    if (!o.silColor) {
      ctx.fillStyle = 'rgba(255,236,210,0.18)';
      ctx.beginPath(); ctx.ellipse(8, -12, 6, 4, 0.2, 0, Math.PI * 2); ctx.fill();
      // Cute red festive collar + tiny gold tag
      ctx.fillStyle = '#b83c32';
      ctx.fillRect(9.5, -18.2, 3.6, 8.2);
      ctx.fillStyle = '#ffd563';
      ctx.beginPath(); ctx.arc(13.2, -11.2, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(14.2, -20.2, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(21.2, -18.6, 4.8, 3.1, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = earCol;
    ctx.beginPath(); ctx.ellipse(10.0, -17.0, 3.8, 6.6, 0.28, 0, Math.PI * 2); ctx.fill();
    if (!o.silColor) {
      ctx.fillStyle = '#1d130e';
      ctx.beginPath(); ctx.arc(17.2, -21.8, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(17.6, -22.3, 0.55, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1d130e';
      ctx.beginPath(); ctx.arc(24.8, -19.2, 1.7, 0, Math.PI * 2); ctx.fill();
    }
    if (o.sock) {
      ctx.fillStyle = '#cf3f36';
      rrect(ctx, 20, -17, 6, 10, 2); ctx.fill();
      rrect(ctx, 20, -10, 9, 5, 2); ctx.fill();
      ctx.fillStyle = '#f8f0df';
      ctx.fillRect(19.5, -18, 7, 2.8);
    }
    ctx.restore();
  }
  App.drawDog = drawDog;

  function drawKoolmees(x, y, o) {
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const peck = o.peck || 0;
    const flap = o.fly ? Math.sin((o.t || 0) * 28) * 10 : 0;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    ctx.rotate(peck * 0.55);
    ctx.fillStyle = '#334659';
    ctx.beginPath(); ctx.moveTo(-8, -7); ctx.lineTo(-19, -4); ctx.lineTo(-17, -9); ctx.closePath(); ctx.fill();
    if (!o.fly) {
      ctx.strokeStyle = '#3a3c42'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(-2, 0); ctx.moveTo(2, -3); ctx.lineTo(2, 0); ctx.stroke();
    }
    ctx.fillStyle = '#f0cc48';
    ctx.beginPath(); ctx.ellipse(0, -8, 10, 7.5, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,248,210,0.32)';
    ctx.beginPath(); ctx.ellipse(2, -5.5, 6.5, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#181c22';
    ctx.fillRect(-1, -10, 2.5, 9);
    ctx.fillStyle = '#537385';
    ctx.beginPath(); ctx.ellipse(-2, -10 - flap * 0.5, 7.5, 4.5 + Math.abs(flap) * 0.35, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(185,220,235,0.45)';
    ctx.beginPath(); ctx.ellipse(-3, -10.5 - flap * 0.5, 4.5, 1.4, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1f26';
    ctx.beginPath(); ctx.arc(6.5, -14, 5.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7f8fa';
    ctx.beginPath(); ctx.ellipse(7.5, -12.5, 3.8, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1f26';
    ctx.beginPath(); ctx.arc(8.5, -14.2, 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(8.8, -14.6, 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d3138';
    ctx.beginPath(); ctx.moveTo(11.5, -14); ctx.lineTo(16, -12.8); ctx.lineTo(11.5, -11.8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  App.drawKoolmees = drawKoolmees;

  function drawRobin(x, y, o) {
    // Cozy European robin (roodborstje)
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const peck = o.peck || 0;
    const flap = o.fly ? Math.sin((o.t || 0) * 26) * 10 : 0;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    ctx.rotate(peck * 0.45);
    ctx.fillStyle = '#5c4b3c';
    ctx.beginPath(); ctx.moveTo(-8, -7); ctx.lineTo(-18, -5); ctx.lineTo(-16, -10); ctx.closePath(); ctx.fill();
    if (!o.fly) {
      ctx.strokeStyle = '#3d332c'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(-2, 0); ctx.moveTo(2, -3); ctx.lineTo(2, 0); ctx.stroke();
    }
    ctx.fillStyle = '#6f5946';
    ctx.beginPath(); ctx.ellipse(0, -9, 10.5, 8.2, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8682c'; // red-orange breast
    ctx.beginPath(); ctx.ellipse(5, -10, 6.2, 6.8, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2ece1';
    ctx.beginPath(); ctx.ellipse(-1, -4, 5.2, 3.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#594738';
    ctx.beginPath(); ctx.ellipse(-3, -10 - flap * 0.5, 7, 4 + Math.abs(flap) * 0.35, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(210,190,165,0.28)';
    ctx.beginPath(); ctx.ellipse(-3.5, -10.5 - flap * 0.5, 4.2, 1.3, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b1815';
    ctx.beginPath(); ctx.arc(7.5, -13.5, 1.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(7.9, -13.9, 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d2620';
    ctx.beginPath(); ctx.moveTo(11, -13); ctx.lineTo(15.5, -11.8); ctx.lineTo(11, -10.8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  App.drawRobin = drawRobin;

  function drawSquirrel(x, y, o) {
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const sit = !!o.sit;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    // Fluffy curled tail
    ctx.fillStyle = '#9e4c28';
    ctx.beginPath();
    ctx.moveTo(-7, -7);
    ctx.quadraticCurveTo(-22, -20, -14, -31);
    ctx.quadraticCurveTo(-4, -29, -4, -14);
    ctx.closePath(); ctx.fill();
    if (sit) {
      ctx.fillStyle = '#b55b32';
      ctx.beginPath(); ctx.ellipse(0, -11, 7.5, 10, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(3, -21, 5.5, 0, Math.PI * 2); ctx.fill();
      // Tiny acorn
      ctx.fillStyle = '#734b28';
      ctx.beginPath(); ctx.arc(9, -13, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4a2f18';
      ctx.beginPath(); ctx.arc(9, -14.5, 3.5, Math.PI, 0); ctx.fill();
    } else {
      ctx.fillStyle = '#b55b32';
      ctx.beginPath(); ctx.ellipse(0, -7, 9.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(9, -11, 5.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#b55b32';
    ctx.beginPath(); ctx.moveTo(2, -24); ctx.lineTo(4, -29); ctx.lineTo(6, -24); ctx.fill();
    ctx.fillStyle = '#1f1612';
    ctx.beginPath(); ctx.arc(sit ? 5.5 : 11, sit ? -21.5 : -11.5, 1.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(sit ? 5.8 : 11.3, sit ? -21.9 : -11.9, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  App.drawSquirrel = drawSquirrel;

  function drawFox(x, y, o) {
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const w = Math.sin(o.walk || 0) * 4;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    // Fluffy brush tail with soft cream tip
    ctx.fillStyle = '#b85124';
    ctx.beginPath(); ctx.ellipse(-18, -12, 11.5, 5.2, -0.22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#edf0f5';
    ctx.beginPath(); ctx.ellipse(-26, -14, 5.2, 3.6, -0.22, 0, Math.PI * 2); ctx.fill();
    // Shaded back legs
    ctx.strokeStyle = '#241511'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-6, -9); ctx.lineTo(-6 + w * 0.7, 0); ctx.moveTo(10, -9); ctx.lineTo(10 - w * 0.7, 0); ctx.stroke();
    // Front legs
    ctx.strokeStyle = '#3b241d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(-8 - w, 0); ctx.moveTo(8, -9); ctx.lineTo(8 + w, 0); ctx.stroke();
    // Warm storybook body + soft cream chest
    ctx.fillStyle = '#c45b2b';
    ctx.beginPath(); ctx.ellipse(0, -12, 14, 6.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,212,165,0.22)';
    ctx.beginPath(); ctx.ellipse(-1, -15, 9, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2ede6';
    ctx.beginPath(); ctx.ellipse(5, -9.5, 6.2, 3.3, 0, 0, Math.PI * 2); ctx.fill();
    // Head, cheek ruff & pointed ear with dark tip
    ctx.fillStyle = '#c45b2b';
    ctx.beginPath(); ctx.moveTo(7, -15); ctx.lineTo(17, -23); ctx.lineTo(25, -15); ctx.lineTo(13, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2ede6';
    ctx.beginPath(); ctx.ellipse(15, -14.5, 4.5, 2.2, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c45b2b';
    ctx.beginPath(); ctx.moveTo(9, -19); ctx.lineTo(11, -27); ctx.lineTo(14.5, -20); ctx.fill();
    ctx.fillStyle = '#2d1c16';
    ctx.beginPath(); ctx.moveTo(10.2, -24.2); ctx.lineTo(11, -27); ctx.lineTo(12.6, -23.8); ctx.fill();
    // Expressive eye + catchlight + nose
    ctx.fillStyle = '#1f1612';
    ctx.beginPath(); ctx.arc(17.5, -17.5, 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(17.9, -17.9, 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f1612';
    ctx.beginPath(); ctx.arc(24.5, -15, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  App.drawFox = drawFox;

  function drawDeer(x, y, o) {
    // Graceful winter stag silhouette with subtle depth & eye gleam
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const w = Math.sin(o.walk || 0) * 4;
    const headUp = o.headUp || 0;
    const col = o.silColor || '#1e2a3c';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    // Shaded back legs
    ctx.save(); ctx.globalAlpha = 0.72;
    ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -18); ctx.lineTo(-6 + w * 0.6, 0);
    ctx.moveTo(11, -18); ctx.lineTo(11 - w * 0.6, 0);
    ctx.stroke();
    ctx.restore();
    // Front legs
    ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -18); ctx.lineTo(-10 - w, 0);
    ctx.moveTo(8, -18); ctx.lineTo(8 + w, 0);
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, -21, 16, 7.6, 0, 0, Math.PI * 2); ctx.fill();
    // Soft moonlit rim on stag back
    ctx.strokeStyle = 'rgba(210, 228, 250, 0.25)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(0, -24.5, 12, 2.8, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    // Tiny tufted tail
    ctx.fillStyle = 'rgba(225,235,248,0.45)';
    ctx.beginPath(); ctx.ellipse(-15, -22, 3, 2, -0.3, 0, Math.PI * 2); ctx.fill();
    // Neck + head
    ctx.save();
    ctx.translate(12, -24);
    ctx.rotate(-0.2 - headUp * 0.35);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(2, -16); ctx.lineTo(8, -14); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, -16, 6.5, 3.6, 0.2, 0, Math.PI * 2); ctx.fill();
    // Tiny ear & subtle catchlight
    ctx.beginPath(); ctx.ellipse(3, -19.5, 1.8, 3.2, -0.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,248,225,0.65)';
    ctx.beginPath(); ctx.arc(8.5, -16.8, 0.75, 0, Math.PI * 2); ctx.fill();
    // Antlers
    ctx.strokeStyle = col; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(4, -19); ctx.lineTo(1, -30); ctx.moveTo(3, -25); ctx.lineTo(-3, -28);
    ctx.moveTo(6, -19); ctx.lineTo(10, -31); ctx.moveTo(8, -26); ctx.lineTo(13, -28);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }
  App.drawDeer = drawDeer;

  function drawOwl(x, y, t, dir) {
    const ctx = App.ctx;
    const flap = Math.sin(t * 7.5) * 14;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    ctx.fillStyle = 'rgba(220, 214, 200, 0.85)';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(-16, -12 - flap, -30, -2 - flap * 0.8); ctx.quadraticCurveTo(-12, 5, 0, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(14, -14 - flap, 28, -4 - flap * 0.8); ctx.quadraticCurveTo(12, 5, 0, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(182, 174, 160, 0.92)';
    ctx.beginPath(); ctx.ellipse(0, 2, 10, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(9, -1, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  App.drawOwl = drawOwl;

  function drawBike(x, y, t, silColor) {
    // Classic Dutch omafiets silhouette with warm headlight cone!
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    // Wheels
    ctx.strokeStyle = silColor; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(-18, -12, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(18, -12, 11, 0, Math.PI * 2); ctx.stroke();
    // Frame
    ctx.beginPath();
    ctx.moveTo(-18, -12); ctx.lineTo(-4, -26); ctx.lineTo(14, -28); ctx.lineTo(18, -12);
    ctx.moveTo(-4, -26); ctx.lineTo(-4, -12); ctx.lineTo(14, -28);
    ctx.moveTo(14, -28); ctx.lineTo(12, -36);
    ctx.stroke();
    // Tiny warm headlight beam
    const hg = ctx.createLinearGradient(17, -30, 80, -22);
    hg.addColorStop(0, 'rgba(255, 232, 165, 0.55)');
    hg.addColorStop(1, 'rgba(255, 232, 165, 0)');
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.moveTo(17, -31); ctx.lineTo(80, -40); ctx.lineTo(80, -8); ctx.lineTo(17, -27); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff0b8';
    ctx.beginPath(); ctx.arc(16, -29, 2.2, 0, Math.PI * 2); ctx.fill();
    // Rider silhouette
    ctx.fillStyle = silColor;
    ctx.beginPath(); ctx.ellipse(-2, -38, 6.5, 11, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(3, -52, 5.8, 0, Math.PI * 2); ctx.fill();
    // Scarf fluttering behind!
    ctx.strokeStyle = '#d47c54'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-1, -46); ctx.quadraticCurveTo(-14, -44 + Math.sin(t * 9) * 3, -24, -41); ctx.stroke();
    ctx.restore();
  }
  App.drawBike = drawBike;

  function drawSled(x, y, silColor) {
    const ctx = App.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = silColor; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(18, 0); ctx.quadraticCurveTo(25, 0, 26, -7); ctx.stroke();
    ctx.fillStyle = silColor;
    ctx.fillRect(-18, -8, 32, 4);
    ctx.fillStyle = '#9e3b36';
    rrect(ctx, -13, -24, 22, 16, 2); ctx.fill();
    ctx.fillStyle = '#ebd08a';
    ctx.fillRect(-4, -24, 4, 16);
    ctx.fillRect(-13, -18, 22, 3);
    ctx.restore();
  }
  App.drawSled = drawSled;

  // ---- Sky color interpolator based on user skyMode or real local time ----
  function getSkyPalette() {
    const mode = (App.cfg && App.cfg.skyMode) || 'auto';
    if (mode === 'dawn') {
      return { top: '#3c4c7d', bot: '#cf8c6e', hillA: '#d4cbd6', hillB: '#9aa0ba', starAlpha: 0.35, sun: true, moon: false, houseGlow: 0.82 };
    }
    if (mode === 'dusk') {
      return { top: '#1c284d', bot: '#8c5362', hillA: '#8ea0bc', hillB: '#5d6e8f', starAlpha: 0.72, sun: false, moon: true, houseGlow: 0.96 };
    }
    if (mode === 'night') {
      return { top: '#0c162c', bot: '#21365a', hillA: '#63799a', hillB: '#3f5070', starAlpha: 1.0, sun: false, moon: true, houseGlow: 1.0 };
    }
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    if (h >= 10 && h < 15.3) {
      return { top: '#4d6f96', bot: '#9db7ce', hillA: '#dbe6f0', hillB: '#b5c8dc', starAlpha: 0.08, sun: true, moon: false, houseGlow: 0.45 };
    }
    if (h >= 15.3 && h < 16.5) {
      return { top: '#3c4c7d', bot: '#cf8c6e', hillA: '#d4cbd6', hillB: '#9aa0ba', starAlpha: 0.35, sun: true, moon: false, houseGlow: 0.78 };
    }
    if (h >= 16.5 && h < 17.6) {
      return { top: '#1c284d', bot: '#8c5362', hillA: '#8ea0bc', hillB: '#5d6e8f', starAlpha: 0.72, sun: false, moon: true, houseGlow: 0.95 };
    }
    return { top: '#0e1930', bot: '#243a61', hillA: '#6c82a3', hillB: '#465878', starAlpha: 1.0, sun: false, moon: true, houseGlow: 1.0 };
  }

  function drawWallClock(ctx, timeSec) {
    const cx = 131, cy = 212, r = 37;
    ctx.save();
    // Silent top-of-the-hour cuckoo bird peeking playfully from the right side of the clock!
    if (room.cuckooTimer > 0) {
      const p = clamp(room.cuckooTimer / 6, 0, 1);
      const slide = Math.sin(Math.min(1, (6 - room.cuckooTimer) / 0.8) * Math.PI * 0.5) * Math.sin(Math.min(1, room.cuckooTimer / 0.8) * Math.PI * 0.5);
      const bx = cx + r - 4 + slide * 28;
      const by = cy - 4;
      ctx.fillStyle = '#5c3c24';
      rrect(ctx, bx - 10, by + 6, 18, 4, 1.5); ctx.fill();
      // Cute tiny wooden cuckoo bird
      ctx.fillStyle = '#c97b38';
      ctx.beginPath(); ctx.ellipse(bx, by, 7, 5, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8b85c';
      ctx.beginPath(); ctx.ellipse(bx - 1, by - 1, 4.5, 2.8, -0.35 + Math.sin((timeSec || 0) * 14) * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2a43a';
      ctx.beginPath(); ctx.moveTo(bx + 6, by - 1); ctx.lineTo(bx + 11, by + 1); ctx.lineTo(bx + 6, by + 2.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1d140e';
      ctx.beginPath(); ctx.arc(bx + 3.5, by - 1.5, 1.1, 0, Math.PI * 2); ctx.fill();
      // Soft silent chime halo around the clock
      const cg = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r + 24);
      cg.addColorStop(0, `rgba(255, 226, 138, ${0.28 * p})`);
      cg.addColorStop(1, 'rgba(255, 210, 110, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(cx, cy, r + 24, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#301b10';
    ctx.beginPath(); ctx.arc(cx, cy, r + 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c99b52'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#f2e3c6';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3c2718'; ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const inR = i % 3 === 0 ? r - 8 : r - 5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * inR, cy + Math.sin(ang) * inR);
      ctx.lineTo(cx + Math.cos(ang) * (r - 2), cy + Math.sin(ang) * (r - 2));
      ctx.stroke();
    }
    const now = new Date();
    const min = now.getMinutes() + now.getSeconds() / 60;
    const hr = (now.getHours() % 12) + min / 60;
    const ha = (hr / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#2c1a10'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * 18, cy + Math.sin(ha) * 18); ctx.stroke();
    const ma = (min / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ma) * 26, cy + Math.sin(ma) * 26); ctx.stroke();
    ctx.fillStyle = '#b57b32';
    ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawWindowAndOutdoors(ctx, th, timeSec, state) {
    const wx = 345, wy = 140, ww = 590, wh = 338;
    const sky = getSkyPalette();

    ctx.save();
    rrect(ctx, wx, wy, ww, wh, 10); ctx.clip();
    const sg = ctx.createLinearGradient(0, wy, 0, wy + wh);
    sg.addColorStop(0, sky.top);
    sg.addColorStop(1, sky.bot);
    ctx.fillStyle = sg;
    ctx.fillRect(wx, wy, ww, wh);

    const weather = room.weather || 'gentle';
    const starBoost = weather === 'clear' ? 1.35 : (weather === 'flurry' ? 0.45 : 1.0);
    if (sky.starAlpha * starBoost > 0.05) {
      for (const s of state.stars) {
        const tw = 0.55 + 0.45 * Math.sin(timeSec * 2 + s.ph);
        ctx.fillStyle = `rgba(255, 248, 224, ${Math.min(1, sky.starAlpha * starBoost) * tw})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (weather === 'clear' ? 1.18 : 1), 0, Math.PI * 2); ctx.fill();
      }
    }
    if (weather === 'aurora' && sky.starAlpha >= 0.35) {
      ctx.save();
      ctx.globalAlpha = 0.19;
      const cols = ['#56c7a0', '#63d9b8', '#b8e090'];
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = cols[i];
        ctx.lineWidth = 24 - i * 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let px = wx; px <= wx + ww; px += 30) {
          const py = 188 + i * 14 + Math.sin(px * 0.011 + timeSec * 0.35 + i * 1.2) * 18;
          if (px === wx) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
    if (weather === 'flurry') {
      ctx.fillStyle = 'rgba(218, 232, 248, 0.12)';
      ctx.fillRect(wx, wy, ww, wh);
    }
    if (sky.moon) {
      const mHalo = ctx.createRadialGradient(465, 212, 12, 465, 212, 74);
      mHalo.addColorStop(0, 'rgba(248, 240, 214, 0.24)');
      mHalo.addColorStop(1, 'rgba(248, 240, 214, 0)');
      ctx.fillStyle = mHalo;
      ctx.beginPath(); ctx.arc(465, 212, 74, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8f0d6';
      ctx.beginPath(); ctx.arc(465, 212, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sky.top;
      ctx.beginPath(); ctx.arc(475, 206, 21, 0, Math.PI * 2); ctx.fill();
    } else if (sky.sun) {
      const sunG = ctx.createRadialGradient(805, 310, 6, 805, 310, 95);
      sunG.addColorStop(0, 'rgba(255,235,190,0.85)');
      sunG.addColorStop(1, 'rgba(255,205,150,0)');
      ctx.fillStyle = sunG;
      ctx.beginPath(); ctx.arc(805, 310, 95, 0, Math.PI * 2); ctx.fill();
    }

    // Silent distant fireworks blooming softly behind the snowy hills
    if (state.fireworks && state.fireworks.length) {
      for (const fw of state.fireworks) {
        const p = clamp(fw.t / fw.dur, 0, 1);
        const fade = p < 0.7 ? 1 : (1 - p) / 0.3;
        const rad = fw.maxR * Math.pow(p, 0.55);
        // Subtle atmospheric sky bloom behind the sparks
        const bloom = ctx.createRadialGradient(fw.x, fw.y, 1, fw.x, fw.y, rad * 1.15);
        bloom.addColorStop(0, fw.glowColor.replace('A', (0.28 * fade).toFixed(3)));
        bloom.addColorStop(1, fw.glowColor.replace('A', '0'));
        ctx.fillStyle = bloom;
        ctx.beginPath(); ctx.arc(fw.x, fw.y, rad * 1.15, 0, Math.PI * 2); ctx.fill();
        // Delicate spark streaks
        ctx.save();
        ctx.globalAlpha = fade * 0.88;
        ctx.fillStyle = fw.color;
        for (let i = 0; i < fw.rays; i++) {
          const ang = (i / fw.rays) * Math.PI * 2 + fw.seed;
          const dist = rad * (0.65 + ((i * 37) % 10) * 0.038);
          const droopy = p * p * 18;
          const sx0 = fw.x + Math.cos(ang) * dist;
          const sy0 = fw.y + Math.sin(ang) * dist + droopy;
          ctx.beginPath(); ctx.arc(sx0, sy0, fw.dot * (1 - p * 0.45), 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(sx0 - Math.cos(ang) * 4, sy0 - Math.sin(ang) * 4, fw.dot * 0.45, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    // High-sky ambient scenes (Santa sleigh, hot air balloon, airship, birds!) draw high in the sky
    if (state.activeSky) state.activeSky.draw(state.activeSky.t);

    // Sky-layer outdoor scenes (aurora, shooting star, distant plane, owl) draw BEHIND hills
    const ao = state.activeOutdoor;
    if (ao && ao.layer === 'sky') ao.draw(ao.t);

    const viewMode = (App.cfg && App.cfg.viewMode) || 'village';
    const evP = room.eveningProgress || 0;
    const roofSnow = 3 + (room.snowDepth || 0) * 3.5;

    if (viewMode === 'canals') {
      // Classic Dutch canal houses along a gently frozen canal!
      const canalDefs = [
        { x: 374, w: 58, h: 98, col: '#4a2829', gable: 'step' },
        { x: 436, w: 52, h: 112, col: '#2b4744', gable: 'bell' },
        { x: 492, w: 54, h: 92, col: '#5c4430', gable: 'step' },
        { x: 550, w: 48, h: 105, col: '#3a324d', gable: 'flat' },
        { x: 642, w: 56, h: 108, col: '#5e2f2e', gable: 'step' },
        { x: 702, w: 52, h: 96, col: '#2e4254', gable: 'bell' },
        { x: 758, w: 58, h: 110, col: '#4d3d2f', gable: 'step' },
        { x: 820, w: 56, h: 92, col: '#3a4a3a', gable: 'flat' }
      ];
      // Soft frozen canal horizon shimmer
      ctx.fillStyle = '#334864';
      ctx.fillRect(wx, 424, ww, 56);
      canalDefs.forEach((h, hi) => {
        const hy = 438 - h.h;
        ctx.fillStyle = h.col;
        ctx.fillRect(h.x, hy, h.w, h.h);
        if (h.gable === 'step') {
          ctx.fillRect(h.x + 8, hy - 12, h.w - 16, 12);
          ctx.fillRect(h.x + 16, hy - 22, h.w - 32, 10);
          ctx.fillStyle = '#e5eef7';
          ctx.fillRect(h.x + 16, hy - 24, h.w - 32, 3);
        } else if (h.gable === 'bell') {
          ctx.beginPath(); ctx.moveTo(h.x, hy); ctx.quadraticCurveTo(h.x + h.w / 2, hy - 34, h.x + h.w, hy); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#e5eef7';
          ctx.beginPath(); ctx.moveTo(h.x + 4, hy); ctx.quadraticCurveTo(h.x + h.w / 2, hy - 32, h.x + h.w - 4, hy); ctx.lineTo(h.x + h.w - 8, hy); ctx.quadraticCurveTo(h.x + h.w / 2, hy - 26, h.x + 8, hy); ctx.closePath(); ctx.fill();
        } else {
          ctx.fillStyle = '#e5eef7';
          ctx.fillRect(h.x - 2, hy - 4, h.w + 4, 4 + roofSnow * 0.4);
        }
        const winPulse = 0.88 + 0.12 * Math.sin(timeSec * 0.45 + hi * 1.9);
        ctx.fillStyle = `rgba(255, 206, 118, ${Math.min(1, (0.45 + sky.houseGlow * 0.55) * winPulse)})`;
        for (let wy0 = hy + 14; wy0 < 416; wy0 += 28) {
          ctx.fillRect(h.x + 10, wy0, 12, 15);
          if (hi % 2 === 0 || evP > 0.3 || sky.houseGlow > 0.7) {
            ctx.fillRect(h.x + h.w - 22, wy0, 12, 15);
          }
        }
        // Subtle warm golden window reflections stretching onto the canal ice
        ctx.fillStyle = `rgba(255, 204, 115, ${0.14 + evP * 0.08})`;
        ctx.fillRect(h.x + 8, 438, h.w - 16, 20);
      });
      // Cute arched bridge silhouette between the left & right canal rows
      ctx.fillStyle = '#2d2830';
      ctx.beginPath(); ctx.moveTo(582, 438); ctx.quadraticCurveTo(620, 412, 658, 438); ctx.lineTo(658, 444); ctx.quadraticCurveTo(620, 424, 582, 444); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e5eef7';
      ctx.fillRect(584, 426, 72, 2.5);
    } else if (viewMode === 'forest') {
      // Majestic snowy alpine peaks + layered pine forest + cozy wooden cabin!
      ctx.fillStyle = '#475c78';
      ctx.beginPath(); ctx.moveTo(wx, 448); ctx.lineTo(445, 298); ctx.lineTo(575, 448); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#364963';
      ctx.beginPath(); ctx.moveTo(510, 448); ctx.lineTo(665, 272); ctx.lineTo(815, 448); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#405673';
      ctx.beginPath(); ctx.moveTo(745, 448); ctx.lineTo(875, 306); ctx.lineTo(wx + ww, 448); ctx.closePath(); ctx.fill();
      // Crisp snow-capped ridges
      ctx.fillStyle = 'rgba(232, 242, 252, 0.72)';
      ctx.beginPath(); ctx.moveTo(410, 340); ctx.lineTo(445, 298); ctx.lineTo(482, 340); ctx.lineTo(445, 326); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(618, 324); ctx.lineTo(665, 272); ctx.lineTo(712, 324); ctx.lineTo(665, 308); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(840, 345); ctx.lineTo(875, 306); ctx.lineTo(908, 345); ctx.lineTo(875, 332); ctx.closePath(); ctx.fill();
      // Dense layered alpine pine trees
      const fTrees = [362, 396, 428, 466, 512, 548, 594, 628, 702, 742, 782, 822, 858, 896, 926];
      fTrees.forEach((px, i) => {
        const ph = 56 + (i % 4) * 18;
        ctx.fillStyle = i % 2 === 0 ? '#1d363f' : '#25444a';
        ctx.beginPath(); ctx.moveTo(px - 22, 444); ctx.lineTo(px, 444 - ph); ctx.lineTo(px + 22, 444); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(232, 242, 252, 0.56)';
        ctx.beginPath(); ctx.moveTo(px - 9, 444 - ph + 22); ctx.lineTo(px, 444 - ph); ctx.lineTo(px + 9, 444 - ph + 22); ctx.closePath(); ctx.fill();
      });
      // Cozy tiny timber chalet nestled between the pines
      ctx.fillStyle = '#3d281c'; ctx.fillRect(634, 404, 52, 32);
      ctx.beginPath(); ctx.moveTo(626, 406); ctx.lineTo(660, 382); ctx.lineTo(694, 406); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e5eef7';
      ctx.beginPath(); ctx.moveTo(626, 405); ctx.lineTo(660, 380 - roofSnow * 0.4); ctx.lineTo(694, 405); ctx.lineTo(660, 388); ctx.closePath(); ctx.fill();
      ctx.fillStyle = `rgba(255, 206, 112, ${0.65 + sky.houseGlow * 0.35})`;
      ctx.fillRect(646, 414, 10, 10);
      ctx.fillRect(664, 414, 10, 10);
    } else {
      // Default: Distant snowy hills & cozy village cottages!
      ctx.fillStyle = sky.hillB;
      ctx.beginPath(); ctx.moveTo(wx, 480); ctx.quadraticCurveTo(500, 365, 690, 412); ctx.quadraticCurveTo(850, 370, wx + ww, 410); ctx.lineTo(wx + ww, 480); ctx.closePath(); ctx.fill();

      // Distant pine silhouettes (with delicate snow tips)
      const pineXs = [382, 415, 535, 560, 725, 760, 888, 912];
      for (let i = 0; i < pineXs.length; i++) {
        const px = pineXs[i], ph = 48 + (i % 3) * 18;
        ctx.fillStyle = '#243a49';
        ctx.beginPath(); ctx.moveTo(px - 18, 430); ctx.lineTo(px, 430 - ph); ctx.lineTo(px + 18, 430); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(232, 242, 252, 0.52)';
        ctx.beginPath(); ctx.moveTo(px - 7, 430 - ph + 19); ctx.lineTo(px, 430 - ph); ctx.lineTo(px + 7, 430 - ph + 19); ctx.closePath(); ctx.fill();
      }

      // Curling chimney smoke from distant cottages
      for (const sm of state.chimneySmoke) {
        const a = clamp(sm.life / sm.maxLife, 0, 1) * 0.32;
        ctx.fillStyle = `rgba(225, 232, 245, ${a})`;
        ctx.beginPath(); ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2); ctx.fill();
      }

      // Tiny cottages with chimneys, growing roof snow & softly living lit windows
      const houses = [{ x: 438, y: 392, w: 58, h: 36, chX: 478 }, { x: 645, y: 396, w: 46, h: 32, chX: 673 }];
      for (let hi = 0; hi < houses.length; hi++) {
        const h = houses[hi];
        ctx.fillStyle = '#2f2936';
        ctx.fillRect(h.chX, h.y - 23, 8, 16);
        ctx.fillStyle = '#262d3d';
        ctx.fillRect(h.x, h.y, h.w, h.h);
        ctx.beginPath(); ctx.moveTo(h.x - 6, h.y); ctx.lineTo(h.x + h.w / 2, h.y - 22); ctx.lineTo(h.x + h.w + 6, h.y); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e5eef7';
        ctx.beginPath(); ctx.moveTo(h.x - 6, h.y); ctx.lineTo(h.x + h.w / 2, h.y - 22 - (roofSnow - 3) * 0.5); ctx.lineTo(h.x + h.w + 6, h.y); ctx.lineTo(h.x + h.w + 2, h.y - roofSnow); ctx.lineTo(h.x + h.w / 2, h.y - 19); ctx.lineTo(h.x - 2, h.y - roofSnow); ctx.closePath(); ctx.fill();
        const winPulse = 0.88 + 0.12 * Math.sin(timeSec * 0.45 + hi * 2.1);
        ctx.fillStyle = `rgba(255, 200, 108, ${Math.min(1, (0.4 + sky.houseGlow * 0.6) * winPulse)})`;
        ctx.fillRect(h.x + 12, h.y + 12, 12, 11);
        if (hi === 0 || evP > 0.25 || sky.houseGlow > 0.7) {
          ctx.fillRect(h.x + h.w - 24, h.y + 12, 12, 11);
        }
        // Cute upstairs gable window lights up softly later in the evening!
        if (evP > 0.55 || sky.houseGlow > 0.9) {
          ctx.fillStyle = `rgba(255, 214, 130, ${0.72 * winPulse})`;
          ctx.beginPath(); ctx.arc(h.x + h.w / 2, h.y - 7, 3.2, 0, Math.PI * 2); ctx.fill();
        }
        // Soft window warmth halo (bigger closer to midnight!)
        ctx.fillStyle = `rgba(255, 195, 95, ${0.14 + evP * 0.08})`;
        ctx.beginPath(); ctx.arc(h.x + h.w / 2, h.y + 18, 28 + evP * 10, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Wooden snowy garden fence along the hillside
    ctx.fillStyle = '#473c3b';
    ctx.fillRect(wx + 24, 434, 170, 3);
    ctx.fillRect(wx + 24, 442, 170, 2.5);
    for (let fx = wx + 30; fx < wx + 194; fx += 24) {
      ctx.fillStyle = '#3d3332';
      ctx.fillRect(fx, 427, 5, 22);
      ctx.fillStyle = '#eef5fc';
      ctx.fillRect(fx - 1, 425, 7, 3);
    }

    // Vintage garden lamppost with warm glowing amber pool
    const lx = 594, ly = 442;
    const lpGlow = ctx.createRadialGradient(lx, ly - 48, 3, lx, ly - 48, 56);
    lpGlow.addColorStop(0, `rgba(255, 220, 130, ${0.28 + sky.houseGlow * 0.25})`);
    lpGlow.addColorStop(1, 'rgba(255, 195, 100, 0)');
    ctx.fillStyle = lpGlow;
    ctx.beginPath(); ctx.arc(lx, ly - 48, 56, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#242a33';
    ctx.fillRect(lx - 2, ly - 44, 4, 46);
    ctx.fillRect(lx - 6, ly - 44, 12, 3);
    ctx.beginPath(); ctx.moveTo(lx - 7, ly - 52); ctx.lineTo(lx, ly - 57); ctx.lineTo(lx + 7, ly - 52); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe59c';
    ctx.fillRect(lx - 4, ly - 52, 8, 8);

    // Foreground snowy ground
    ctx.fillStyle = sky.hillA;
    ctx.beginPath(); ctx.moveTo(wx, 480); ctx.lineTo(wx, 446); ctx.quadraticCurveTo(640, 425, wx + ww, 448); ctx.lineTo(wx + ww, 480); ctx.closePath(); ctx.fill();

    // Warm snow reflection beneath the lamppost
    const snowGlow = ctx.createRadialGradient(lx, 448, 4, lx, 448, 46);
    snowGlow.addColorStop(0, `rgba(255, 212, 130, ${0.14 + sky.houseGlow * 0.16})`);
    snowGlow.addColorStop(1, 'rgba(255, 212, 130, 0)');
    ctx.fillStyle = snowGlow;
    ctx.beginPath(); ctx.ellipse(lx, 448, 46, 12, 0, 0, Math.PI * 2); ctx.fill();

    // Small snowy berry bushes flanking the garden edge
    for (const bx of [376, 868]) {
      ctx.fillStyle = '#284539';
      ctx.beginPath(); ctx.arc(bx, 456, 12, Math.PI, 0); ctx.arc(bx + 14, 458, 10, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e8f1fa';
      ctx.beginPath(); ctx.arc(bx, 450, 7, Math.PI, 0); ctx.arc(bx + 14, 453, 5.5, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#c43e36';
      for (const [dx, dy] of [[-4, -2], [5, -1], [15, -2]]) {
        ctx.beginPath(); ctx.arc(bx + dx, 456 + dy, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Growing snowman in the garden (stages 1..5)
    if (room.snowmanStage >= 1) {
      const sx = 782, sy = 466;
      ctx.fillStyle = '#f2f7fc';
      ctx.beginPath(); ctx.arc(sx, sy - 10, 14, 0, Math.PI * 2); ctx.fill();
      if (room.snowmanStage >= 2) { ctx.beginPath(); ctx.arc(sx, sy - 27, 10, 0, Math.PI * 2); ctx.fill(); }
      if (room.snowmanStage >= 3) { ctx.beginPath(); ctx.arc(sx, sy - 41, 7.2, 0, Math.PI * 2); ctx.fill(); }
      if (room.snowmanStage >= 4) {
        ctx.fillStyle = '#e87834';
        ctx.beginPath(); ctx.moveTo(sx, sy - 41); ctx.lineTo(sx - 9, sy - 39); ctx.lineTo(sx, sy - 38.5); ctx.fill();
        ctx.fillStyle = '#c43e36';
        ctx.fillRect(sx - 8, sy - 34, 16, 4);
      }
      if (room.snowmanStage >= 5) {
        ctx.fillStyle = '#232833';
        ctx.fillRect(sx - 9, sy - 48, 18, 3);
        ctx.fillRect(sx - 6, sy - 59, 12, 11);
      }
    }

    // Cute snowy wooden garden bird feeder on a post near right berry bush
    ctx.save();
    ctx.fillStyle = '#523826';
    ctx.fillRect(834, 412, 5, 42);
    ctx.fillStyle = '#6e492e';
    ctx.fillRect(822, 410, 29, 4);
    ctx.fillRect(826, 396, 21, 14);
    ctx.beginPath(); ctx.moveTo(818, 398); ctx.lineTo(836.5, 384); ctx.lineTo(855, 398); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e6eff7';
    ctx.beginPath(); ctx.moveTo(818, 397); ctx.lineTo(836.5, 383); ctx.lineTo(855, 397); ctx.lineTo(836.5, 388); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d9bf78';
    ctx.beginPath(); ctx.arc(832, 409, 2.5, 0, Math.PI * 2); ctx.arc(841, 409, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Long-stay outdoor village events (oliebollenkraam, kids snowball camp, ice patch)
    if (state.activeOutEvent) state.activeOutEvent.draw(state.activeOutEvent.t);

    // Ground-layer outdoor micro-scene (clipped cleanly inside window!)
    if (ao && (!ao.layer || ao.layer === 'ground')) ao.draw(ao.t);

    // Outdoor FX particles (sparkler sparks, snow shovel puffs, snowman fluff!)
    for (const p of state.outdoorFxParticles) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      ctx.globalAlpha = a;
      if (p.kind === 'text') {
        ctx.font = `bold ${p.size}px Georgia, serif`;
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Falling snow inside window
    ctx.fillStyle = '#ffffff';
    for (const f of state.snowflakes) {
      ctx.globalAlpha = f.a;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Delicate translucent ice flowers (ijsbloemen) & faint winter condensation in outer corners
    const frost = clamp(room.frost !== undefined ? room.frost : 0.22, 0, 1);
    if (frost > 0.03) {
      ctx.save();
      const corners = [
        [wx + 2, wy + 2, 1, 1],
        [wx + ww - 2, wy + 2, -1, 1],
        [wx + 2, wy + wh - 4, 1, -1],
        [wx + ww - 2, wy + wh - 4, -1, -1]
      ];
      for (const [cx0, cy0, sx, sy] of corners) {
        const rad = 28 + frost * 54;
        const cg = ctx.createRadialGradient(cx0, cy0, 2, cx0, cy0, rad);
        cg.addColorStop(0, `rgba(226, 240, 255, ${(0.24 * frost).toFixed(3)})`);
        cg.addColorStop(0.55, `rgba(205, 228, 252, ${(0.1 * frost).toFixed(3)})`);
        cg.addColorStop(1, 'rgba(205, 228, 252, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(cx0, cy0, rad, 0, Math.PI * 2); ctx.fill();

        // Fine fern-like crystalline frost fronds
        ctx.strokeStyle = `rgba(238, 248, 255, ${(0.36 * frost).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.lineCap = 'round';
        const branches = [0.22, 0.56, 0.92, 1.24];
        for (let bi = 0; bi < branches.length; bi++) {
          const ang = branches[bi];
          const len = (18 + (bi % 2) * 14 + frost * 26);
          const ex = cx0 + Math.cos(ang) * len * sx;
          const ey = cy0 + Math.sin(ang) * len * sy;
          ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(ex, ey); ctx.stroke();
          // Tiny side feather needles
          for (const t of [0.42, 0.72]) {
            const mx = cx0 + (ex - cx0) * t;
            const my = cy0 + (ey - cy0) * t;
            const sl = 4 + frost * 5;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(mx + Math.cos(ang - 0.58) * sl * sx, my + Math.sin(ang - 0.58) * sl * sy);
            ctx.moveTo(mx, my);
            ctx.lineTo(mx + Math.cos(ang + 0.58) * sl * sx, my + Math.sin(ang + 0.58) * sl * sy);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    ctx.restore();

    // Window frame & mullions
    ctx.strokeStyle = th.mantel;
    ctx.lineWidth = 14;
    rrect(ctx, wx, wy, ww, wh, 8); ctx.stroke();
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(wx + ww / 3, wy); ctx.lineTo(wx + ww / 3, wy + wh);
    ctx.moveTo(wx + (2 * ww) / 3, wy); ctx.lineTo(wx + (2 * ww) / 3, wy + wh);
    ctx.moveTo(wx, wy + wh * 0.52); ctx.lineTo(wx + ww, wy + wh * 0.52);
    ctx.stroke();

    // Warm hanging paper star lanterns in the outer upper window corners
    for (const st of [{ x: 392, y: 204, r: 16, str: 64 }, { x: 874, y: 188, r: 12, str: 48 }]) {
      const sway = Math.sin(timeSec * 0.9 + st.x) * 2;
      ctx.strokeStyle = 'rgba(220, 195, 145, 0.55)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(st.x, wy); ctx.lineTo(st.x + sway, st.y - st.r * 0.6); ctx.stroke();
      const sg2 = ctx.createRadialGradient(st.x + sway, st.y, 2, st.x + sway, st.y, st.r * 2.2);
      sg2.addColorStop(0, 'rgba(255, 224, 140, 0.48)');
      sg2.addColorStop(1, 'rgba(255, 190, 95, 0)');
      ctx.fillStyle = sg2;
      ctx.beginPath(); ctx.arc(st.x + sway, st.y, st.r * 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe59c';
      ctx.beginPath();
      for (let p = 0; p < 14; p++) {
        const ang = (p * Math.PI) / 7 - Math.PI / 2;
        const rad = p % 2 === 0 ? st.r : st.r * 0.46;
        const px0 = st.x + sway + Math.cos(ang) * rad;
        const py0 = st.y + Math.sin(ang) * rad;
        if (p === 0) ctx.moveTo(px0, py0); else ctx.lineTo(px0, py0);
      }
      ctx.closePath(); ctx.fill();
    }

    // Windowsill + slowly thickening snow puff
    ctx.fillStyle = th.tableTop;
    rrect(ctx, wx - 18, wy + wh - 2, ww + 36, 20, 4); ctx.fill();
    const sillSnow = 4 + (room.snowDepth || 0) * 5;
    ctx.fillStyle = 'rgba(232,242,252,0.58)';
    ctx.fillRect(wx + 2, wy + wh - sillSnow - 2, ww - 4, sillSnow);

    // Outer windowsill cozy props (middle x:440..830 kept wide open for birds & squirrel!)
    // Left corner: terracotta winter plant + glowing amber tealight
    ctx.fillStyle = '#9e4c36';
    ctx.beginPath(); ctx.moveTo(372, 464); ctx.lineTo(394, 464); ctx.lineTo(390, 478); ctx.lineTo(376, 478); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2c5c42';
    ctx.beginPath(); ctx.ellipse(377, 456, 7, 4, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(389, 455, 7, 4, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(383, 451, 5, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d4823d';
    rrect(ctx, 405, 468, 12, 10, 2); ctx.fill();
    const tlFlick = 0.8 + Math.sin(timeSec * 11) * 0.2;
    ctx.fillStyle = `rgba(255, 210, 110, ${0.32 * tlFlick})`;
    ctx.beginPath(); ctx.arc(411, 465, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe082';
    ctx.beginPath(); ctx.ellipse(411, 465, 2.2, 4, 0, 0, Math.PI * 2); ctx.fill();

    // Right corner: stacked vintage books + glowing mini glass lantern
    ctx.fillStyle = '#6e2e2b'; rrect(ctx, 854, 470, 34, 8, 1.5); ctx.fill();
    ctx.fillStyle = '#2d4c46'; rrect(ctx, 858, 462, 28, 8, 1.5); ctx.fill();
    ctx.fillStyle = '#d9bf8c'; ctx.fillRect(862, 465, 18, 2);
    ctx.fillStyle = 'rgba(255, 215, 125, 0.26)';
    ctx.beginPath(); ctx.arc(902, 466, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2b241f'; rrect(ctx, 895, 456, 14, 22, 2); ctx.fill();
    ctx.fillStyle = '#ffe296'; ctx.fillRect(898, 460, 8, 13);

    // Side curtains + delicate trailing fairy-light strings
    for (const side of [-1, 1]) {
      const cx0 = side < 0 ? wx - 36 : wx + ww + 36;
      const dx = side < 0 ? 1 : -1;
      ctx.fillStyle = th.curtain;
      ctx.beginPath();
      ctx.moveTo(cx0, wy - 14);
      ctx.lineTo(cx0 + dx * 68, wy - 14);
      ctx.quadraticCurveTo(cx0 + dx * 58, wy + wh * 0.45, cx0 + dx * 28, wy + wh * 0.65);
      ctx.quadraticCurveTo(cx0 + dx * 56, wy + wh * 0.85, cx0 + dx * 52, wy + wh + 28);
      ctx.lineTo(cx0, wy + wh + 28);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = th.curtainShade;
      ctx.fillRect(cx0 + (side < 0 ? 0 : -14), wy - 14, 14, wh + 42);
      ctx.fillStyle = '#d4a353';
      ctx.fillRect(cx0 + (side < 0 ? 0 : -34), wy + wh * 0.64, 34, 6);

      // Tiny warm fairy lights along inner curtain drape
      for (let i = 0; i < 6; i++) {
        const fy = wy + 22 + i * 54;
        const fx = cx0 + dx * (side < 0 ? 50 - i * 4 : 48 - i * 3.5);
        const tw = 0.55 + 0.45 * Math.sin(timeSec * 2.2 + i * 1.4 + side);
        ctx.fillStyle = `rgba(255, 222, 135, ${0.22 * tw})`;
        ctx.beginPath(); ctx.arc(fx, fy, 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255, 240, 185, ${0.85 * tw})`;
        ctx.beginPath(); ctx.arc(fx, fy, 2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Windowsill critters (koolmees, roodborstje, eekhoorn) hop right on top of the sill!
    if (ao && ao.layer === 'sill') ao.draw(ao.t);
  }

  function drawWreath(ctx, cx, cy, r) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(room.wreathTilt || 0);
    ctx.translate(-cx, -cy);
    ctx.strokeStyle = '#1e422b'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#2e6340'; ctx.lineWidth = 5;
    ctx.setLineDash([7, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // Tiny red holly berries
    ctx.fillStyle = '#c43a32';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.3, 0, Math.PI * 2); ctx.fill();
    }
    // Red velvet bow at bottom
    ctx.fillStyle = '#a82c28';
    ctx.beginPath(); ctx.ellipse(cx - 8, cy + r - 1, 8, 4.5, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 8, cy + r - 1, 8, 4.5, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + r - 1, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 2, cy + r + 2); ctx.lineTo(cx - 7, cy + r + 15); ctx.lineTo(cx - 2, cy + r + 12); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 2, cy + r + 2); ctx.lineTo(cx + 7, cy + r + 15); ctx.lineTo(cx + 2, cy + r + 12); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawFireplace(ctx, th, timeSec) {
    // Wider grand chimney breast (centered at x=131)
    ctx.fillStyle = th.brickB;
    ctx.fillRect(62, 0, 138, 488);
    ctx.fillStyle = th.brickA;
    for (let by = 18; by < 476; by += 34) {
      ctx.fillRect(72 + ((by / 34) % 2) * 14, by, 34, 14);
      ctx.fillRect(140 + ((by / 34) % 2) * 10, by + 16, 32, 14);
    }

    // Bigger festive pine wreath on chimney breast between clock & mantel
    drawWreath(ctx, 131, 352, 35);

    // Wider substantial brick firebox surround
    ctx.fillStyle = th.brickA;
    ctx.fillRect(30, 488, 202, 150);
    ctx.fillStyle = th.brickC;
    for (let r = 0; r < 6; r++) {
      const y0 = 496 + r * 23;
      const off = (r % 2) * 12;
      ctx.fillRect(36 + off, y0, 28, 16);
      ctx.fillRect(198 - off, y0, 26, 16);
    }

    // Wider chunkier stone hearth slab
    ctx.fillStyle = '#5c4b40';
    rrect(ctx, 12, 632, 236, 26, 5); ctx.fill();
    ctx.fillStyle = 'rgba(255, 224, 180, 0.1)';
    ctx.fillRect(18, 634, 224, 3);

    // Wicker firewood basket with stacked logs (gradually decreases through the evening!)
    ctx.save();
    ctx.fillStyle = '#59341d';
    ctx.beginPath(); ctx.ellipse(24, 622, 19, 6, 0, 0, Math.PI * 2); ctx.fill();
    const basketLogs = [[13, 616], [24, 613], [34, 616], [18, 607], [29, 608]];
    const logCount = clamp(Math.round(room.fireLogs !== undefined ? room.fireLogs : 5), 2, 5);
    for (let li = 0; li < logCount; li++) {
      const [lx0, ly0] = basketLogs[li];
      ctx.fillStyle = '#734427';
      ctx.beginPath(); ctx.arc(lx0, ly0, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#cfa87a';
      ctx.beginPath(); ctx.arc(lx0, ly0, 4.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#875732';
    ctx.beginPath();
    ctx.moveTo(2, 616); ctx.lineTo(46, 616); ctx.lineTo(42, 646); ctx.lineTo(6, 646);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#59341d'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(4, 624); ctx.lineTo(44, 624);
    ctx.moveTo(5, 634); ctx.lineTo(43, 634);
    ctx.stroke();
    ctx.restore();

    // Brass hearth tool stand on right side of fireplace
    ctx.save();
    ctx.fillStyle = '#261e1a';
    ctx.beginPath(); ctx.ellipse(240, 632, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(238.5, 560, 3, 72);
    ctx.strokeStyle = '#2b2421'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(235, 568); ctx.lineTo(235, 624);
    ctx.moveTo(245, 568); ctx.lineTo(245, 624);
    ctx.stroke();
    ctx.fillStyle = '#c99b52';
    ctx.beginPath(); ctx.arc(240, 559, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(235, 567, 2.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(245, 567, 2.1, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Cozy round cat cushion tucked near back wall beside hearth
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(274, 612, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7c342b';
    ctx.beginPath(); ctx.ellipse(274, 606, 24, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d9b589';
    ctx.beginPath(); ctx.ellipse(274, 604, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Larger warm firebox arch opening (r=63 vs old r=49!)
    ctx.fillStyle = '#1b0f0a';
    ctx.beginPath();
    ctx.moveTo(68, 632); ctx.lineTo(68, 554);
    ctx.arc(131, 554, 63, Math.PI, 0);
    ctx.lineTo(194, 632); ctx.closePath(); ctx.fill();

    const nowHr = new Date().getHours() + new Date().getMinutes() / 60;
    const afterglow = !!room.afterglowActive;
    const eveBoost = afterglow ? 0.72 : (nowHr >= 19 || nowHr < 5 ? 1.2 : 1.04);
    const boost = (1 + room.fireBoost * 0.16) * eveBoost;
    const flick = 0.92 + Math.sin(timeSec * (afterglow ? 4.5 : 8.5)) * 0.05 + Math.sin(timeSec * (afterglow ? 9 : 17)) * 0.03;
    const glowR = (afterglow ? 265 : 305) * flick * boost;
    const fg = ctx.createRadialGradient(131, 594, 14, 131, 594, glowR);
    fg.addColorStop(0, `rgba(${afterglow ? '235, 118, 48' : '255, 168, 70'}, ${Math.min(0.52, (afterglow ? 0.3 : 0.34) * boost)})`);
    fg.addColorStop(0.5, `rgba(${afterglow ? '195, 76, 30' : '235, 118, 40'}, ${Math.min(0.28, (afterglow ? 0.13 : 0.14) * boost)})`);
    fg.addColorStop(1, 'rgba(235, 118, 40, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(131, 594, glowR, 0, Math.PI * 2); ctx.fill();

    // Bigger stacked glowing firewood logs
    ctx.fillStyle = '#3c2114';
    ctx.save(); ctx.translate(131, 618);
    ctx.rotate(-0.18); rrect(ctx, -46, -7, 86, 15, 5); ctx.fill();
    ctx.rotate(0.36); rrect(ctx, -42, -9, 82, 14, 5); ctx.fill();
    ctx.restore();
    ctx.fillStyle = afterglow ? '#d94820' : '#e86825';
    for (let i = 0; i < 8; i++) {
      const emberR = (afterglow ? 4.8 : 3.8) + Math.sin(timeSec * (afterglow ? 3.2 : 6) + i) * 1.2;
      ctx.beginPath(); ctx.arc(90 + i * 11.5, 626, emberR, 0, Math.PI * 2); ctx.fill();
    }

    // Taller livelier hearth flames (soft low embers during night afterglow)
    const fh = ((afterglow ? 21 : 46) + room.fireBoost * 10) * flick;
    const flames = afterglow
      ? [
          { ox: -16, h: fh * 0.72, w: 18, c: '#c93c1a', ph: 0.4 },
          { ox: 14, h: fh * 0.68, w: 17, c: '#c93c1a', ph: 1.8 },
          { ox: 0, h: fh * 0.95, w: 22, c: '#e06b22', ph: 1.0 }
        ]
      : [
          { ox: -22, h: fh * 0.72, w: 22, c: '#df551e', ph: 0 },
          { ox: 20, h: fh * 0.68, w: 21, c: '#df551e', ph: 1.5 },
          { ox: 0, h: fh * 1.0, w: 28, c: '#f28b29', ph: 0.7 },
          { ox: 0, h: fh * 0.65, w: 16, c: '#ffd45e', ph: 2.2 }
        ];
    for (const fl of flames) {
      const sway = Math.sin(timeSec * (afterglow ? 3.8 : 7.2) + fl.ph) * (afterglow ? 3.5 : 7);
      ctx.fillStyle = fl.c;
      ctx.beginPath();
      ctx.moveTo(131 + fl.ox - fl.w / 2, 616);
      ctx.quadraticCurveTo(131 + fl.ox - fl.w * 0.7, 616 - fl.h * 0.45, 131 + fl.ox + sway, 616 - fl.h);
      ctx.quadraticCurveTo(131 + fl.ox + fl.w * 0.7, 616 - fl.h * 0.45, 131 + fl.ox + fl.w / 2, 616);
      ctx.closePath(); ctx.fill();
    }

    // Chunkier wider wooden mantelpiece
    ctx.fillStyle = th.mantel;
    rrect(ctx, 16, 474, 230, 22, 5); ctx.fill();
    ctx.fillStyle = 'rgba(255, 224, 180, 0.1)';
    ctx.fillRect(22, 476, 218, 3);

    // Pine garland swag & warm mini lights along wider mantel edge
    const themeKey = (App.cfg && App.cfg.theme) || 'hearth';
    ctx.strokeStyle = th.garland; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(26, 486); ctx.quadraticCurveTo(78, 504, 131, 487);
    ctx.quadraticCurveTo(184, 504, 236, 486);
    ctx.stroke();
    ctx.strokeStyle = th.garlandHi; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(28, 484); ctx.quadraticCurveTo(78, 501, 131, 485);
    ctx.quadraticCurveTo(184, 501, 234, 484);
    ctx.stroke();
    if (themeKey === 'pine') {
      // Soft sage-green eucalyptus sprigs tucked along the pine mantel garland
      ctx.fillStyle = '#739980';
      for (const [ex, ey, rot] of [[50, 491, -0.4], [84, 496, 0.3], [116, 492, -0.3], [148, 492, 0.3], [182, 496, -0.3], [214, 491, 0.4]]) {
        ctx.save(); ctx.translate(ex, ey); ctx.rotate(rot);
        ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    ctx.fillStyle = themeKey === 'midnight' ? '#cfd8e8' : '#c43a32';
    for (const [bx, by] of [[60, 492], [100, 493], [162, 493], [202, 492]]) {
      ctx.beginPath(); ctx.arc(bx, by, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    const mantelDim = afterglow ? 0.58 : 1.0;
    for (let i = 0; i < 7; i++) {
      const mx = 42 + i * 29;
      const my = 490 + (i % 2 === 1 ? 6 : 1);
      const gl = (0.6 + 0.4 * Math.sin(timeSec * 3.1 + i * 1.4)) * mantelDim;
      ctx.fillStyle = `rgba(255, 222, 135, ${0.32 * gl})`;
      ctx.beginPath(); ctx.arc(mx, my, 7.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = themeKey === 'midnight' ? '#f5e4b8' : '#ffe59c';
      ctx.globalAlpha = afterglow ? 0.72 : 1;
      ctx.beginPath(); ctx.arc(mx, my, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Two cozy stockings hanging wider apart (theme-matched colors!)
    for (const sx of [38, 212]) {
      ctx.fillStyle = themeKey === 'midnight'
        ? (sx === 38 ? '#586d94' : '#c9ae6d')
        : (sx === 38 ? '#a8342d' : '#2f5940');
      rrect(ctx, sx - 6, 496, 13, 28, 2); ctx.fill();
      rrect(ctx, sx - 6, 515, 20, 12, 5); ctx.fill();
      ctx.fillStyle = themeKey === 'midnight' ? '#e8eef7' : '#f2e8d4';
      ctx.fillRect(sx - 7, 495, 15, 5);
    }

    const cp = 1 + room.candlePulse * 0.35;
    const melt = clamp(room.candleMelt || 0, 0, 1);
    const candleDefs = [
      { cx: 82, base: 24, min: 10 },
      { cx: 131, base: 32, min: 13 },
      { cx: 180, base: 25, min: 11 }
    ];
    for (const cd of candleDefs) {
      const ch0 = cd.base - (cd.base - cd.min) * melt;
      ctx.fillStyle = '#f2e4c7';
      rrect(ctx, cd.cx - 6, 474 - ch0, 12, ch0, 2); ctx.fill();
      if (melt > 0.12) {
        ctx.fillStyle = '#fff5e0';
        ctx.fillRect(cd.cx - 5.5, 474 - ch0, 11, 2.4);
        const dH = Math.min(ch0 - 2, 3 + melt * 8);
        ctx.fillRect(cd.cx - 5.8, 474 - ch0 + 1, 2.2, dH);
        ctx.fillRect(cd.cx + 3.4, 474 - ch0 + 1, 2.1, dH * 0.72);
      }
      const fy = 474 - ch0 - 5 + Math.sin(timeSec * 12 + cd.cx) * 1.2;
      ctx.fillStyle = `rgba(255, 205, 95, ${Math.min(0.45, (0.28 + melt * 0.08) * cp)})`;
      ctx.beginPath(); ctx.arc(cd.cx, fy, 15 * cp, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffcf63';
      ctx.beginPath(); ctx.ellipse(cd.cx, fy, 3.6 * cp, 6.2 * cp, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawBookshelf(ctx, th, timeSec) {
    // Tall cozy bookshelf tucked between fireplace & left curtain
    const bx = 230, by = 264, bw = 68, bh = 258;
    ctx.save();
    ctx.fillStyle = th.tableSide;
    rrect(ctx, bx, by, bw, bh, 3); ctx.fill();
    ctx.fillStyle = '#29170f';
    ctx.fillRect(bx + 5, by + 6, bw - 10, bh - 14);

    // Shelves
    const shelves = [318, 372, 424, 474];
    for (const sy of shelves) {
      ctx.fillStyle = th.tableTop;
      ctx.fillRect(bx + 4, sy, bw - 8, 6);
    }

    // Top trailing pothos plant spilling down side
    ctx.fillStyle = '#9e4c36';
    rrect(ctx, bx + 20, by - 20, 26, 20, 3); ctx.fill();
    ctx.fillStyle = '#2f6142';
    ctx.beginPath(); ctx.ellipse(bx + 26, by - 24, 10, 6, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(bx + 40, by - 24, 10, 6, 0.35, 0, Math.PI * 2); ctx.fill();
    const sway = Math.sin(timeSec * 0.9) * 1.6;
    ctx.strokeStyle = '#2b573b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx + 24, by - 16); ctx.quadraticCurveTo(bx + 8 + sway, by + 16, bx + 10 + sway, by + 44); ctx.stroke();
    ctx.fillStyle = '#3c7a52';
    for (const [lx, ly] of [[15, 2], [9, 18], [13, 30], [10, 42]]) {
      ctx.beginPath(); ctx.ellipse(bx + lx + sway * 0.6, by + ly, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill();
    }

    // Shelf 1: colorful vintage books
    const books1 = [['#9c3c32', 8, 36], ['#33594b', 7, 42], ['#c99442', 6, 33], ['#415478', 9, 40], ['#753a54', 7, 38], ['#b56e35', 8, 34]];
    let rx = bx + 7;
    for (const [c, w, h] of books1) {
      ctx.fillStyle = c; ctx.fillRect(rx, 318 - h, w, h);
      ctx.fillStyle = 'rgba(255,235,190,0.35)'; ctx.fillRect(rx + 1.5, 318 - h + 6, w - 3, 2);
      rx += w + 1;
    }

    // Shelf 2: tiny framed photo + brass orb + leaning books
    ctx.fillStyle = '#c4984e'; ctx.fillRect(bx + 10, 342, 18, 24);
    ctx.fillStyle = '#2a3c54'; ctx.fillRect(bx + 12, 344, 14, 20);
    ctx.fillStyle = '#e8c470'; ctx.beginPath(); ctx.arc(bx + 44, 360, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7d5b28'; ctx.fillRect(bx + 40, 367, 8, 5);

    // Shelf 3: row of cozy hardcover books
    const books3 = [['#2f4c45', 9, 39], ['#a84636', 8, 43], ['#695443', 7, 34], ['#d4a44e', 6, 38], ['#3c4b6e', 10, 41], ['#8f3a36', 8, 35]];
    rx = bx + 7;
    for (const [c, w, h] of books3) {
      ctx.fillStyle = c; ctx.fillRect(rx, 424 - h, w, h);
      ctx.fillStyle = 'rgba(255,235,190,0.3)'; ctx.fillRect(rx + 1, 424 - h + 10, w - 2, 1.8);
      rx += w + 1;
    }

    // Shelf 4: woven storage basket + ceramic mug
    ctx.fillStyle = '#875732'; rrect(ctx, bx + 9, 444, 28, 30, 3); ctx.fill();
    ctx.fillStyle = '#59341d'; ctx.fillRect(bx + 17, 452, 12, 3);
    ctx.fillStyle = '#d4cbb8'; rrect(ctx, bx + 44, 454, 13, 20, 2); ctx.fill();
    ctx.restore();
  }

  function drawWallShelf(ctx, th, timeSec) {
    // Floating wooden shelf beneath the right winter painting (raised slightly for larger tree!)
    const sx = 1094, sy = 230, sw = 140, sh = 10;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(sx + 4, sy + sh, sw - 8, 5);
    ctx.fillStyle = th.tableTop;
    rrect(ctx, sx, sy, sw, sh, 2); ctx.fill();

    // Small ceramic vase with pine sprigs
    ctx.fillStyle = '#d9cdb8';
    ctx.beginPath(); ctx.ellipse(sx + 24, sy - 9, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(sx + 20, sy - 22, 8, 7);
    ctx.strokeStyle = '#2d5c42'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx + 24, sy - 20); ctx.lineTo(sx + 15, sy - 38);
    ctx.moveTo(sx + 24, sy - 20); ctx.lineTo(sx + 32, sy - 36);
    ctx.stroke();

    // Glowing mason jar with fairy lights
    const jx = sx + 68, jy = sy - 22;
    const jg = ctx.createRadialGradient(jx + 7, jy + 11, 2, jx + 7, jy + 11, 24);
    jg.addColorStop(0, 'rgba(255, 224, 138, 0.35)');
    jg.addColorStop(1, 'rgba(255, 195, 95, 0)');
    ctx.fillStyle = jg;
    ctx.beginPath(); ctx.arc(jx + 7, jy + 11, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255, 244, 210, 0.25)';
    rrect(ctx, jx, jy, 14, 22, 3); ctx.fill();
    ctx.fillStyle = '#6e5232'; ctx.fillRect(jx + 2, jy - 3, 10, 4);
    for (let i = 0; i < 4; i++) {
      const tw = 0.55 + 0.45 * Math.sin(timeSec * 3.2 + i * 1.9);
      ctx.fillStyle = `rgba(255, 232, 145, ${tw})`;
      ctx.beginPath(); ctx.arc(jx + 4 + (i % 2) * 6, jy + 6 + Math.floor(i / 2) * 8, 1.8, 0, Math.PI * 2); ctx.fill();
    }

    // Little framed postcard that flips from 2026 -> 2027 at midnight!
    const isNewYear = new Date().getFullYear() >= 2027;
    if (isNewYear) {
      const nyGlow = ctx.createRadialGradient(sx + 111, sy - 15, 2, sx + 111, sy - 15, 28);
      nyGlow.addColorStop(0, 'rgba(255, 224, 130, 0.35)');
      nyGlow.addColorStop(1, 'rgba(255, 224, 130, 0)');
      ctx.fillStyle = nyGlow;
      ctx.beginPath(); ctx.arc(sx + 111, sy - 15, 28, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#5c3620'; ctx.fillRect(sx + 98, sy - 30, 26, 30);
    ctx.fillStyle = isNewYear ? '#fff4d4' : '#f2e6cf'; ctx.fillRect(sx + 101, sy - 27, 20, 24);
    ctx.fillStyle = isNewYear ? '#a85a1c' : '#73382e'; ctx.font = 'bold 6.5px Georgia, serif';
    ctx.fillText(isNewYear ? '2027' : '2026', sx + 103, sy - 12);
    ctx.restore();
  }

  function drawRecordConsole(ctx, th, timeSec) {
    // Low vintage walnut turntable cabinet against back wall under left-center window
    const cx = 416, cy = 534, cw = 104, ch = 46;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.ellipse(cx + cw / 2, cy + ch + 12, cw * 0.52, 5, 0, 0, Math.PI * 2); ctx.fill();
    // Wooden tapered legs
    ctx.fillStyle = '#3b2113';
    ctx.fillRect(cx + 8, cy + ch, 5, 13);
    ctx.fillRect(cx + cw - 13, cy + ch, 5, 13);
    // Cabinet body
    ctx.fillStyle = th.tableSide;
    rrect(ctx, cx, cy, cw, ch, 3); ctx.fill();
    ctx.fillStyle = th.tableTop;
    rrect(ctx, cx - 2, cy - 2, cw + 4, 6, 2); ctx.fill();
    // Lower vinyl slot
    ctx.fillStyle = '#24150d';
    ctx.fillRect(cx + 8, cy + 12, cw - 16, 26);
    // Leaning vinyl sleeves
    const sleeves = [['#a83c32', 5], ['#365e50', 6], ['#d9a44e', 4], ['#455a7c', 5], ['#8c5b3e', 5]];
    let vx = cx + 14;
    for (const [col, w] of sleeves) {
      ctx.fillStyle = col;
      ctx.fillRect(vx, cy + 15, w, 23);
      vx += w + 2;
    }
    // Speaker grille & tiny warm power LED on right side
    ctx.fillStyle = '#473022';
    ctx.fillRect(cx + 62, cy + 15, 28, 20);
    ctx.fillStyle = `rgba(255, 190, 92, ${0.7 + 0.3 * Math.sin(timeSec * 2.5)})`;
    ctx.beginPath(); ctx.arc(cx + 84, cy + 19, 1.8, 0, Math.PI * 2); ctx.fill();

    // Turntable deck + slowly spinning vinyl record on top
    ctx.fillStyle = '#2b241f';
    rrect(ctx, cx + 10, cy - 10, 44, 8, 2); ctx.fill();
    ctx.fillStyle = '#141418';
    ctx.beginPath(); ctx.ellipse(cx + 28, cy - 10, 15, 3.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c94c38';
    ctx.beginPath(); ctx.ellipse(cx + 28, cy - 10, 4.5, 1.3, 0, 0, Math.PI * 2); ctx.fill();
    // Tonearm subtly oscillating
    ctx.strokeStyle = '#d4c9b8'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx + 46, cy - 14); ctx.lineTo(cx + 34 + Math.sin(timeSec * 0.4) * 0.5, cy - 10); ctx.stroke();
    ctx.restore();
  }

  function drawFloorLamp(ctx, th, timeSec) {
    // Vintage warm-shaded brass standing lamp between borreltafel & Christmas tree
    const lx = 1054, baseY = 610;
    const agDim = room.afterglowActive ? 0.56 : 1.0;
    const flick = (0.94 + Math.sin(timeSec * 2.2) * 0.06) * agDim;
    ctx.save();
    // Soft warm ambient halo on wall & table edge
    const lg = ctx.createRadialGradient(lx, 448, 8, lx, 448, 125 * (room.afterglowActive ? 0.85 : 1));
    lg.addColorStop(0, `rgba(255, 214, 128, ${(0.25 * flick).toFixed(3)})`);
    lg.addColorStop(0.55, `rgba(255, 186, 86, ${(0.08 * flick).toFixed(3)})`);
    lg.addColorStop(1, 'rgba(255, 175, 80, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, 448, 125, 0, Math.PI * 2); ctx.fill();
    // Brass pole & weighted base
    ctx.fillStyle = '#3d2817';
    ctx.beginPath(); ctx.ellipse(lx, baseY, 16, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b88d48';
    ctx.fillRect(lx - 2, 446, 4, baseY - 446);
    // Cream pleated lampshade
    ctx.fillStyle = room.afterglowActive ? '#bfa16c' : '#f2d9a0';
    ctx.beginPath();
    ctx.moveTo(lx - 22, 456); ctx.lineTo(lx - 13, 424); ctx.lineTo(lx + 13, 424); ctx.lineTo(lx + 22, 456);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = `rgba(255, 240, 195, ${(0.65 * agDim).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(lx, 456, 22, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawArmchairBack(ctx, th) {
    // Cozy plush velvet wingback reading chair at x=712, y=608
    const cx = 712, by = 608;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.26)';
    ctx.beginPath(); ctx.ellipse(cx, by + 3, 44, 8, 0, 0, Math.PI * 2); ctx.fill();
    // Wooden tapered legs
    ctx.fillStyle = '#3b2113';
    ctx.fillRect(cx - 28, by - 14, 6, 15);
    ctx.fillRect(cx + 22, by - 14, 6, 15);
    // Tall velvet backrest
    ctx.fillStyle = th.chairShade;
    rrect(ctx, cx - 34, by - 82, 68, 62, 16); ctx.fill();
    ctx.fillStyle = th.chairBody;
    rrect(ctx, cx - 28, by - 78, 56, 54, 13); ctx.fill();
    // Backrest button tuft
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath(); ctx.arc(cx, by - 56, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx - 12, by - 46, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 12, by - 46, 2.2, 0, Math.PI * 2); ctx.fill();
    // Seat cushion
    ctx.fillStyle = th.chairBody;
    rrect(ctx, cx - 32, by - 30, 64, 18, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,235,200,0.08)';
    rrect(ctx, cx - 28, by - 28, 56, 5, 3); ctx.fill();
    // Left armrest (behind seated guest facing left or right)
    ctx.fillStyle = th.chairShade;
    rrect(ctx, cx - 39, by - 46, 14, 34, 6); ctx.fill();
    ctx.restore();
  }

  function drawArmchairFront(ctx, th) {
    // Right armrest + draped cream knitted throw blanket drawn cleanly around seated guest
    const cx = 712, by = 608;
    ctx.save();
    ctx.fillStyle = th.chairBody;
    rrect(ctx, cx + 24, by - 46, 15, 34, 6); ctx.fill();
    ctx.fillStyle = th.chairShade;
    rrect(ctx, cx - 34, by - 16, 68, 8, 3); ctx.fill();
    // Folded cream knitted throw blanket draped warmly over the right armrest
    ctx.fillStyle = th.chairThrow;
    rrect(ctx, cx + 22, by - 49, 17, 26, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(130, 102, 72, 0.35)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx + 24, by - 34); ctx.lineTo(cx + 37, by - 34);
    ctx.moveTo(cx + 24, by - 28); ctx.lineTo(cx + 37, by - 28);
    ctx.stroke();
    ctx.restore();
  }

  function drawBorrelTable(ctx, th, timeSec) {
    const tx = 824, ty = 582, tw = 204, thh = 15;
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(tx + tw / 2, 646, tw * 0.52, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = th.tableSide;
    ctx.fillRect(tx + 14, ty + thh, 12, 48);
    ctx.fillRect(tx + tw - 26, ty + thh, 12, 48);
    ctx.fillStyle = th.tableTop;
    rrect(ctx, tx, ty, tw, thh, 4); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,175,0.12)';
    ctx.fillRect(tx + 4, ty + 2, tw - 8, 3);

    const mugs = [{ x: 846, c: '#c44b3c', cream: true }, { x: 874, c: '#3a6659', cream: false }];
    for (const m of mugs) {
      ctx.fillStyle = m.c;
      rrect(ctx, m.x - 8, ty - 16, 16, 16, 2); ctx.fill();
      ctx.strokeStyle = m.c; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(m.x + 8, ty - 8, 4.5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      if (m.cream) {
        ctx.fillStyle = '#fff9ee';
        ctx.beginPath(); ctx.ellipse(m.x, ty - 16, 7.5, 4, 0, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Little glowing table tealight
    const tf = 0.8 + Math.sin((timeSec || 0) * 10) * 0.2;
    ctx.fillStyle = `rgba(255, 212, 110, ${0.26 * tf})`;
    ctx.beginPath(); ctx.arc(894, ty - 8, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8d7bc'; ctx.fillRect(890, ty - 5, 8, 5);
    ctx.fillStyle = '#ffd566'; ctx.beginPath(); ctx.ellipse(894, ty - 8, 2, 3.6, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#d4c3a3';
    ctx.beginPath(); ctx.ellipse(936, ty - 2, 38, 6, 0, 0, Math.PI * 2); ctx.fill();
    const spots = [
      [914, -9], [928, -9], [942, -9], [956, -9],
      [920, -18], [935, -19], [949, -18],
      [928, -27], [942, -26], [935, -33]
    ];
    for (let i = 0; i < Math.min(room.oliebolCount, spots.length); i++) {
      const [ox, oy] = spots[i];
      ctx.fillStyle = i % 2 === 0 ? '#a15a20' : '#8e4d1b';
      ctx.beginPath(); ctx.arc(ox, ty + oy, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,253,246,0.78)';
      ctx.beginPath(); ctx.arc(ox, ty + oy - 3.5, 5.2, Math.PI, 0); ctx.fill();
    }

    // Powdered sugar crumbs appearing on the plate/table as oliebollen get nibbled
    const evP = room.eveningProgress || 0;
    if (room.oliebolCount <= 6) {
      ctx.fillStyle = 'rgba(255, 250, 238, 0.65)';
      for (const [cx0, cy0, cr] of [[910, 1, 1.3], [925, 3, 1.1], [948, 2, 1.4], [964, 0, 1.0], [936, 4, 1.2]]) {
        ctx.beginPath(); ctx.arc(cx0, ty + cy0, cr, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Two delicate champagne flutes catching golden shimmer (fill gently grows ready for midnight!)
    const fluteFill = 7 + evP * 5;
    for (const fx of [976, 986]) {
      ctx.strokeStyle = 'rgba(235, 240, 245, 0.65)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(fx - 3, ty); ctx.lineTo(fx + 3, ty); ctx.moveTo(fx, ty); ctx.lineTo(fx, ty - 11); ctx.stroke();
      ctx.fillStyle = `rgba(255, 232, 162, ${0.48 + evP * 0.25})`;
      ctx.fillRect(fx - 2.5, ty - 11 - fluteFill, 5, fluteFill);
      ctx.strokeStyle = 'rgba(255, 250, 235, 0.55)'; ctx.lineWidth = 1;
      ctx.strokeRect(fx - 2.6, ty - 24, 5.2, 13);
    }

    // Subtle glass bottle with wine level slowly lowering over the evening
    ctx.fillStyle = '#3b1518';
    ctx.beginPath(); ctx.ellipse(1006, ty - 14, 11, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(1001, ty - 34, 10, 12);
    const wineLvl = clamp(room.carafeLevel !== undefined ? room.carafeLevel : 1, 0.3, 1);
    ctx.fillStyle = '#731f27';
    ctx.save();
    ctx.beginPath(); ctx.ellipse(1006, ty - 14, 10.5, 13.5, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillRect(994, ty - 2 - wineLvl * 26, 24, wineLvl * 26);
    ctx.restore();
    ctx.fillStyle = '#e89b38';
    ctx.beginPath(); ctx.arc(1006, ty - 13, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,235,215,0.22)';
    ctx.beginPath(); ctx.ellipse(1002, ty - 18, 2.5, 6, -0.2, 0, Math.PI * 2); ctx.fill();

    // Small festive jar of sparklers (sterretjes) placed beside the mugs after 17:30!
    if (evP >= 0.42) {
      ctx.strokeStyle = '#c8c4bc'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(830, ty - 12); ctx.lineTo(826, ty - 32);
      ctx.moveTo(831, ty - 12); ctx.lineTo(832, ty - 35);
      ctx.moveTo(832, ty - 12); ctx.lineTo(837, ty - 30);
      ctx.stroke();
      ctx.fillStyle = 'rgba(235, 242, 248, 0.32)';
      rrect(ctx, 825, ty - 13, 12, 13, 2); ctx.fill();
    }
    // Delicate curling serpentine streamer & confetti specks later in the evening!
    if (evP >= 0.65) {
      ctx.strokeStyle = '#e8b95c'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(862, ty + 3);
      ctx.quadraticCurveTo(868, ty + 11, 876, ty + 6);
      ctx.quadraticCurveTo(884, ty + 2, 888, ty + 10);
      ctx.stroke();
      ctx.fillStyle = '#d96b6b'; ctx.fillRect(904, ty + 6, 3.5, 2.5);
      ctx.fillStyle = '#ffe082'; ctx.fillRect(962, ty + 8, 3, 2.5);
      ctx.fillStyle = '#8ac4b0'; ctx.fillRect(995, ty + 5, 3, 2.5);
    }
  }

  function drawChristmasTree(ctx, th, timeSec) {
    const cx = 1178, baseY = 652;
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath(); ctx.ellipse(cx, baseY + 4, 82, 13, 0, 0, Math.PI * 2); ctx.fill();
    // Festive fabric tree skirt
    ctx.fillStyle = '#7d2f28';
    ctx.beginPath(); ctx.ellipse(cx, baseY + 2, 68, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4f2c1a';
    ctx.fillRect(cx - 12, baseY - 42, 24, 30);
    ctx.fillStyle = '#7d3428';
    ctx.beginPath(); ctx.moveTo(cx - 32, baseY - 20); ctx.lineTo(cx + 32, baseY - 20); ctx.lineTo(cx + 24, baseY + 7); ctx.lineTo(cx - 24, baseY + 7); ctx.closePath(); ctx.fill();

    // Lush 6-tier grand Christmas tree reaching warmly up toward the wall shelf!
    const tiers = [
      { y: 626, w: 186, h: 86, c: th.treeBase },
      { y: 566, w: 162, h: 80, c: th.treeMid },
      { y: 506, w: 138, h: 76, c: th.treeBase },
      { y: 448, w: 112, h: 72, c: th.treeMid },
      { y: 392, w: 86, h: 66, c: th.treeBase },
      { y: 342, w: 60, h: 60, c: th.treeHi }
    ];
    for (const tr of tiers) {
      ctx.fillStyle = tr.c;
      ctx.beginPath(); ctx.moveTo(cx - tr.w / 2, tr.y); ctx.lineTo(cx, tr.y - tr.h); ctx.lineTo(cx + tr.w / 2, tr.y); ctx.closePath(); ctx.fill();
    }

    // Scalloped gold tinsel garland draped across tree
    ctx.strokeStyle = 'rgba(235, 198, 108, 0.54)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    const garls = [
      [-68, 594, 0, 612, 68, 594],
      [-56, 534, 0, 552, 56, 534],
      [-45, 474, 0, 492, 45, 474],
      [-34, 416, 0, 432, 34, 416],
      [-22, 362, 0, 376, 22, 362]
    ];
    for (const [x0, y0, xm, ym, x1, y1] of garls) {
      ctx.beginPath(); ctx.moveTo(cx + x0, y0); ctx.quadraticCurveTo(cx + xm, ym, cx + x1, y1); ctx.stroke();
    }

    // Matte festive baubles (red, champagne gold, cream)
    const baubles = [
      [-40, 612, '#b83c36'], [28, 600, '#e5c170'], [-12, 596, '#f0e3cc'],
      [-24, 554, '#f0e3cc'], [34, 540, '#b83c36'], [6, 544, '#e5c170'],
      [0, 496, '#e5c170'], [-32, 488, '#b83c36'], [26, 480, '#f0e3cc'],
      [18, 436, '#f0e3cc'], [-18, 432, '#e5c170'], [12, 376, '#b83c36'],
      [-10, 356, '#e5c170'], [4, 326, '#f0e3cc']
    ];
    for (const [ox, oy, bc] of baubles) {
      ctx.fillStyle = bc;
      ctx.beginPath(); ctx.arc(cx + ox, oy, 5.0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.arc(cx + ox - 1.5, oy - 1.5, 1.5, 0, Math.PI * 2); ctx.fill();
    }

    const flashBoost = room.treeFlash > 0 ? 1.45 : (room.afterglowActive ? 0.68 : 1.0);
    const bulbs = [
      [-62, 606], [-18, 608], [22, 608], [58, 606],
      [-48, 544], [0, 536], [48, 548],
      [-36, 486], [10, 476], [38, 488],
      [-28, 424], [22, 428], [-18, 372], [18, 376], [0, 326]
    ];
    for (let i = 0; i < bulbs.length; i++) {
      const [bx, by] = bulbs[i];
      const pulse = 0.65 + 0.35 * Math.sin(timeSec * (room.afterglowActive ? 1.5 : 2.6) + i * 1.3);
      const col = th.bulbColors[i % th.bulbColors.length];
      ctx.fillStyle = col;
      ctx.globalAlpha = Math.min(1, 0.25 * pulse * flashBoost);
      ctx.beginPath(); ctx.arc(cx + bx, by, 11 * flashBoost, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = room.afterglowActive ? 0.78 : 1;
      ctx.beginPath(); ctx.arc(cx + bx, by, 3.9, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(cx, 282);
    ctx.fillStyle = `rgba(255, 224, 128, ${(0.26 * flashBoost).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(0, 0, 26 * flashBoost, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd670';
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const ang = (p * Math.PI) / 5 - Math.PI / 2;
      const rad = p % 2 === 0 ? 15 : 6;
      if (p === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();

    // Wrapped gifts resting under the tree (1..4 driven by micro-scenes & evening progression!)
    const giftDefs = [
      { x: 1122, y: 656, w: 30, h: 22, b: '#a83630', r: '#ecd088' },
      { x: 1192, y: 657, w: 34, h: 24, b: '#2f5e4d', r: '#e8a85c' },
      { x: 1094, y: 658, w: 22, h: 17, b: '#45598a', r: '#f5e2a8' },
      { x: 1156, y: 659, w: 26, h: 18, b: '#b87435', r: '#f7e5be' }
    ];
    for (let i = 0; i < Math.min(room.giftCount, giftDefs.length); i++) {
      const g = giftDefs[i];
      drawGiftBox(ctx, g.x, g.y, g.w, g.h, g.b, g.r);
    }
  }

  function drawGarland(ctx, th, timeSec) {
    // Warm ceiling wooden beam behind garland
    const themeKey = (App.cfg && App.cfg.theme) || 'hearth';
    const agDim = room.afterglowActive ? 0.62 : 1.0;
    ctx.fillStyle = th.beam;
    ctx.fillRect(-160, -80, 1600, 90);
    ctx.fillStyle = 'rgba(255, 220, 170, 0.06)';
    ctx.fillRect(-160, 8, 1600, 3);

    for (let seg = 0; seg < 4; seg++) {
      const x0 = seg * 320, x1 = x0 + 320, xm = x0 + 160;
      ctx.strokeStyle = th.garland; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x0, 6); ctx.quadraticCurveTo(xm, 56, x1, 6); ctx.stroke();
      ctx.strokeStyle = th.garlandHi; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x0, 4); ctx.quadraticCurveTo(xm, 52, x1, 4); ctx.stroke();

      // Pine theme gets delicate sage eucalyptus sprigs along the garland
      if (themeKey === 'pine') {
        ctx.fillStyle = '#719c80';
        for (let e = 1; e <= 3; e++) {
          const u = e / 4;
          const ex = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * xm + u * u * x1;
          const ey = (1 - u) * (1 - u) * 6 + 2 * (1 - u) * u * 56 + u * u * 6;
          ctx.save(); ctx.translate(ex, ey); ctx.rotate(e % 2 === 0 ? -0.45 : 0.45);
          ctx.beginPath(); ctx.ellipse(0, -3, 7, 3.2, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(3, 2, 6, 2.8, 0.5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }

      // Delicate hanging bauble from the center dip of each garland swag (theme-matched!)
      const sway = Math.sin(timeSec * 0.8 + seg * 1.7) * 2.2;
      const hx = xm, hy = 31;
      ctx.strokeStyle = themeKey === 'midnight' ? 'rgba(218, 228, 245, 0.55)' : 'rgba(218, 185, 118, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + sway, hy + 20); ctx.stroke();
      ctx.fillStyle = themeKey === 'midnight'
        ? (seg % 2 === 0 ? '#d8e2f0' : '#e0c278')
        : (seg % 2 === 0 ? '#e5be6a' : '#b83c36');
      ctx.beginPath(); ctx.arc(hx + sway, hy + 24, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.arc(hx + sway - 1.5, hy + 22.5, 1.5, 0, Math.PI * 2); ctx.fill();

      for (let b = 1; b <= 5; b++) {
        const u = b / 6;
        const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * xm + u * u * x1;
        const by = (1 - u) * (1 - u) * 6 + 2 * (1 - u) * u * 56 + u * u * 6 + 6;
        const col = th.bulbColors[(seg * 5 + b) % th.bulbColors.length];
        const glow = (0.65 + 0.35 * Math.sin(timeSec * 2.1 + seg * 2 + b * 1.1)) * agDim;
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.22 * glow;
        ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = room.afterglowActive ? 0.72 : 0.95;
        ctx.beginPath(); ctx.arc(bx, by, 3.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawCoverImg(ctx, img, x, y, w, h, alpha) {
    if (!img || !img.complete || !img.naturalWidth) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale, sh = h / scale;
    const sx = (iw - sw) / 2, sy = (ih - sh) / 2;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
  }

  const ART_PAINTINGS_COUNT = 6;
  App.ART_PAINTINGS_COUNT = ART_PAINTINGS_COUNT;

  function drawArtPainting(ctx, idx, px, py, pw, ph) {
    const i = ((idx % ART_PAINTINGS_COUNT) + ART_PAINTINGS_COUNT) % ART_PAINTINGS_COUNT;
    if (i === 0) {
      // 1. Moonlit snowy pine forest
      const pg = ctx.createLinearGradient(0, py, 0, py + ph);
      pg.addColorStop(0, '#1e2f4a'); pg.addColorStop(1, '#4f6482');
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = '#f5ebd0';
      ctx.beginPath(); ctx.arc(px + 86, py + 22, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#dce6f2';
      ctx.fillRect(px, py + ph - 18, pw, 18);
      ctx.fillStyle = '#1d2d3d';
      for (const tx of [px + 22, px + 44, px + 68]) {
        ctx.beginPath(); ctx.moveTo(tx - 11, py + ph - 14); ctx.lineTo(tx, py + ph - 48); ctx.lineTo(tx + 11, py + ph - 14); ctx.closePath(); ctx.fill();
      }
    } else if (i === 1) {
      // 2. Dutch canal houses along a frozen winter canal
      const pg = ctx.createLinearGradient(0, py, 0, py + ph);
      pg.addColorStop(0, '#202b47'); pg.addColorStop(1, '#584b68');
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      // Frozen canal reflection
      ctx.fillStyle = '#33425c'; ctx.fillRect(px, py + ph - 20, pw, 20);
      const houses = [
        { x: px + 14, w: 26, h: 42, col: '#5c2d2e' },
        { x: px + 43, w: 28, h: 48, col: '#2d4745' },
        { x: px + 74, w: 26, h: 39, col: '#694e34' }
      ];
      houses.forEach(h => {
        const hy = py + ph - 20 - h.h;
        ctx.fillStyle = h.col; ctx.fillRect(h.x, hy, h.w, h.h);
        // Classic Dutch stepped gable roof with snow cap
        ctx.fillRect(h.x + 4, hy - 6, h.w - 8, 6);
        ctx.fillRect(h.x + 8, hy - 11, h.w - 16, 5);
        ctx.fillStyle = '#e8f0f8'; ctx.fillRect(h.x + 8, hy - 12, h.w - 16, 2);
        // Warm glowing windows + ice reflection
        ctx.fillStyle = '#ffd57a';
        ctx.fillRect(h.x + 5, hy + 8, 6, 8);
        ctx.fillRect(h.x + h.w - 11, hy + 8, 6, 8);
        ctx.fillRect(h.x + 5, hy + 22, 6, 8);
        ctx.fillStyle = 'rgba(255, 210, 120, 0.28)';
        ctx.fillRect(h.x + 7, py + ph - 16, 12, 11);
      });
    } else if (i === 2) {
      // 3. Soft northern lights (aurora) over snowy mountain peaks
      const pg = ctx.createLinearGradient(0, py, 0, py + ph);
      pg.addColorStop(0, '#0f1d33'); pg.addColorStop(1, '#243c54');
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      ctx.save();
      ctx.strokeStyle = 'rgba(92, 212, 172, 0.52)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px + 8, py + 28); ctx.quadraticCurveTo(px + 54, py + 10, px + 106, py + 26); ctx.stroke();
      ctx.strokeStyle = 'rgba(176, 232, 148, 0.34)'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(px + 18, py + 34); ctx.quadraticCurveTo(px + 62, py + 18, px + 102, py + 34); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#fff8e0';
      for (const [sx, sy] of [[18, 12], [44, 9], [76, 14], [98, 11]]) {
        ctx.beginPath(); ctx.arc(px + sx, py + sy, 1.1, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#364d68';
      ctx.beginPath(); ctx.moveTo(px, py + ph); ctx.lineTo(px + 34, py + 36); ctx.lineTo(px + 68, py + ph); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#283d57';
      ctx.beginPath(); ctx.moveTo(px + 36, py + ph); ctx.lineTo(px + 78, py + 30); ctx.lineTo(px + pw, py + ph); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e6eff8';
      ctx.beginPath(); ctx.moveTo(px + 25, py + 47); ctx.lineTo(px + 34, py + 36); ctx.lineTo(px + 43, py + 47); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(px + 66, py + 45); ctx.lineTo(px + 78, py + 30); ctx.lineTo(px + 90, py + 45); ctx.closePath(); ctx.fill();
    } else if (i === 3) {
      // 4. Striped coastal lighthouse casting a golden dusk beam
      const pg = ctx.createLinearGradient(0, py, 0, py + ph);
      pg.addColorStop(0, '#2c345a'); pg.addColorStop(0.7, '#c4836e'); pg.addColorStop(1, '#263a52');
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = '#1e2f44'; ctx.fillRect(px, py + ph - 18, pw, 18);
      // Warm rotating lighthouse beam
      ctx.fillStyle = 'rgba(255, 228, 150, 0.34)';
      ctx.beginPath(); ctx.moveTo(px + 36, py + 24); ctx.lineTo(px + pw, py + 10); ctx.lineTo(px + pw, py + 40); ctx.closePath(); ctx.fill();
      // Lighthouse tower
      ctx.fillStyle = '#f2e8d4';
      ctx.beginPath(); ctx.moveTo(px + 26, py + ph - 16); ctx.lineTo(px + 30, py + 26); ctx.lineTo(px + 42, py + 26); ctx.lineTo(px + 46, py + ph - 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b53a32';
      ctx.fillRect(px + 28, py + 42, 16, 8);
      ctx.fillRect(px + 29, py + 26, 14, 5);
      ctx.fillStyle = '#ffe594'; ctx.fillRect(px + 31, py + 20, 10, 6);
      ctx.fillStyle = '#242936';
      ctx.beginPath(); ctx.moveTo(px + 29, py + 20); ctx.lineTo(px + 36, py + 12); ctx.lineTo(px + 43, py + 20); ctx.closePath(); ctx.fill();
    } else if (i === 4) {
      // 5. Cozy still life: steaming mug & warm glowing candle
      const pg = ctx.createLinearGradient(0, py, 0, py + ph);
      pg.addColorStop(0, '#36211c'); pg.addColorStop(1, '#593326');
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = '#2b1812'; ctx.fillRect(px, py + ph - 22, pw, 22);
      // Warm candle halo
      const cg = ctx.createRadialGradient(px + 78, py + 30, 2, px + 78, py + 30, 30);
      cg.addColorStop(0, 'rgba(255, 220, 128, 0.52)'); cg.addColorStop(1, 'rgba(255, 180, 72, 0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(px + 78, py + 30, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2e4c8'; rrect(ctx, px + 73, py + 38, 10, 26, 2); ctx.fill();
      ctx.fillStyle = '#ffd566'; ctx.beginPath(); ctx.ellipse(px + 78, py + 32, 3, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      // Hot chocolate mug & tiny steam curls
      ctx.fillStyle = '#a83c36'; rrect(ctx, px + 26, py + 38, 28, 26, 4); ctx.fill();
      ctx.strokeStyle = '#a83c36'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(px + 54, py + 51, 7, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      ctx.fillStyle = '#fff5e0'; ctx.beginPath(); ctx.ellipse(px + 40, py + 39, 12, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 245, 232, 0.45)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(px + 34, py + 32); ctx.quadraticCurveTo(px + 30, py + 24, px + 36, py + 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px + 44, py + 32); ctx.quadraticCurveTo(px + 48, py + 23, px + 42, py + 15); ctx.stroke();
    } else {
      // 6. Soft New Year fireworks over snowy village skyline
      const pg = ctx.createLinearGradient(0, py, 0, py + ph);
      pg.addColorStop(0, '#141a33'); pg.addColorStop(1, '#343b5e');
      ctx.fillStyle = pg; ctx.fillRect(px, py, pw, ph);
      for (const [fx, fy, r, col] of [[34, 24, 15, '#ffe082'], [78, 22, 18, '#f5a9b8'], [56, 38, 12, '#9ce0f5']]) {
        const bg = ctx.createRadialGradient(px + fx, py + fy, 1, px + fx, py + fy, r);
        bg.addColorStop(0, col); bg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(px + fx, py + fy, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        ctx.fillStyle = col;
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(px + fx + Math.cos(a) * r * 0.72, py + fy + Math.sin(a) * r * 0.72, 1.3, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.fillStyle = '#dce6f2'; ctx.fillRect(px, py + ph - 14, pw, 14);
      ctx.fillStyle = '#1b2236';
      ctx.fillRect(px + 12, py + ph - 30, 18, 16);
      ctx.fillRect(px + 42, py + ph - 36, 22, 22);
      ctx.fillRect(px + 78, py + ph - 28, 20, 14);
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(px + 17, py + ph - 24, 4, 5);
      ctx.fillRect(px + 49, py + ph - 28, 4, 5);
      ctx.fillRect(px + 86, py + ph - 22, 4, 5);
    }
  }

  function drawFrameSlot(ctx, slot, px, py, pw, ph, alpha) {
    if (!slot || alpha <= 0) return;
    if (slot.kind === 'photo' && room.photos && room.photos.length) {
      const img = room.photos[slot.idx % room.photos.length];
      drawCoverImg(ctx, img, px, py, pw, ph, alpha);
      // Warm museum glaze so photo blends naturally into the evening room lighting
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(255, 224, 175, 0.08)';
      ctx.fillRect(px, py, pw, ph);
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = alpha;
      drawArtPainting(ctx, slot.idx || 0, px, py, pw, ph);
      ctx.restore();
    }
  }

  function drawMiniPainting(ctx) {
    const px = 1108, py = 114, pw = 114, ph = 84;
    ctx.fillStyle = '#472a18';
    rrect(ctx, px - 6, py - 6, pw + 12, ph + 12, 4); ctx.fill();
    ctx.strokeStyle = '#c4984e'; ctx.lineWidth = 1.6;
    ctx.strokeRect(px - 3, py - 3, pw + 6, ph + 6);
    ctx.save();
    ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
    ctx.fillStyle = '#1b1614'; ctx.fillRect(px, py, pw, ph);
    const cur = room.frameCur || { kind: 'art', idx: 0 };
    const next = room.frameNext;
    const fade = clamp(room.frameFade || 0, 0, 1);
    if (next && fade > 0) {
      drawFrameSlot(ctx, cur, px, py, pw, ph, 1 - fade);
      drawFrameSlot(ctx, next, px, py, pw, ph, fade);
    } else {
      drawFrameSlot(ctx, cur, px, py, pw, ph, 1);
    }
    ctx.restore();
  }

  App.renderRoom = function(state, timeSec) {
    const ctx = App.ctx;
    const th = App.THEMES[App.cfg.theme] || App.THEMES.hearth;
    const { cw, ch, viewOx, viewOy, viewScale, VW, VH } = state;

    ctx.fillStyle = th.wallTop;
    ctx.fillRect(0, 0, cw, ch);

    ctx.save();
    ctx.translate(viewOx, viewOy);
    ctx.scale(viewScale, viewScale);

    const wg = ctx.createLinearGradient(0, 0, 0, 525);
    wg.addColorStop(0, th.wallTop);
    wg.addColorStop(0.55, th.wallMid);
    wg.addColorStop(1, th.wallBot);
    ctx.fillStyle = wg;
    ctx.fillRect(-160, -80, VW + 320, 610);

    // Ultra-subtle vertical wallpaper stripes for cozy surface depth
    ctx.fillStyle = 'rgba(255, 232, 198, 0.022)';
    for (let sx = -160; sx < VW + 160; sx += 36) {
      ctx.fillRect(sx, -80, 14, 526);
    }

    ctx.fillStyle = th.wainscot;
    ctx.fillRect(-160, 446, VW + 320, 82);
    ctx.fillStyle = th.wainscotTrim;
    ctx.fillRect(-160, 442, VW + 320, 8);
    ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 2;
    for (let px = -120; px < VW + 120; px += 92) {
      ctx.strokeRect(px, 460, 74, 54);
    }

    const flg = ctx.createLinearGradient(0, 525, 0, VH);
    flg.addColorStop(0, th.floorTop);
    flg.addColorStop(1, th.floorBot);
    ctx.fillStyle = flg;
    ctx.fillRect(-160, 525, VW + 320, 260);
    ctx.strokeStyle = th.plankLine; ctx.lineWidth = 2;
    for (const fy of [550, 580, 616, 658, 704]) {
      ctx.beginPath(); ctx.moveTo(-160, fy); ctx.lineTo(VW + 160, fy); ctx.stroke();
    }

    ctx.fillStyle = th.beam;
    ctx.fillRect(-160, 520, VW + 320, 9);

    // Soft slanted moonlight/twilight window glow across the wooden floor
    const wgFloor = ctx.createLinearGradient(420, 520, 780, 690);
    wgFloor.addColorStop(0, 'rgba(185, 212, 245, 0.065)');
    wgFloor.addColorStop(1, 'rgba(185, 212, 245, 0)');
    ctx.fillStyle = wgFloor;
    ctx.beginPath();
    ctx.moveTo(395, 525); ctx.lineTo(860, 525); ctx.lineTo(955, 700); ctx.lineTo(310, 700);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = th.rugOuter;
    ctx.beginPath(); ctx.ellipse(590, 646, 225, 36, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = th.rugAccent; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(590, 646, 198, 29, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = th.rugInner;
    ctx.beginPath(); ctx.ellipse(590, 646, 174, 24, 0, 0, Math.PI * 2); ctx.fill();

    drawBookshelf(ctx, th, timeSec);
    drawWindowAndOutdoors(ctx, th, timeSec, state);
    drawFireplace(ctx, th, timeSec);
    drawWallClock(ctx, timeSec);
    drawMiniPainting(ctx);
    drawWallShelf(ctx, th, timeSec);
    drawRecordConsole(ctx, th, timeSec);
    drawFloorLamp(ctx, th, timeSec);
    drawGarland(ctx, th, timeSec);
    drawArmchairBack(ctx, th);
    if (state.activeResident && state.activeResident.layer !== 'front') state.activeResident.draw(state.activeResident.t);
    drawArmchairFront(ctx, th);
    drawBorrelTable(ctx, th, timeSec);
    drawChristmasTree(ctx, th, timeSec);

    // Dynamic flickering warm hearth light bounces across nearby furniture & rug
    const agFire = room.afterglowActive ? 0.65 : 1.0;
    const fFlick = (0.86 + Math.sin(timeSec * (room.afterglowActive ? 4.2 : 8.1)) * 0.09 + Math.sin(timeSec * 15.3) * 0.05) * agFire;
    const fAmp = (1 + (room.fireBoost || 0) * 0.18) * fFlick;
    ctx.save();
    // Bookshelf left/lower edge glow
    const bsG = ctx.createLinearGradient(230, 440, 260, 440);
    bsG.addColorStop(0, `rgba(255, 168, 72, ${(0.22 * fAmp).toFixed(3)})`);
    bsG.addColorStop(1, 'rgba(255, 140, 48, 0)');
    ctx.fillStyle = bsG;
    ctx.fillRect(230, 320, 30, 200);
    // Floor & left edge of woven rug catching warm hearth wash
    const rugG = ctx.createRadialGradient(210, 648, 18, 360, 650, 290);
    rugG.addColorStop(0, `rgba(255, 152, 58, ${(0.24 * fAmp).toFixed(3)})`);
    rugG.addColorStop(0.55, `rgba(242, 128, 42, ${(0.1 * fAmp).toFixed(3)})`);
    rugG.addColorStop(1, 'rgba(242, 128, 42, 0)');
    ctx.fillStyle = rugG;
    ctx.beginPath(); ctx.ellipse(360, 650, 290, 68, 0, 0, Math.PI * 2); ctx.fill();
    // Left flank rim of plush velvet armchair
    const chG = ctx.createLinearGradient(673, 550, 696, 550);
    chG.addColorStop(0, `rgba(255, 178, 86, ${(0.16 * fAmp).toFixed(3)})`);
    chG.addColorStop(1, 'rgba(255, 148, 52, 0)');
    ctx.fillStyle = chG;
    rrect(ctx, 673, 528, 22, 68, 8); ctx.fill();
    // Left edge of borrel table leg
    ctx.fillStyle = `rgba(255, 176, 84, ${(0.16 * fAmp).toFixed(3)})`;
    ctx.fillRect(838, 597, 3.5, 48);
    ctx.restore();

    // Late-evening warm golden hearth reflection & gentle festive traces
    const evP = room.eveningProgress || 0;
    if (evP > 0.25) {
      const hg = ctx.createRadialGradient(210, 650, 20, 260, 650, 290);
      hg.addColorStop(0, `rgba(255, 165, 68, ${((evP - 0.25) * 0.14 * agFire).toFixed(3)})`);
      hg.addColorStop(1, 'rgba(255, 130, 42, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.ellipse(260, 650, 290, 82, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (evP > 0.72) {
      // Cute golden party hat resting on the wooden floor beside the armchair later in the night!
      ctx.save();
      ctx.translate(766, 624); ctx.rotate(0.42);
      ctx.fillStyle = '#e5b44c';
      ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(0, -18); ctx.lineTo(7, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(0, -19, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // A few tiny stray confetti specks on the rug near the table
      ctx.fillStyle = 'rgba(232, 185, 92, 0.72)'; ctx.fillRect(720, 662, 3, 2);
      ctx.fillStyle = 'rgba(218, 108, 108, 0.7)'; ctx.fillRect(675, 670, 3.5, 2);
      ctx.fillStyle = 'rgba(138, 196, 176, 0.72)'; ctx.fillRect(745, 655, 3, 2);
    }

    // Subtle kids' hide-and-seek item tucked gently around the room
    if (App.drawHideSeekItem && room.hideSeek) App.drawHideSeekItem(ctx, room.hideSeek, timeSec);

    // Gentle indoor warm drifting dust motes
    for (const m of state.motes) {
      const tw = 0.5 + 0.5 * Math.sin(m.ph * 1.4);
      ctx.fillStyle = `rgba(255, 232, 180, ${m.a * tw})`;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    }

    for (const e of state.embers) {
      ctx.fillStyle = `rgba(255, 200, 96, ${Math.max(0, e.life / e.maxLife)})`;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }
    for (const s of state.steam) {
      ctx.fillStyle = `rgba(255, 245, 232, ${(s.life / s.maxLife) * 0.25})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }

    if (state.activeResident && state.activeResident.layer === 'front') state.activeResident.draw(state.activeResident.t);
    if (state.activeIndoor) state.activeIndoor.draw(state.activeIndoor.t);
    if (state.activeUpperIndoor) state.activeUpperIndoor.draw(state.activeUpperIndoor.t);

    for (const p of state.fxParticles) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      ctx.globalAlpha = a;
      if (p.kind === 'text') {
        ctx.font = `bold ${p.size}px Georgia, serif`;
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      } else if (p.kind === 'rect') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.life * 6 + p.size);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
        ctx.restore();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    if (room.photoFlash > 0) {
      ctx.fillStyle = `rgba(255, 246, 225, ${room.photoFlash})`;
      ctx.fillRect(-160, -80, VW + 320, VH + 160);
    }

    ctx.restore();
  };
})();
