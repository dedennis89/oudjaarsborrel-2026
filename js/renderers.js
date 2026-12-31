(() => {
  'use strict';
  const App = (window.BorrelApp = window.BorrelApp || {});
  const { room, clamp } = App;

  // 16 diverse, distinct cozy winter characters (varied height, build, garment, hair, hat & details!)
  const OUTFITS = [
    { coat: '#a63e36', scarf: '#e8b962', scarfStripe: '#fff0c4', hat: '#2c4c52', skin: '#f0c5a4', pants: '#2f2926', hair: '#4a3122', shoes: '#2a1c15', garment: 'coat', hairStyle: 'short', hatStyle: 'beanie', hMul: 1.02, wMul: 1.0 },
    { coat: '#335c50', scarf: '#d6684f', hat: '#7d302b', skin: '#e8b792', pants: '#292c34', hair: '#2e1d16', shoes: '#201816', garment: 'puffer', hairStyle: 'short', hatStyle: 'cap', beard: true, hMul: 1.06, wMul: 1.08 },
    { coat: '#45547a', scarf: '#f0d28c', hat: '#b85037', skin: '#f4cfb3', pants: '#322b29', hair: '#c48a46', shoes: '#473022', garment: 'sweater', hairStyle: 'bob', hatStyle: 'earmuffs', hMul: 0.95, wMul: 0.94 },
    { coat: '#b57435', scarf: '#2b4a42', scarfStripe: '#e8d09e', hat: '#3d3352', skin: '#dca57e', pants: '#2c2520', hair: '#221712', shoes: '#241a15', garment: 'vest', sleeve: '#f0e2c6', hairStyle: 'curly', hatStyle: 'none', hMul: 1.01, wMul: 1.02 },
    { coat: '#6e3a52', scarf: '#ecc878', hat: '#a8342d', skin: '#f2cba9', pants: '#272930', hair: '#593325', shoes: '#361f23', garment: 'cardigan', inner: '#f2e6cf', hairStyle: 'bun', hatStyle: 'none', glasses: true, hMul: 0.94, wMul: 0.96 },
    { coat: '#3f5a69', scarf: '#e69054', hat: '#5c2c2c', skin: '#c88d65', pants: '#262321', hair: '#1d1512', shoes: '#1f1814', garment: 'sweater', hairStyle: 'short', hatStyle: 'beanie', mustache: true, hMul: 1.05, wMul: 1.05 },
    { coat: '#8a4b2a', scarf: '#c9d9c2', hat: '#3b4a5e', skin: '#f0c8a8', pants: '#2b2421', hair: '#9e4728', shoes: '#382218', garment: 'coat', hairStyle: 'long', hatStyle: 'beret', hMul: 0.97, wMul: 0.95 },
    { coat: '#526342', scarf: '#e39a7d', hat: '#59384a', skin: '#dfac84', pants: '#262926', hair: '#2b2019', shoes: '#2e241b', garment: 'apron', inner: '#efe3cd', hairStyle: 'ponytail', hatStyle: 'bow', hMul: 0.93, wMul: 0.95 },
    { coat: '#735847', scarf: '#d45a46', hat: '#2f4b52', skin: '#f3d0b5', pants: '#302b28', hair: '#c9c4bc', shoes: '#2e2119', garment: 'cardigan', inner: '#d9c5a2', hairStyle: 'silver', hatStyle: 'none', beard: true, glasses: true, hMul: 0.99, wMul: 1.12 },
    { coat: '#3e3d52', scarf: '#f0b865', scarfStripe: '#f7e5be', hat: '#8f3a36', skin: '#b97f59', pants: '#232329', hair: '#1a1412', shoes: '#1b181b', garment: 'puffer', hairStyle: 'curly', hatStyle: 'earmuffs', hMul: 1.04, wMul: 1.02 },
    { coat: '#9c5240', scarf: '#f2e0b4', hat: '#2c4c52', skin: '#f0c8aa', pants: '#2b2522', hair: '#d4a652', shoes: '#40281c', garment: 'sweater', hairStyle: 'long', hatStyle: 'none', hMul: 0.96, wMul: 0.92 },
    { coat: '#2f5a63', scarf: '#e89062', hat: '#6b332f', skin: '#8f5d40', pants: '#23272c', hair: '#1a1310', shoes: '#1b1412', garment: 'vest', sleeve: '#c9d9c2', hairStyle: 'short', hatStyle: 'cap', mustache: true, hMul: 1.07, wMul: 1.04 },
    { coat: '#8a3c4e', scarf: '#d9e3d5', hat: '#b87435', skin: '#f4d3b8', pants: '#2e292c', hair: '#d4cfc7', shoes: '#382722', garment: 'coat', hairStyle: 'bun', hatStyle: 'beret', glasses: true, hMul: 0.92, wMul: 1.06 },
    { coat: '#4c694a', scarf: '#f2d085', hat: '#4a3c58', skin: '#e6b896', pants: '#292924', hair: '#694025', shoes: '#2c2017', garment: 'puffer', hairStyle: 'ponytail', hatStyle: 'beanie', hMul: 0.98, wMul: 0.96 },
    { coat: '#b36b32', scarf: '#3c5473', hat: '#2e4a42', skin: '#dca882', pants: '#2b2520', hair: '#2b1d15', shoes: '#261a14', garment: 'sweater', hairStyle: 'bob', hatStyle: 'bow', hMul: 0.94, wMul: 0.95 },
    { coat: '#4d4666', scarf: '#e87858', hat: '#8a5234', skin: '#f2cca8', pants: '#26242b', hair: '#3d281c', shoes: '#201b21', garment: 'cardigan', inner: '#f0e2c8', hairStyle: 'short', hatStyle: 'cap', beard: true, hMul: 1.03, wMul: 1.06 }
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

  function drawPerson(x, y, o) {
    const ctx = App.ctx;
    const c = o.outfit || OUTFITS[0];
    const sc = o.scale || 1;
    const hMul = o.silhouette ? 1 : (c.hMul || 1);
    const wMul = o.silhouette ? 1 : (c.wMul || 1);
    const dir = o.dir || 1;
    const walk = o.walk || 0;
    const bob = o.bob !== undefined ? o.bob : Math.abs(Math.sin(walk)) * 3.2;
    const sit = !!o.sitting;
    const legSwing = sit ? 0 : Math.sin(walk) * 9;
    const lean = o.lean || 0;
    const sil = !!o.silhouette;
    const sleeveCol = sil ? o.silColor : (c.sleeve || c.coat);
    const shoeCol = sil ? o.silColor : (c.shoes || '#241813');

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * sc * wMul, sc * hMul);
    ctx.rotate(lean);

    if (!sil) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 1, sit ? 19 : 17, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Legs
    ctx.strokeStyle = sil ? o.silColor : c.pants;
    ctx.lineWidth = 7; ctx.lineCap = 'round';
    if (sit) {
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(14, -20); ctx.lineTo(14, -4);
      ctx.stroke();
      ctx.fillStyle = shoeCol;
      rrect(ctx, 10, -7, 13, 7, 3); ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(-2, -26 - bob); ctx.lineTo(-2 - legSwing, -5 - bob * 0.3);
      ctx.stroke();
      ctx.fillStyle = shoeCol;
      rrect(ctx, -6 - legSwing, -7, 13, 7, 3); ctx.fill();

      ctx.strokeStyle = sil ? o.silColor : c.pants;
      ctx.beginPath();
      ctx.moveTo(2, -26 - bob); ctx.lineTo(2 + legSwing, -5 - bob * 0.3);
      ctx.stroke();
      ctx.fillStyle = shoeCol;
      rrect(ctx, -2 + legSwing, -7, 14, 7, 3); ctx.fill();
    }

    // Long hair / ponytail falling BEHIND shoulders
    if (!sil && (c.hairStyle === 'long' || c.hairStyle === 'ponytail')) {
      ctx.fillStyle = c.hair;
      if (c.hairStyle === 'long') {
        ctx.beginPath(); ctx.ellipse(-7, -60 - bob, 7.2, 16, 0.22, 0, Math.PI * 2); ctx.fill();
      } else {
        const pSwing = Math.sin(walk + (o.t || 0) * 3) * 2.5;
        ctx.beginPath(); ctx.ellipse(-14, -69 - bob + pSwing * 0.3, 6.5, 9, 0.55, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.scarf;
        ctx.beginPath(); ctx.arc(-9.5, -73 - bob, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Back arm
    const bArm = o.backArm !== undefined ? o.backArm : (sit ? -0.45 : -legSwing * 0.045);
    ctx.save();
    ctx.translate(-3, -55 - bob);
    ctx.rotate(bArm);
    ctx.strokeStyle = sleeveCol;
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2, 20); ctx.stroke();
    if (!sil) {
      ctx.fillStyle = c.scarf;
      ctx.beginPath(); ctx.arc(2, 22, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Torso / garment silhouettes
    ctx.fillStyle = sil ? o.silColor : c.coat;
    const gType = sil ? 'coat' : (c.garment || 'coat');
    if (gType === 'puffer') {
      rrect(ctx, -15, -58 - bob, 30, 35, 10); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-14, -47 - bob); ctx.lineTo(14, -47 - bob);
      ctx.moveTo(-14, -36 - bob); ctx.lineTo(14, -36 - bob);
      ctx.stroke();
    } else if (gType === 'sweater') {
      rrect(ctx, -13, -58 - bob, 26, 33, 7); ctx.fill();
      // Cozy Nordic zig-zag stripe pattern
      ctx.strokeStyle = 'rgba(255,240,210,0.52)'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let sx = -10; sx <= 10; sx += 5) {
        if (sx === -10) ctx.moveTo(sx, -46 - bob);
        else ctx.lineTo(sx, ((sx / 5) % 2 === 0 ? -46 : -41) - bob);
      }
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,240,210,0.28)';
      ctx.fillRect(-12, -29 - bob, 24, 3);
    } else if (gType === 'vest') {
      ctx.fillStyle = c.sleeve || '#f0e2c6';
      ctx.fillRect(-12, -57 - bob, 24, 32);
      ctx.fillStyle = c.coat;
      rrect(ctx, -13.5, -58 - bob, 27, 29, 5); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(3, -56 - bob); ctx.lineTo(3, -30 - bob); ctx.stroke();
    } else if (gType === 'cardigan') {
      ctx.beginPath();
      ctx.moveTo(-12, -58 - bob); ctx.lineTo(12, -58 - bob);
      ctx.lineTo(15, -24 - bob); ctx.lineTo(-15, -24 - bob);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = c.inner || '#f2e6cf';
      ctx.fillRect(-1, -56 - bob, 8, 31);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(-1.5, -56 - bob, 1.5, 31);
    } else if (gType === 'apron') {
      rrect(ctx, -12, -58 - bob, 24, 34, 6); ctx.fill();
      ctx.fillStyle = c.inner || '#efe3cd';
      ctx.beginPath();
      ctx.moveTo(-5, -49 - bob); ctx.lineTo(11, -49 - bob);
      ctx.lineTo(13, -24 - bob); ctx.lineTo(-4, -24 - bob);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(130, 100, 72, 0.25)';
      ctx.fillRect(0, -37 - bob, 9, 6);
    } else {
      ctx.beginPath();
      ctx.moveTo(-11, -58 - bob); ctx.lineTo(11, -58 - bob);
      ctx.lineTo(15, -24 - bob); ctx.lineTo(-15, -24 - bob);
      ctx.closePath(); ctx.fill();
      if (!sil) {
        ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(4, -56 - bob); ctx.lineTo(5, -25 - bob); ctx.stroke();
        ctx.fillStyle = '#e8c98a';
        for (const by of [-48, -40, -32]) {
          ctx.beginPath(); ctx.arc(5, by - bob, 1.4, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    if (!sil && o.snowy) {
      ctx.fillStyle = 'rgba(240,248,255,0.85)';
      ctx.beginPath(); ctx.ellipse(-7, -57 - bob, 5, 2.2, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7, -57 - bob, 5, 2.2, 0.2, 0, Math.PI * 2); ctx.fill();
    }

    // Scarf (solid or cozy striped!)
    ctx.fillStyle = sil ? o.silColor : c.scarf;
    rrect(ctx, -12, -63 - bob, 24, 9, 4); ctx.fill();
    const tailLen = o.longScarf ? 32 : 16;
    const flap = Math.sin((o.t || 0) * 5 + walk) * 3;
    ctx.beginPath();
    ctx.moveTo(-8, -56 - bob);
    ctx.lineTo(-12 - tailLen * 0.45, -56 + tailLen * 0.7 - bob + flap);
    ctx.lineTo(-18 - tailLen * 0.45, -51 + tailLen * 0.7 - bob + flap);
    ctx.lineTo(-13, -55 - bob);
    ctx.closePath(); ctx.fill();
    if (!sil && c.scarfStripe) {
      ctx.fillStyle = c.scarfStripe;
      ctx.fillRect(-5, -62 - bob, 3.5, 7);
      ctx.fillRect(3, -62 - bob, 3.5, 7);
    }

    // Head
    ctx.fillStyle = sil ? o.silColor : c.skin;
    ctx.beginPath(); ctx.arc(0, -73 - bob, 11.5, 0, Math.PI * 2); ctx.fill();

    if (!sil) {
      // Hairstyles!
      ctx.fillStyle = c.hair;
      const hs = c.hairStyle || 'short';
      if (hs === 'curly') {
        for (const [hx, hy, hr] of [[-9, -76, 5], [-6, -83, 5.2], [0, -84, 5.2], [6, -82, 4.6], [-10, -70, 4.2]]) {
          ctx.beginPath(); ctx.arc(hx, hy - bob, hr, 0, Math.PI * 2); ctx.fill();
        }
      } else if (hs === 'bob') {
        ctx.beginPath(); ctx.arc(-2, -76 - bob, 11.5, Math.PI * 0.65, Math.PI * 1.9); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-7, -69 - bob, 5.2, 8.5, 0.1, 0, Math.PI * 2); ctx.fill();
      } else if (hs === 'bun') {
        ctx.beginPath(); ctx.arc(-1, -76 - bob, 11.2, Math.PI * 0.72, Math.PI * 1.95); ctx.fill();
        ctx.beginPath(); ctx.arc(-7, -86 - bob, 5.6, 0, Math.PI * 2); ctx.fill();
      } else if (hs === 'silver') {
        // Warm distinguished side tufts
        ctx.beginPath(); ctx.arc(-7, -75 - bob, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-3, -81 - bob, 5, Math.PI * 0.8, Math.PI * 1.6); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(-2, -76 - bob, 10.5, Math.PI * 0.65, Math.PI * 1.9); ctx.fill();
      }

      // Rosy cheek
      ctx.fillStyle = o.blush ? 'rgba(235, 95, 85, 0.55)' : 'rgba(230, 115, 95, 0.3)';
      ctx.beginPath(); ctx.ellipse(5, -70 - bob, 3.2, 2, 0, 0, Math.PI * 2); ctx.fill();

      // Cozy beard or friendly mustache
      if (c.beard && !o.creamMustache) {
        ctx.fillStyle = c.hair;
        ctx.beginPath(); ctx.arc(4, -66.5 - bob, 6.2, 0, Math.PI * 0.9); ctx.fill();
      } else if (c.mustache && !o.creamMustache) {
        ctx.fillStyle = c.hair;
        ctx.beginPath(); ctx.ellipse(7.5, -67.5 - bob, 3.6, 1.5, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Eyes
      ctx.fillStyle = '#241812';
      if (o.blink || o.expr === 'happy') {
        ctx.strokeStyle = '#241812'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(5, -74 - bob, 2.2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(5.5, -74 - bob, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      if (o.glasses || c.glasses) {
        ctx.strokeStyle = '#2e2118'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(5.5, -74 - bob, 3.4, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(2, -74 - bob); ctx.lineTo(-5, -74 - bob); ctx.stroke();
      }
      if (o.creamMustache) {
        ctx.fillStyle = '#fff9ee';
        ctx.beginPath(); ctx.ellipse(8.5, -67.5 - bob, 3.2, 1.6, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#6e3a2d'; ctx.lineWidth = 1.4;
      if (o.expr === 'surprised') {
        ctx.fillStyle = '#6e3a2d'; ctx.beginPath(); ctx.arc(7.5, -67 - bob, 2, 0, Math.PI * 2); ctx.fill();
      } else if (o.expr === 'meh') {
        ctx.beginPath(); ctx.moveTo(3, -68 - bob); ctx.lineTo(9, -68 - bob); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(6, -69 - bob, 3, 0.1, 1.2); ctx.stroke();
      }
    }

    // Diverse Headwear!
    const hStyle = o.noHat ? 'none' : (o.partyHat ? 'party' : (sil ? 'beanie' : (c.hatStyle || 'beanie')));
    if (hStyle !== 'none') {
      if (hStyle === 'party') {
        ctx.fillStyle = sil ? o.silColor : '#e8b44c';
        ctx.beginPath(); ctx.moveTo(-9, -81 - bob); ctx.lineTo(0, -101 - bob); ctx.lineTo(9, -81 - bob); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff3cf';
        ctx.beginPath(); ctx.arc(0, -102 - bob, 3.2, 0, Math.PI * 2); ctx.fill();
      } else if (hStyle === 'beret') {
        ctx.fillStyle = c.hat;
        ctx.save(); ctx.translate(-1, -83 - bob); ctx.rotate(-0.18);
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 6.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -6.5, 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (hStyle === 'cap') {
        ctx.fillStyle = c.hat;
        ctx.beginPath(); ctx.arc(-1, -78 - bob, 11.8, Math.PI, 0); ctx.fill();
        rrect(ctx, -10, -81 - bob, 26, 4.5, 2); ctx.fill();
      } else if (hStyle === 'earmuffs') {
        ctx.strokeStyle = c.hat; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, -75 - bob, 12.2, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
        ctx.fillStyle = '#f5ead4';
        ctx.beginPath(); ctx.arc(-1, -73 - bob, 5.2, 0, Math.PI * 2); ctx.fill();
      } else if (hStyle === 'bow') {
        ctx.fillStyle = c.hat;
        ctx.beginPath(); ctx.ellipse(-7, -83 - bob, 5.5, 3.2, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-1, -85 - bob, 5.2, 3, 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffe59c';
        ctx.beginPath(); ctx.arc(-4, -84 - bob, 2, 0, Math.PI * 2); ctx.fill();
      } else {
        // Classic pom-pom beanie
        ctx.fillStyle = sil ? o.silColor : c.hat;
        ctx.beginPath(); ctx.arc(0, -77 - bob, 12, Math.PI, 0); ctx.fill();
        rrect(ctx, -13, -81 - bob, 26, 6, 3); ctx.fill();
        ctx.fillStyle = sil ? o.silColor : '#f7ead6';
        ctx.beginPath(); ctx.arc(0, -90.5 - bob, 4.2, 0, Math.PI * 2); ctx.fill();
      }
      if (o.snowy && !sil && hStyle !== 'earmuffs' && hStyle !== 'bow') {
        ctx.fillStyle = 'rgba(245,250,255,0.9)';
        ctx.beginPath(); ctx.ellipse(0, -86 - bob, 9, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Front arm + held props
    const fArm = o.frontArm !== undefined ? o.frontArm : (sit ? -0.6 : legSwing * 0.045);
    ctx.save();
    ctx.translate(3, -55 - bob);
    ctx.rotate(fArm);
    ctx.strokeStyle = sleeveCol;
    ctx.lineWidth = 7.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2, 20); ctx.stroke();
    if (!sil) {
      ctx.fillStyle = c.scarf;
      ctx.beginPath(); ctx.arc(2, 22, 4.2, 0, Math.PI * 2); ctx.fill();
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
      ctx.fillStyle = 'rgba(0,0,0,0.24)';
      ctx.beginPath(); ctx.ellipse(0, 0, o.sleep ? 18 : 16, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    }

    if (o.sleep) {
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.ellipse(0, -8, 17, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = stripeCol; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(-4, -8); ctx.moveTo(2, -16); ctx.lineTo(3, -8); ctx.stroke();
      ctx.strokeStyle = tailCol; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-6, -6, 10, 0.2, 1.5 + Math.sin(t * 2) * 0.25); ctx.stroke();
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.arc(10, -10, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(5, -16); ctx.lineTo(8, -22); ctx.lineTo(12, -16); ctx.fill();
      ctx.beginPath(); ctx.moveTo(11, -16); ctx.lineTo(15, -22); ctx.lineTo(17, -15); ctx.fill();
      ctx.strokeStyle = '#331c10'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(12.5, -10, 2, 0.1, Math.PI - 0.1); ctx.stroke();
    } else if (o.headOnly) {
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.arc(0, -8, 8.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-6, -13); ctx.lineTo(-4, -21); ctx.lineTo(0, -14); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(4, -21); ctx.lineTo(6, -13); ctx.fill();
      ctx.fillStyle = '#24150c';
      ctx.beginPath(); ctx.arc(-3, -9, 1.3, 0, Math.PI * 2); ctx.arc(3, -9, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2a29d';
      ctx.beginPath(); ctx.arc(0, -6, 1.2, 0, Math.PI * 2); ctx.fill();
    } else {
      const jumpY = o.jumpY || 0;
      const w = Math.sin(o.walk || 0) * 5;
      ctx.translate(0, -jumpY);
      ctx.strokeStyle = catCol; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-13, -15);
      ctx.quadraticCurveTo(-22, -28 + Math.sin(t * 6) * 5, -16, -34);
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-9, -11); ctx.lineTo(-9 - w, -1);
      ctx.moveTo(8, -11); ctx.lineTo(8 + w, -1);
      ctx.stroke();
      ctx.fillStyle = catCol;
      ctx.beginPath(); ctx.ellipse(0, -15, 14, 8.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(13, -21, 7.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(8, -26); ctx.lineTo(10, -33); ctx.lineTo(14, -27); ctx.fill();
      ctx.beginPath(); ctx.moveTo(13, -27); ctx.lineTo(17, -33); ctx.lineTo(19, -25); ctx.fill();
      ctx.fillStyle = '#24150c';
      ctx.beginPath(); ctx.arc(16, -21.5, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2a29d';
      ctx.beginPath(); ctx.arc(20, -19.5, 1.1, 0, Math.PI * 2); ctx.fill();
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
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * (o.scale || 1), o.scale || 1);
    if (!o.silColor) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.ellipse(0, 0, 17, 4, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -14);
    ctx.lineTo(-21, -22 + Math.sin(t * 22) * 5);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-10, -10); ctx.lineTo(-10 - w, -1);
    ctx.moveTo(9, -10); ctx.lineTo(9 + w, -1);
    ctx.stroke();
    ctx.fillStyle = col;
    rrect(ctx, -15, -18, 30, 11, 5.5); ctx.fill();
    ctx.beginPath(); ctx.arc(14, -20, 7.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(21, -18.5, 4.5, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = o.silColor || o.earColor || '#4d2f1c';
    ctx.beginPath(); ctx.ellipse(10, -17, 3.5, 6.2, 0.25, 0, Math.PI * 2); ctx.fill();
    if (!o.silColor) {
      ctx.fillStyle = '#1d130e';
      ctx.beginPath(); ctx.arc(17, -21.5, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(24.5, -19, 1.6, 0, Math.PI * 2); ctx.fill();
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
    ctx.fillStyle = '#181c22';
    ctx.fillRect(-1, -10, 2.5, 9);
    ctx.fillStyle = '#537385';
    ctx.beginPath(); ctx.ellipse(-2, -10 - flap * 0.5, 7.5, 4.5 + Math.abs(flap) * 0.35, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1f26';
    ctx.beginPath(); ctx.arc(6.5, -14, 5.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7f8fa';
    ctx.beginPath(); ctx.ellipse(7.5, -12.5, 3.8, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1f26';
    ctx.beginPath(); ctx.arc(8.5, -14.2, 1, 0, Math.PI * 2); ctx.fill();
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
    ctx.fillStyle = '#1b1815';
    ctx.beginPath(); ctx.arc(7.5, -13.5, 1.3, 0, Math.PI * 2); ctx.fill();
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
    ctx.fillStyle = '#c45b2b';
    ctx.beginPath(); ctx.ellipse(-18, -12, 11, 5, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#edf0f5';
    ctx.beginPath(); ctx.ellipse(-26, -14, 5, 3.5, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#33201b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(-8 - w, 0); ctx.moveTo(8, -9); ctx.lineTo(8 + w, 0); ctx.stroke();
    ctx.fillStyle = '#c45b2b';
    ctx.beginPath(); ctx.ellipse(0, -12, 14, 6.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2ede6';
    ctx.beginPath(); ctx.ellipse(5, -9.5, 6, 3.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c45b2b';
    ctx.beginPath(); ctx.moveTo(7, -15); ctx.lineTo(17, -23); ctx.lineTo(25, -15); ctx.lineTo(13, -12); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(9, -19); ctx.lineTo(11, -27); ctx.lineTo(14, -20); ctx.fill();
    ctx.fillStyle = '#1f1612';
    ctx.beginPath(); ctx.arc(24.5, -15, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  App.drawFox = drawFox;

  function drawDeer(x, y, o) {
    // Graceful winter stag silhouette
    const ctx = App.ctx;
    const dir = o.dir || 1;
    const w = Math.sin(o.walk || 0) * 4;
    const headUp = o.headUp || 0;
    const col = o.silColor || '#1e2a3c';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -18); ctx.lineTo(-10 - w, 0);
    ctx.moveTo(-6, -18); ctx.lineTo(-6 + w * 0.6, 0);
    ctx.moveTo(8, -18); ctx.lineTo(8 + w, 0);
    ctx.moveTo(11, -18); ctx.lineTo(11 - w * 0.6, 0);
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, -21, 16, 7.5, 0, 0, Math.PI * 2); ctx.fill();
    // Neck + head
    ctx.save();
    ctx.translate(12, -24);
    ctx.rotate(-0.2 - headUp * 0.35);
    ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(2, -16); ctx.lineTo(8, -14); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, -16, 6.5, 3.6, 0.2, 0, Math.PI * 2); ctx.fill();
    // Antlers
    ctx.lineWidth = 1.6;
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

  // ---- Sky color interpolator based on real local time ----
  function getSkyPalette() {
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

  function drawWallClock(ctx) {
    const cx = 135, cy = 225, r = 34;
    ctx.save();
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

    if (sky.starAlpha > 0.05) {
      for (const s of state.stars) {
        const tw = 0.55 + 0.45 * Math.sin(timeSec * 2 + s.ph);
        ctx.fillStyle = `rgba(255, 248, 224, ${sky.starAlpha * tw})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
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

    // Distant snowy hills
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

    // Tiny cottages with chimneys & softly living lit windows
    const houses = [{ x: 438, y: 392, w: 58, h: 36, chX: 478 }, { x: 645, y: 396, w: 46, h: 32, chX: 673 }];
    for (let hi = 0; hi < houses.length; hi++) {
      const h = houses[hi];
      ctx.fillStyle = '#2f2936';
      ctx.fillRect(h.chX, h.y - 23, 8, 16);
      ctx.fillStyle = '#262d3d';
      ctx.fillRect(h.x, h.y, h.w, h.h);
      ctx.beginPath(); ctx.moveTo(h.x - 6, h.y); ctx.lineTo(h.x + h.w / 2, h.y - 22); ctx.lineTo(h.x + h.w + 6, h.y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e5eef7';
      ctx.beginPath(); ctx.moveTo(h.x - 6, h.y); ctx.lineTo(h.x + h.w / 2, h.y - 22); ctx.lineTo(h.x + h.w + 6, h.y); ctx.lineTo(h.x + h.w + 2, h.y - 3); ctx.lineTo(h.x + h.w / 2, h.y - 19); ctx.lineTo(h.x - 2, h.y - 3); ctx.closePath(); ctx.fill();
      const winPulse = 0.88 + 0.12 * Math.sin(timeSec * 0.45 + hi * 2.1);
      ctx.fillStyle = `rgba(255, 200, 108, ${(0.4 + sky.houseGlow * 0.6) * winPulse})`;
      ctx.fillRect(h.x + 12, h.y + 12, 12, 11);
      ctx.fillRect(h.x + h.w - 24, h.y + 12, 12, 11);
      ctx.fillStyle = 'rgba(255, 195, 95, 0.14)';
      ctx.beginPath(); ctx.arc(h.x + h.w / 2, h.y + 18, 28, 0, Math.PI * 2); ctx.fill();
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

    // Windowsill + snow puff
    ctx.fillStyle = th.tableTop;
    rrect(ctx, wx - 18, wy + wh - 2, ww + 36, 20, 4); ctx.fill();
    ctx.fillStyle = 'rgba(232,242,252,0.55)';
    ctx.fillRect(wx + 2, wy + wh - 6, ww - 4, 4);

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
    ctx.fillStyle = th.brickB;
    ctx.fillRect(80, 0, 110, 495);
    ctx.fillStyle = th.brickA;
    for (let by = 20; by < 480; by += 34) {
      ctx.fillRect(88 + ((by / 34) % 2) * 14, by, 30, 14);
      ctx.fillRect(140 + ((by / 34) % 2) * 8, by + 16, 26, 14);
    }

    // Festive pine wreath on chimney breast between clock & mantel
    drawWreath(ctx, 135, 366, 30);

    ctx.fillStyle = th.brickA;
    ctx.fillRect(52, 502, 166, 134);
    ctx.fillStyle = th.brickC;
    for (let r = 0; r < 5; r++) {
      const y0 = 510 + r * 24;
      const off = (r % 2) * 12;
      ctx.fillRect(58 + off, y0, 26, 16);
      ctx.fillRect(184 - off, y0, 24, 16);
    }

    ctx.fillStyle = '#5c4b40';
    rrect(ctx, 38, 628, 194, 22, 4); ctx.fill();

    // Wicker firewood basket with stacked logs on left side of hearth
    ctx.save();
    ctx.fillStyle = '#59341d';
    ctx.beginPath(); ctx.ellipse(26, 614, 19, 6, 0, 0, Math.PI * 2); ctx.fill();
    for (const [lx0, ly0] of [[15, 608], [26, 605], [36, 608], [20, 599], [31, 600]]) {
      ctx.fillStyle = '#734427';
      ctx.beginPath(); ctx.arc(lx0, ly0, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#cfa87a';
      ctx.beginPath(); ctx.arc(lx0, ly0, 4.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#875732';
    ctx.beginPath();
    ctx.moveTo(4, 608); ctx.lineTo(48, 608); ctx.lineTo(44, 636); ctx.lineTo(8, 636);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#59341d'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(6, 616); ctx.lineTo(46, 616);
    ctx.moveTo(7, 625); ctx.lineTo(45, 625);
    ctx.stroke();
    ctx.restore();

    // Brass hearth tool stand on right side of fireplace
    ctx.save();
    ctx.fillStyle = '#261e1a';
    ctx.beginPath(); ctx.ellipse(216, 626, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(214.5, 558, 3, 68);
    ctx.strokeStyle = '#2b2421'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(211, 565); ctx.lineTo(211, 618);
    ctx.moveTo(221, 565); ctx.lineTo(221, 618);
    ctx.stroke();
    ctx.fillStyle = '#c99b52';
    ctx.beginPath(); ctx.arc(216, 557, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(211, 564, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(221, 564, 2, 0, Math.PI * 2); ctx.fill();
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

    ctx.fillStyle = '#1b0f0a';
    ctx.beginPath();
    ctx.moveTo(86, 628); ctx.lineTo(86, 558);
    ctx.arc(135, 558, 49, Math.PI, 0);
    ctx.lineTo(184, 628); ctx.closePath(); ctx.fill();

    const nowHr = new Date().getHours() + new Date().getMinutes() / 60;
    const eveBoost = nowHr >= 19 || nowHr < 5 ? 1.18 : 1.0;
    const boost = (1 + room.fireBoost * 0.16) * eveBoost;
    const flick = 0.92 + Math.sin(timeSec * 8.5) * 0.05 + Math.sin(timeSec * 17) * 0.03;
    const glowR = 250 * flick * boost;
    const fg = ctx.createRadialGradient(135, 595, 10, 135, 595, glowR);
    fg.addColorStop(0, `rgba(255, 166, 68, ${Math.min(0.48, 0.30 * boost)})`);
    fg.addColorStop(0.5, `rgba(235, 118, 40, ${Math.min(0.24, 0.12 * boost)})`);
    fg.addColorStop(1, 'rgba(235, 118, 40, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(135, 595, glowR, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#3c2114';
    ctx.save(); ctx.translate(135, 616);
    ctx.rotate(-0.18); rrect(ctx, -36, -6, 68, 13, 5); ctx.fill();
    ctx.rotate(0.36); rrect(ctx, -32, -8, 66, 12, 5); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#e86825';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath(); ctx.arc(105 + i * 12, 623, 3.2 + Math.sin(timeSec * 6 + i) * 1.1, 0, Math.PI * 2); ctx.fill();
    }

    const fh = (36 + room.fireBoost * 11) * flick;
    const flames = [
      { ox: -16, h: fh * 0.72, w: 18, c: '#df551e', ph: 0 },
      { ox: 14, h: fh * 0.68, w: 17, c: '#df551e', ph: 1.5 },
      { ox: 0, h: fh * 1.0, w: 22, c: '#f28b29', ph: 0.7 },
      { ox: 0, h: fh * 0.65, w: 13, c: '#ffd45e', ph: 2.2 }
    ];
    for (const fl of flames) {
      const sway = Math.sin(timeSec * 7.2 + fl.ph) * 6;
      ctx.fillStyle = fl.c;
      ctx.beginPath();
      ctx.moveTo(135 + fl.ox - fl.w / 2, 614);
      ctx.quadraticCurveTo(135 + fl.ox - fl.w * 0.7, 614 - fl.h * 0.45, 135 + fl.ox + sway, 614 - fl.h);
      ctx.quadraticCurveTo(135 + fl.ox + fl.w * 0.7, 614 - fl.h * 0.45, 135 + fl.ox + fl.w / 2, 614);
      ctx.closePath(); ctx.fill();
    }

    ctx.fillStyle = th.mantel;
    rrect(ctx, 36, 488, 198, 18, 4); ctx.fill();

    // Pine garland swag & warm mini lights along mantel edge
    ctx.strokeStyle = th.garland; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(46, 496); ctx.quadraticCurveTo(92, 512, 135, 497);
    ctx.quadraticCurveTo(178, 512, 224, 496);
    ctx.stroke();
    ctx.strokeStyle = th.garlandHi; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(48, 494); ctx.quadraticCurveTo(92, 509, 135, 495);
    ctx.quadraticCurveTo(178, 509, 222, 494);
    ctx.stroke();
    ctx.fillStyle = '#c43a32';
    for (const [bx, by] of [[78, 502], [112, 503], [160, 503], [194, 502]]) {
      ctx.beginPath(); ctx.arc(bx, by, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 6; i++) {
      const mx = 62 + i * 28;
      const my = 500 + (i % 2 === 1 ? 5 : 1);
      const gl = 0.6 + 0.4 * Math.sin(timeSec * 3.1 + i * 1.4);
      ctx.fillStyle = `rgba(255, 222, 135, ${0.32 * gl})`;
      ctx.beginPath(); ctx.arc(mx, my, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe59c';
      ctx.beginPath(); ctx.arc(mx, my, 2, 0, Math.PI * 2); ctx.fill();
    }

    for (const sx of [56, 200]) {
      ctx.fillStyle = sx === 56 ? '#a8342d' : '#2f5940';
      rrect(ctx, sx - 6, 506, 12, 26, 2); ctx.fill();
      rrect(ctx, sx - 6, 524, 19, 11, 5); ctx.fill();
      ctx.fillStyle = '#f2e8d4';
      ctx.fillRect(sx - 7, 505, 14, 5);
    }

    const cp = 1 + room.candlePulse * 0.35;
    for (const cx of [96, 134, 170]) {
      const ch0 = cx === 134 ? 26 : 19;
      ctx.fillStyle = '#f2e4c7';
      rrect(ctx, cx - 5, 488 - ch0, 10, ch0, 2); ctx.fill();
      const fy = 488 - ch0 - 5 + Math.sin(timeSec * 12 + cx) * 1.2;
      ctx.fillStyle = `rgba(255, 205, 95, ${Math.min(0.45, 0.25 * cp)})`;
      ctx.beginPath(); ctx.arc(cx, fy, 14 * cp, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffcf63';
      ctx.beginPath(); ctx.ellipse(cx, fy, 3.2 * cp, 5.5 * cp, 0, 0, Math.PI * 2); ctx.fill();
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
    // Floating wooden shelf beneath the right winter painting
    const sx = 1094, sy = 294, sw = 140, sh = 10;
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
    const flick = 0.94 + Math.sin(timeSec * 2.2) * 0.06;
    ctx.save();
    // Soft warm ambient halo on wall & table edge
    const lg = ctx.createRadialGradient(lx, 448, 8, lx, 448, 125 * flick);
    lg.addColorStop(0, 'rgba(255, 214, 128, 0.25)');
    lg.addColorStop(0.55, 'rgba(255, 186, 86, 0.08)');
    lg.addColorStop(1, 'rgba(255, 175, 80, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, 448, 125 * flick, 0, Math.PI * 2); ctx.fill();
    // Brass pole & weighted base
    ctx.fillStyle = '#3d2817';
    ctx.beginPath(); ctx.ellipse(lx, baseY, 16, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b88d48';
    ctx.fillRect(lx - 2, 446, 4, baseY - 446);
    // Cream pleated lampshade
    ctx.fillStyle = '#f2d9a0';
    ctx.beginPath();
    ctx.moveTo(lx - 22, 456); ctx.lineTo(lx - 13, 424); ctx.lineTo(lx + 13, 424); ctx.lineTo(lx + 22, 456);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255, 240, 195, 0.65)';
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

    // Two delicate champagne flutes catching shimmer
    for (const fx of [976, 986]) {
      ctx.strokeStyle = 'rgba(235, 240, 245, 0.65)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(fx - 3, ty); ctx.lineTo(fx + 3, ty); ctx.moveTo(fx, ty); ctx.lineTo(fx, ty - 11); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 232, 162, 0.55)';
      ctx.fillRect(fx - 2.5, ty - 21, 5, 10);
      ctx.strokeStyle = 'rgba(255, 250, 235, 0.55)'; ctx.lineWidth = 1;
      ctx.strokeRect(fx - 2.6, ty - 24, 5.2, 13);
    }

    ctx.fillStyle = '#731f27';
    ctx.beginPath(); ctx.ellipse(1006, ty - 14, 11, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(1001, ty - 34, 10, 12);
    ctx.fillStyle = '#e89b38';
    ctx.beginPath(); ctx.arc(1006, ty - 13, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,235,215,0.22)';
    ctx.beginPath(); ctx.ellipse(1002, ty - 18, 2.5, 6, -0.2, 0, Math.PI * 2); ctx.fill();
  }

  function drawChristmasTree(ctx, th, timeSec) {
    const cx = 1168, baseY = 640;
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(cx, baseY + 4, 66, 11, 0, 0, Math.PI * 2); ctx.fill();
    // Festive fabric tree skirt
    ctx.fillStyle = '#7d2f28';
    ctx.beginPath(); ctx.ellipse(cx, baseY + 2, 54, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4f2c1a';
    ctx.fillRect(cx - 10, baseY - 38, 20, 26);
    ctx.fillStyle = '#7d3428';
    ctx.beginPath(); ctx.moveTo(cx - 26, baseY - 18); ctx.lineTo(cx + 26, baseY - 18); ctx.lineTo(cx + 20, baseY + 6); ctx.lineTo(cx - 20, baseY + 6); ctx.closePath(); ctx.fill();

    const tiers = [
      { y: 616, w: 146, h: 74, c: th.treeBase },
      { y: 560, w: 124, h: 70, c: th.treeMid },
      { y: 506, w: 102, h: 66, c: th.treeBase },
      { y: 454, w: 78, h: 60, c: th.treeMid },
      { y: 406, w: 54, h: 54, c: th.treeHi }
    ];
    for (const tr of tiers) {
      ctx.fillStyle = tr.c;
      ctx.beginPath(); ctx.moveTo(cx - tr.w / 2, tr.y); ctx.lineTo(cx, tr.y - tr.h); ctx.lineTo(cx + tr.w / 2, tr.y); ctx.closePath(); ctx.fill();
    }

    // Scalloped gold tinsel garland draped across tree
    ctx.strokeStyle = 'rgba(235, 198, 108, 0.52)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    const garls = [
      [-52, 588, 0, 604, 52, 588],
      [-42, 532, 0, 548, 42, 532],
      [-31, 476, 0, 491, 31, 476],
      [-20, 424, 0, 437, 20, 424]
    ];
    for (const [x0, y0, xm, ym, x1, y1] of garls) {
      ctx.beginPath(); ctx.moveTo(cx + x0, y0); ctx.quadraticCurveTo(cx + xm, ym, cx + x1, y1); ctx.stroke();
    }

    // Matte festive baubles (red, champagne gold, cream)
    const baubles = [
      [-26, 604, '#b83c36'], [22, 594, '#e5c170'], [-16, 554, '#f0e3cc'],
      [26, 540, '#b83c36'], [0, 500, '#e5c170'], [-22, 494, '#b83c36'],
      [14, 448, '#f0e3cc'], [-10, 416, '#e5c170']
    ];
    for (const [ox, oy, bc] of baubles) {
      ctx.fillStyle = bc;
      ctx.beginPath(); ctx.arc(cx + ox, oy, 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.arc(cx + ox - 1.3, oy - 1.3, 1.3, 0, Math.PI * 2); ctx.fill();
    }

    const flashBoost = room.treeFlash > 0 ? 1.45 : 1.0;
    const bulbs = [
      [-45, 598], [0, 588], [40, 600], [-36, 542], [12, 534], [38, 548],
      [-26, 488], [16, 482], [-18, 438], [18, 444], [0, 396]
    ];
    for (let i = 0; i < bulbs.length; i++) {
      const [bx, by] = bulbs[i];
      const pulse = 0.65 + 0.35 * Math.sin(timeSec * 2.6 + i * 1.3);
      const col = th.bulbColors[i % th.bulbColors.length];
      ctx.fillStyle = col;
      ctx.globalAlpha = Math.min(1, 0.25 * pulse * flashBoost);
      ctx.beginPath(); ctx.arc(cx + bx, by, 10 * flashBoost, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(cx + bx, by, 3.6, 0, Math.PI * 2); ctx.fill();
    }

    ctx.save();
    ctx.translate(cx, 350);
    ctx.fillStyle = `rgba(255, 224, 128, ${0.24 * flashBoost})`;
    ctx.beginPath(); ctx.arc(0, 0, 22 * flashBoost, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd670';
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const ang = (p * Math.PI) / 5 - Math.PI / 2;
      const rad = p % 2 === 0 ? 12 : 5;
      if (p === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();

    // Wrapped gifts resting under the tree (1..3 driven by micro-scenes!)
    const giftDefs = [
      { x: 1126, y: 646, w: 26, h: 20, b: '#a83630', r: '#ecd088' },
      { x: 1184, y: 647, w: 30, h: 22, b: '#2f5e4d', r: '#e8a85c' },
      { x: 1102, y: 648, w: 20, h: 15, b: '#45598a', r: '#f5e2a8' }
    ];
    for (let i = 0; i < Math.min(room.giftCount, giftDefs.length); i++) {
      const g = giftDefs[i];
      drawGiftBox(ctx, g.x, g.y, g.w, g.h, g.b, g.r);
    }
  }

  function drawGarland(ctx, th, timeSec) {
    // Warm ceiling wooden beam behind garland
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

      // Delicate hanging brass star / bauble from the center dip of each garland swag
      const sway = Math.sin(timeSec * 0.8 + seg * 1.7) * 2.2;
      const hx = xm, hy = 31;
      ctx.strokeStyle = 'rgba(218, 185, 118, 0.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + sway, hy + 20); ctx.stroke();
      ctx.fillStyle = seg % 2 === 0 ? '#e5be6a' : '#b83c36';
      ctx.beginPath(); ctx.arc(hx + sway, hy + 24, 5, 0, Math.PI * 2); ctx.fill();

      for (let b = 1; b <= 5; b++) {
        const u = b / 6;
        const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * xm + u * u * x1;
        const by = (1 - u) * (1 - u) * 6 + 2 * (1 - u) * u * 56 + u * u * 6 + 6;
        const col = th.bulbColors[(seg * 5 + b) % th.bulbColors.length];
        const glow = 0.65 + 0.35 * Math.sin(timeSec * 2.1 + seg * 2 + b * 1.1);
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.22 * glow;
        ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.95;
        ctx.beginPath(); ctx.arc(bx, by, 3.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawMiniPainting(ctx) {
    const px = 1108, py = 178, pw = 114, ph = 84;
    ctx.fillStyle = '#472a18';
    rrect(ctx, px - 6, py - 6, pw + 12, ph + 12, 4); ctx.fill();
    ctx.strokeStyle = '#c4984e'; ctx.lineWidth = 1.6;
    ctx.strokeRect(px - 3, py - 3, pw + 6, ph + 6);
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
    drawWallClock(ctx);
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
