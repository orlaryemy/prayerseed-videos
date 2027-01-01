// PrayerSeed video drawing library.
// Everything draws onto the global `ctx` (a 1080 x 1180 illustration panel).
// Style: flat shapes, rounded joins, a dark outline (INK), faceless characters.
/* eslint-disable no-unused-vars */
const W = 1080, H = 1920, PH = 1180;
const BRAND = {
  navy: '#1B3A5C', navy2: '#2E5A8E', navyDark: '#0D1B2A', gold: '#D4A853', goldLight: '#E8C96A',
  goldText: '#B8862F', coral: '#E8976C', cream: '#F7F4EF', green: '#4CAF79', leaf: '#5DBB4A',
};
const INK = '#2c2a33';
const SKIN = ['#f6e7da', '#e9c9a8', '#c99a72', '#9a6b48', '#6e4a32'];
let ctx = null;
let LW = 5;

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
const easeOut = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
const easeIn = t => { t = clamp(t); return t * t * t; };
const back = t => { t = clamp(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const pulse = (T, speed = 2) => 0.5 + 0.5 * Math.sin(T * speed);
function hex(c) { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
function mixc(a, b, t) { const A = hex(a), B = hex(b); t = clamp(t); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join(''); }
function rgba(c, a) { const A = hex(c); return `rgba(${A[0]},${A[1]},${A[2]},${a})`; }
function darker(c, k = 0.18) { return mixc(c, '#000000', k); }
function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
const _R = rng(42);
const STARS = [...Array(110)].map(() => ({ x: _R() * W, y: _R() * 760, r: 1 + _R() * 2.6, p: _R() * 6.28, f: 0.6 + _R() * 1.8 }));

// ---------- primitives ----------
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function shape(fill, lw = LW, stroke = INK) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function circle(x, y, r, fill, lw = LW) { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); shape(fill, lw); }
function ellipse(x, y, rx, ry, fill, lw = LW, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); shape(fill, lw); }
function line(x1, y1, x2, y2, lw = LW, col = INK) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function poly(pts, fill, lw = LW) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); shape(fill, lw); }
function rect(x, y, w, h, fill, lw = LW) { ctx.beginPath(); ctx.rect(x, y, w, h); shape(fill, lw); }
function glow(x, y, r, col, a = 1) { if (r <= 0 || a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
function sparkle(x, y, r, col = '#ffd77a') { if (r <= 0) return; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fillStyle = col; ctx.fill(); }
function sparkles(cx, cy, w, h, T, n = 8, seed = 1, col = '#ffd36e', size = 28) { const r = rng(seed); for (let i = 0; i < n; i++) { const p = ((T * 0.8 + r()) % 1); sparkle(cx + (r() - .5) * w, cy + (r() - .5) * h, size * Math.sin(p * Math.PI), col); } }
function heart(x, y, s, fill = BRAND.coral, lw = LW) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -30, -55, 0, -25); ctx.bezierCurveTo(30, -55, 60, -10, 0, 30); ctx.closePath(); const o = LW; LW = lw / s; shape(fill, LW); LW = o; ctx.restore(); }
function text(str, x, y, { size = 48, weight = 700, family = 'DM Sans', color = INK, align = 'center', alpha = 1, spacing = '0px', italic = false } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `${italic ? 'italic ' : ''}${weight} ${size}px "${family}"`; ctx.letterSpacing = spacing; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y); ctx.restore();
}
function withAlpha(a, fn) { ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); }
function at(x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const o = LW; LW = LW / s; fn(); LW = o; ctx.restore(); }

// ---------- characters ----------
// Presets. Spread into person({...MOM, x, y, ...}).
const MOM = { body: BRAND.coral, hair: '#4a3328', hairStyle: 'long', legs: '#4b5468', skin: SKIN[1], s: 1.0, dress: true };
const DAD = { body: BRAND.navy2, hair: '#2f2622', hairStyle: 'short', legs: '#3d3a40', skin: SKIN[2], s: 1.05 };
const GIRL = { body: '#f2c14e', hair: '#5a3a2a', hairStyle: 'pigtails', legs: '#5b6e8f', skin: SKIN[1], s: 0.72, dress: true };
const BOY = { body: '#5ea89b', hair: '#3b2d26', hairStyle: 'short', legs: '#4d5a63', skin: SKIN[3], s: 0.74 };
const TODDLER = { body: '#9ccbe8', hair: '#6b4a35', hairStyle: 'tuft', legs: '#9ccbe8', skin: SKIN[0], s: 0.5 };
const TEEN = { body: '#7b6fb0', hair: '#2a2221', hairStyle: 'short', legs: '#3d4458', skin: SKIN[3], s: 0.92 };
const TEEN_GIRL = { body: '#6fa3c9', hair: '#5a3a2a', hairStyle: 'long', legs: '#3d4458', skin: SKIN[1], s: 0.9 };
const GRANDMA = { body: '#a58bc4', hair: '#e8e4e0', hairStyle: 'bun', legs: '#5d5470', skin: SKIN[0], s: 0.95, dress: true, lean: 0.06 };
const GRANDPA = { body: '#8b6a52', hair: '#ebe6df', hairStyle: 'short', legs: '#5b4a3e', skin: SKIN[0], s: 1.0, beard: true, lean: 0.08 };

// person(o): feet at (o.x, o.y). Faces right when dir=1, left when dir=-1.
//   pose: 'stand' | 'walk' | 'run' | 'sit' (sitH = seat height) | 'kneel' | 'pray' (kneel + hands together) | 'standPray'
//   phase: walk/run cycle phase (use T*6 for walk, T*11 for run)
//   armF/armB: arm angle in radians from straight down (+ = forward). tilt: head tilt (+ = looks down/forward).
//   lean: torso lean forward. hold(): draws an object in the front hand's local frame.
//   chestGlow: 0..1 warm glow on the chest. cross: small gold cross on the shirt. alpha: fade.
function person(o) {
  const s = o.s || 1, d = o.dir || 1, skin = o.skin || SKIN[1];
  ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  const oldLW = LW; LW = 5 / s;
  let pose = o.pose || 'stand'; const ph = o.phase || 0;
  const praying = pose === 'pray' || pose === 'standPray';
  if (pose === 'pray') pose = 'kneel';
  if (pose === 'standPray') pose = 'stand';
  const amp = pose === 'run' ? 0.75 : pose === 'walk' ? 0.42 : 0;
  const lean = (o.lean || 0) + (pose === 'run' ? 0.2 : pose === 'walk' ? 0.04 : 0);
  const bob = pose === 'run' ? -Math.abs(Math.sin(ph)) * 10 : pose === 'walk' ? -Math.abs(Math.sin(ph)) * 4 : 0;
  let hipY = -88 + bob;
  const legW = 20, legC = o.legs || '#4b5468', legB = darker(legC, .15);
  function foot(x, y) { ellipse(x + 8, y - 2, 16, 8, INK, 0); }
  function leg(a, col) { const fx = Math.sin(a) * 88, fy = hipY + Math.cos(a) * 88; line(0, hipY, fx, fy, legW + LW * 2, INK); line(0, hipY, fx, fy, legW, col); foot(fx, fy); }
  function bentLeg(pts, col) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = legW + LW * 2; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = legW; ctx.strokeStyle = col; ctx.stroke(); }
  if (pose === 'sit') {
    const sh = o.sitH || 80; hipY = -sh;
    [[-6, legB], [0, legC]].forEach(([dx, c]) => { bentLeg([[dx, hipY], [62 + dx, hipY], [66 + dx, -4]], c); foot(66 + dx + 6, -2); });
  } else if (pose === 'kneel') {
    hipY = -78;
    [[-8, legB], [0, legC]].forEach(([dx, c]) => { bentLeg([[dx, hipY], [36 + dx, -10], [-50 + dx, -8]], c); ellipse(-60 + dx, -8, 14, 7, INK, 0); });
  } else {
    leg(Math.sin(ph) * amp, legB);
  }
  ctx.save(); ctx.translate(0, hipY); ctx.rotate(lean);
  const sx = 0, sy = -100, armLen = o.armLen || 86;
  let armB = o.armB !== undefined ? o.armB : (pose === 'sit' ? 0.5 : Math.sin(ph) * amp);
  let armF = o.armF !== undefined ? o.armF : (pose === 'sit' ? 0.6 : -Math.sin(ph) * amp);
  let aLenB = armLen, aLenF = armLen;
  if (praying) { armB = 0.95; armF = 0.75; aLenB = 62; aLenF = 58; }
  function arm(a, front, L) {
    const hx = sx + Math.sin(a) * L, hy = sy + Math.cos(a) * L;
    const c = front ? o.body : darker(o.body, .18);
    line(sx, sy, hx, hy, 22 + LW * 2, INK); line(sx, sy, hx, hy, 22, c); return [hx, hy];
  }
  const hb = arm(armB, false, aLenB); circle(hb[0], hb[1], 11, skin);
  // torso (dress flares at the hem)
  const hem = o.dress ? 54 : 42;
  ctx.beginPath(); ctx.moveTo(-hem, 12); ctx.lineTo(hem, 12); ctx.lineTo(32, -100); ctx.quadraticCurveTo(0, -118, -32, -100); ctx.closePath(); shape(o.body);
  if (o.cross) { line(4, -80, 4, -40, 3, BRAND.gold); line(-8, -68, 16, -68, 3, BRAND.gold); }
  // head
  ctx.save(); ctx.translate(4, -150); ctx.rotate(o.tilt || 0);
  hairBack(o.hairStyle, o.hair);
  circle(0, 0, 40, skin);
  hairFront(o.hairStyle, o.hair);
  ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); shape(null);
  if (o.beard) { ctx.beginPath(); ctx.arc(8, 10, 30, 0.1, Math.PI * 0.9); ctx.quadraticCurveTo(8, 52, 38, 14); shape(o.hair); }
  if (o.closedEyes) { ctx.beginPath(); ctx.arc(22, 2, 7, 0.2, Math.PI - 0.2); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
  ctx.restore();
  if (pose !== 'sit' && pose !== 'kneel') leg(-Math.sin(ph) * amp, legC);
  // front: hem over the front leg, glow, front arm
  ctx.save(); ctx.translate(0, hipY); ctx.rotate(lean);
  ctx.beginPath(); ctx.moveTo(-hem, 12); ctx.lineTo(hem, 12); ctx.lineTo(36, -30); ctx.lineTo(-36, -30); ctx.closePath(); ctx.fillStyle = o.body; ctx.fill();
  line(-hem, 12, hem, 12); line(hem, 12, 37, -30); line(-hem, 12, -37, -30);
  if (o.chestGlow) { glow(14, -60, 80 * o.chestGlow, '#ffb347', 0.9 * clamp(o.chestGlow)); circle(14, -60, 10 * clamp(o.chestGlow), rgba('#ffe2a0', clamp(o.chestGlow)), 0); }
  const hf = arm(armF, true, aLenF);
  if (o.hold) { ctx.save(); ctx.translate(hf[0], hf[1]); o.hold(); ctx.restore(); }
  circle(hf[0], hf[1], 11, skin);
  if (praying) glow(hf[0], hf[1], 40, '#ffe2a0', 0.35);
  ctx.restore();
  LW = oldLW; ctx.restore();
}
function hairBack(style, col) {
  if (style === 'long') { ctx.beginPath(); ctx.moveTo(-40, -6); ctx.quadraticCurveTo(-58, 40, -44, 78); ctx.lineTo(-6, 70); ctx.quadraticCurveTo(-4, 30, 0, 0); ctx.closePath(); shape(col); }
  if (style === 'bun') { circle(-34, -30, 18, col); }
  if (style === 'pigtails') { ellipse(-44, 6, 14, 22, col, LW, 0.4); }
  if (style === 'curly') { for (let i = 0; i < 7; i++) { const a = Math.PI * (0.85 + i * 0.17); circle(Math.cos(a) * 42, Math.sin(a) * 42, 15, col); } }
}
function hairFront(style, col) {
  if (style === 'bald') return;
  ctx.beginPath(); ctx.arc(0, 0, 40, Math.PI * 0.88, Math.PI * 1.92);
  if (style === 'tuft') { ctx.closePath(); shape(col, 0); ctx.beginPath(); ctx.moveTo(-4, -40); ctx.quadraticCurveTo(6, -62, 16, -50); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke(); return; }
  ctx.quadraticCurveTo(0, -14, -39, 8); ctx.closePath(); shape(col, 0);
}
// A child asleep in bed (bed drawn too). x = bed left, y = floor.
function bedWithChild(x, y, w, { child = GIRL, blanket = '#8fb8de', sleeping = true, glowA = 0 } = {}) {
  rect(x, y - 150, 24, 150, '#8a5a3c'); rect(x + w - 24, y - 110, 24, 110, '#8a5a3c');
  rr(x + 10, y - 110, w - 20, 50, 10); shape('#f4efe8');
  const hx = x + 90, hy = y - 132, sk = child.skin || SKIN[1];
  ellipse(x + 92, y - 118, 64, 24, '#ffffff');
  if (glowA > 0) glow(hx, hy - 10, 160, '#ffd98a', 0.5 * glowA);
  ctx.save(); ctx.translate(hx, hy); ctx.scale(child.s / 0.72 * 0.9, child.s / 0.72 * 0.9); hairBack(child.hairStyle, child.hair); circle(0, 0, 36, sk); ctx.rotate(-0.4); hairFront(child.hairStyle, child.hair); circle(0, 0, 36, null); if (sleeping) { ctx.rotate(0.4); ctx.beginPath(); ctx.arc(10, 6, 7, 0.2, Math.PI - 0.2); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(x + 130, y - 150); ctx.quadraticCurveTo(x + w * 0.6, y - 185, x + w - 10, y - 140); ctx.lineTo(x + w - 10, y - 60); ctx.lineTo(x + 120, y - 60); ctx.closePath(); shape(blanket);
  for (let i = 1; i < 4; i++) line(x + 130 + i * (w - 150) / 4, y - 160 + i * 3, x + 130 + i * (w - 150) / 4, y - 64, 2, rgba('#ffffff', .5));
}
function zzz(x, y, T) { for (let i = 0; i < 3; i++) { const p = (T * 0.4 + i / 3) % 1; text('z', x + p * 40, y - p * 90, { size: 26 + i * 8, color: '#9fb0d6', alpha: Math.sin(p * Math.PI) }); } }

// ---------- skies & outdoors ----------
function sky(c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, PH + 400); }
function nightSky(T, c1 = '#14284a', c2 = '#2E5A8E') { sky(c1, c2); for (const s of STARS) { ctx.globalAlpha = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(T * s.f + s.p)); circle(s.x, s.y, s.r, '#fff8e0', 0); } ctx.globalAlpha = 1; }
function daySky() { sky('#cfe5f1', '#f7efdd'); }
function dawnSky() { sky('#f6c79c', '#fbead2'); }
function duskSky() { sky('#5b4f8f', '#f2a77a'); }
function moon(x, y, r, bg) { glow(x, y, r * 3, '#fff2c0', 0.25); circle(x, y, r, '#fbf1cf', 0); ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.25, r * 0.9, 0, 7); ctx.fillStyle = bg; ctx.fill(); }
function sun(x, y, r = 70) { glow(x, y, r * 3.5, '#ffd27a', 0.5); circle(x, y, r, '#ffd56b', 0); }
function cloud(x, y, s) { at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-60, 20); ctx.bezierCurveTo(-80, 20, -80, -10, -50, -8); ctx.bezierCurveTo(-45, -40, 0, -40, 8, -15); ctx.bezierCurveTo(30, -35, 70, -20, 60, 5); ctx.bezierCurveTo(80, 10, 75, 22, 58, 20); ctx.closePath(); shape('#fffdf8', 4 / s); }); }
function birds(T, y = 300) { for (let i = 0; i < 3; i++) { const bx = (T * 60 + i * 120) % 1300 - 100, by = y + i * 40 + Math.sin(T * 3 + i) * 10; ctx.beginPath(); ctx.moveTo(bx - 14, by - 6); ctx.quadraticCurveTo(bx - 6, by - 10, bx, by); ctx.quadraticCurveTo(bx + 6, by - 10, bx + 14, by - 6); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); } }
function rain(T, a = 1, col = '#9fb6d0') { ctx.save(); ctx.globalAlpha *= a; const r = rng(4); for (let i = 0; i < 90; i++) { const x = r() * W, sp = 600 + r() * 300; const y = ((T * sp + r() * PH) % (PH + 60)) - 30; line(x, y, x - 8, y + 28, 3, col); } ctx.restore(); }
function ground(y, c1, c2) { const g = ctx.createLinearGradient(0, y, 0, PH); g.addColorStop(0, c1); g.addColorStop(1, c2 || c1); ctx.fillStyle = g; ctx.fillRect(-200, y, W + 400, PH - y + 200); line(-200, y, W + 200, y); }
function hill(pts, col) { ctx.beginPath(); ctx.moveTo(-200, PH + 200); ctx.lineTo(-200, pts[0][1]); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(W + 200, pts[pts.length - 1][1]); ctx.lineTo(W + 200, PH + 200); ctx.closePath(); shape(col); }
function mountains(c1 = '#b7a6c6', snow = true) {
  poly([[-200, 900], [180, 420], [420, 820], [620, 360], [900, 800], [1180, 480], [1400, 900]], c1, 4);
  if (snow) { poly([[180, 420], [132, 505], [180, 490], [222, 512]], '#fbf7f0', 4); poly([[620, 360], [566, 460], [620, 440], [672, 462]], '#fbf7f0', 4); }
}
function pine(x, y, s, col = '#3f6b55') { at(x, y, s, () => { rect(-8, -30, 16, 30, '#6d4a35'); poly([[-60, -30], [60, -30], [0, -130]], col); poly([[-48, -90], [48, -90], [0, -180]], col); poly([[-36, -145], [36, -145], [0, -225]], col); }); }
function roundTree(x, y, s, col = '#8fbf7a') { at(x, y, s, () => { rect(-8, -60, 16, 60, '#7a5238'); circle(0, -110, 62, col); circle(-34, -80, 40, col); circle(36, -82, 42, col); }); }
function fence(x1, x2, y, col = '#c99f74') { for (let x = x1; x <= x2; x += 46) rect(x, y - 70, 12, 70, col, 4); rect(x1 - 6, y - 56, x2 - x1 + 24, 10, col, 4); rect(x1 - 6, y - 30, x2 - x1 + 24, 10, col, 4); }
function flowers(x, y, n, T, seed = 3, cols = ['#f28ca0', '#f6c445', '#ffffff', '#b59ae0']) { const r = rng(seed); for (let i = 0; i < n; i++) { const fx = x + r() * 200 - 100, fy = y - r() * 20, h = 30 + r() * 30, sw = Math.sin(T * 2 + i) * 3; line(fx, fy, fx + sw, fy - h, 3, '#4f8a4a'); const c = cols[Math.floor(r() * cols.length)]; for (let k = 0; k < 5; k++) { const a = k * 1.256; circle(fx + sw + Math.cos(a) * 7, fy - h + Math.sin(a) * 7, 6, c, 2); } circle(fx + sw, fy - h, 4, '#f3b33d', 0); } }
// house(x, groundY, w, h, {lit 0..1, smoke, T, roof, wall})
function house(x, y, w, h, { lit = 0, smoke = true, T = 0, roof = '#9b4a3a', wall = '#f2e6d2', door = '#7b4a33' } = {}) {
  if (smoke) { for (let i = 0; i < 5; i++) { const p = ((T * 0.25 + i / 5) % 1); ctx.globalAlpha = 0.5 * (1 - p); circle(x + w * 0.72 + Math.sin(p * 6 + i) * 14, y - h - 140 - p * 220, 18 + p * 30, '#f0ece6', 0); } ctx.globalAlpha = 1; }
  rect(x + w * 0.66, y - h - 150, 40, 90, '#a0624a');
  rect(x, y - h, w, h, wall);
  poly([[x - 30, y - h + 4], [x + w + 30, y - h + 4], [x + w / 2, y - h - w * 0.45]], roof);
  const wc = mixc('#cdd8e0', '#ffd773', lit);
  rect(x + w * 0.12, y - h * 0.72, w * 0.22, h * 0.3, wc); line(x + w * 0.23, y - h * 0.72, x + w * 0.23, y - h * 0.42, 3);
  if (lit > 0.3) glow(x + w * 0.23, y - h * 0.57, 90, '#ffd773', 0.35 * lit);
  rr(x + w * 0.55, y - h * 0.62, w * 0.24, h * 0.62, [40, 40, 0, 0]); shape(door);
  circle(x + w * 0.74, y - h * 0.3, 4, BRAND.gold, 0);
}
function church(x, y, s = 1, { lit = 0 } = {}) { at(x, y, s, () => { rect(0, -420, 120, 420, '#f2e6d2'); poly([[-14, -416], [134, -416], [60, -540]], '#9b4a3a'); line(60, -540, 60, -600, 6); line(40, -578, 80, -578, 6); rr(30, -360, 60, 80, [30, 30, 0, 0]); shape(mixc('#8a6a50', '#ffd773', lit)); rect(120, -280, 300, 280, '#f2e6d2'); poly([[106, -276], [434, -276], [270, -420]], '#9b4a3a'); rr(240, -130, 60, 130, [30, 30, 0, 0]); shape('#7b4a33'); rr(160, -220, 50, 80, [25, 25, 0, 0]); shape(mixc('#cdd8e0', '#ffd773', lit)); rr(330, -220, 50, 80, [25, 25, 0, 0]); shape(mixc('#cdd8e0', '#ffd773', lit)); }); }
function school(x, y, s = 1) { at(x, y, s, () => { rect(0, -360, 560, 360, '#e8d3b8'); poly([[-20, -356], [580, -356], [560, -400], [0, -400]], '#9b4a3a'); rr(180, -330, 200, 60, 10); shape('#fffaf1'); text('SCHOOL', 280, -300, { size: 40, weight: 700, color: BRAND.navy, spacing: '4px' }); for (let i = 0; i < 4; i++) { rect(30 + i * 140, -240, 80, 90, '#cfe0ea'); } rr(240, -150, 80, 150, [10, 10, 0, 0]); shape(BRAND.navy2); }); }
function river(x0, y0, T) { ctx.fillStyle = '#6fb2d8'; ctx.fillRect(x0, y0, W - x0 + 200, PH - y0 + 200); line(x0, y0, W + 200, y0, 4); for (let i = 0; i < 8; i++) { const yy = y0 + 30 + i * 28, off = (T * 40 + i * 70) % 200; ctx.globalAlpha = 0.6; for (let xx = x0 - 200 + off; xx < W; xx += 200) if (xx > x0) line(xx, yy, xx + 50, yy, 4, '#d8f0fb'); } ctx.globalAlpha = 1; }

// ---------- interiors ----------
function wall(col = '#f1e4cf', floorY = 960, floorCol = '#ab7c5c') {
  ctx.fillStyle = col; ctx.fillRect(-200, -200, W + 400, PH + 400);
  for (let x = -120; x < W + 200; x += 120) line(x, -200, x, floorY, 2, 'rgba(58,46,40,.07)');
  ctx.fillStyle = floorCol; ctx.fillRect(-200, floorY, W + 400, PH - floorY + 200); line(-200, floorY, W + 200, floorY);
  for (let x = -100; x < W + 200; x += 130) line(x, floorY, x - 60, PH + 100, 2, 'rgba(58,46,40,.16)');
}
// window(x, y, w, h, mode 'day'|'night'|'dawn'|'dusk'|'rain', T)
function windowFrame(x, y, w, h, mode, T, arch = false) {
  const r = arch ? [w / 2, w / 2, 8, 8] : 10;
  ctx.save(); rr(x, y, w, h, r); ctx.clip();
  if (mode === 'night') { sky('#14284a', '#2E5A8E'); for (const s of STARS.slice(0, 30)) circle(x + (s.x % w), y + (s.y % h), s.r, '#fff8e0', 0); circle(x + w * 0.7, y + h * 0.28, Math.min(w, h) * 0.1, '#fbf1cf', 0); }
  else if (mode === 'dawn') { sky('#f6c79c', '#fbead2'); circle(x + w * 0.35, y + h * 0.7, w * 0.14, '#ffd56b', 0); }
  else if (mode === 'dusk') { sky('#5b4f8f', '#f2a77a'); }
  else if (mode === 'rain') { sky('#8796ad', '#b9c3d2'); rain(T, 0.8, '#e6edf6'); }
  else { sky('#bfe0f2', '#f8eccf'); circle(x + w * 0.3, y + h * 0.33, w * 0.14, '#ffd56b', 0); cloud(x + w * 0.72, y + h * 0.66, 0.6); }
  ctx.restore(); rr(x, y, w, h, r); shape(null, 7); line(x + w / 2, y + (arch ? w * 0.2 : 0), x + w / 2, y + h, 6); line(x, y + h / 2, x + w, y + h / 2, 6);
  rect(x - 20, y + h, w + 40, 20, '#a77a58');
}
function shelf(x, y) { rect(x, y, 300, 16, '#8a5a3c'); rr(x + 20, y - 70, 46, 70, 8); shape('#cfe0e8'); rr(x + 86, y - 50, 40, 50, 8); shape('#e8c27a'); rr(x + 146, y - 80, 52, 80, 10); shape('#b6cfa7'); }
function frame(x, y, w, h, T) { rect(x, y, w, h, '#fffaf1', 6); ctx.save(); rr(x + 14, y + 14, w - 28, h - 28, 2); ctx.clip(); sky('#cfe5f1', '#f7efdd'); hill([[x, y + h * 0.75], [x + w * 0.5, y + h * 0.6], [x + w, y + h * 0.7]], '#b4d49b'); circle(x + w * 0.75, y + h * 0.35, 18, '#ffd56b', 0); ctx.restore(); }
function hangingLamp(x, y = 0, on = 1) { line(x, y, x, y + 170, 3); poly([[x - 60, y + 230], [x + 60, y + 230], [x + 30, y + 170], [x - 30, y + 170]], '#e8c27a'); if (on > 0) { glow(x, y + 260, 520, '#ffd58a', 0.35 * on); circle(x, y + 236, 10, '#fff4c8', 0); } }
function floorLamp(x, floorY, on = 1) { line(x, floorY - 480, x, floorY, 6); poly([[x - 80, floorY - 480], [x + 80, floorY - 480], [x + 50, floorY - 580], [x - 50, floorY - 580]], '#f2d58f'); if (on > 0) glow(x, floorY - 440, 440, '#ffd58a', 0.4 * on); }
function table(x1, x2, y) { rect(x1 + 20, y, 14, 190, '#8a5a3c'); rect(x2 - 34, y, 14, 190, '#8a5a3c'); rr(x1, y - 14, x2 - x1, 24, 6); shape('#a06d4b'); ctx.beginPath(); ctx.moveTo(x1 + 40, y - 14); ctx.lineTo(x2 - 40, y - 14); ctx.lineTo(x2 - 60, y + 70); ctx.quadraticCurveTo((x1 + x2) / 2, y + 90, x1 + 60, y + 70); ctx.closePath(); shape('#f4ead9'); }
function chair(x, y, dir = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); rect(-40, -100, 80, 14, '#8a5a3c'); rect(-40, -100, 10, 100, '#8a5a3c'); rect(30, -100, 10, 100, '#8a5a3c'); rect(-50, -260, 14, 170, '#8a5a3c'); ctx.restore(); }
function sofa(x, y, w = 420, col = '#6f8fc7') { rr(x, y - 180, w, 180, 30); shape(col); rr(x - 30, y - 260, 80, 270, 30); shape(darker(col, .08)); rr(x + w - 50, y - 200, 80, 210, 30); shape(darker(col, .08)); }
function mug(x, y, T) { rr(x - 24, y - 50, 48, 50, 6); shape('#e9d6b5'); ctx.beginPath(); ctx.arc(x + 24, y - 26, 13, -1.4, 1.4); shape(null); for (let i = 0; i < 3; i++) { const p = (T * 0.5 + i / 3) % 1; ctx.globalAlpha = 0.6 * (1 - p); ctx.beginPath(); ctx.moveTo(x - 10 + i * 10, y - 60 - p * 80); ctx.quadraticCurveTo(x + 8 + i * 10, y - 80 - p * 80, x - 6 + i * 10, y - 100 - p * 80); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); } ctx.globalAlpha = 1; }
function clock(x, y, r, hours = 7, mins = 0) { circle(x, y, r, '#fffaf1', 5); const ha = (hours % 12 + mins / 60) / 12 * Math.PI * 2, ma = mins / 60 * Math.PI * 2; line(x, y, x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5, 5); line(x, y, x + Math.sin(ma) * r * 0.75, y - Math.cos(ma) * r * 0.75, 4); circle(x, y, 4, INK, 0); }
function calendar(x, y, label, s = 1) { at(x, y, s, () => { rr(0, 0, 170, 180, 14); shape('#fffaf1'); rr(0, 0, 170, 50, [14, 14, 0, 0]); shape(BRAND.coral); text(label, 85, 112, { size: label.length > 4 ? 44 : 56, weight: 700, color: INK }); }); }
function backpack(x, y, s = 1, col = BRAND.coral) { at(x, y, s, () => { rr(-40, -100, 80, 100, 18); shape(col); rr(-28, -50, 56, 36, 8); shape(darker(col, .1)); ctx.beginPath(); ctx.arc(0, -100, 22, Math.PI, 0); shape(null); }); }
function toyBlocks(x, y) { rect(x, y - 40, 40, 40, '#f2c14e'); rect(x + 44, y - 40, 40, 40, '#8fb8de'); rect(x + 22, y - 80, 40, 40, BRAND.coral); }

// ---------- faith props ----------
function bibleClosed(x, y, w, h, ang = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(-w / 2, -h / 2, w, h, 6); shape('#f3ead8'); rr(-w / 2 - 4, -h / 2 - 4, w - 6, h + 2, 6); shape(BRAND.navy); line(-6, -h * 0.28, -6, h * 0.18, 4, BRAND.gold); line(-6 - w * 0.16, -h * 0.12, -6 + w * 0.16, -h * 0.12, 4, BRAND.gold); ctx.restore(); }
// bibleOpen(x, y=bottom centre, w, flip 0..1 page turn, glowA)
function bibleOpen(x, y, w, flip = 0, glowA = 0) {
  const h = w * 0.42;
  if (glowA > 0) glow(x, y - h * 0.3, w * 1.1, '#ffd98a', 0.55 * glowA);
  ctx.save(); ctx.translate(x, y);
  poly([[-w / 2 - 10, 6], [w / 2 + 10, 6], [w / 2 + 4, -h - 4], [-w / 2 - 4, -h - 4]], BRAND.navy);
  for (const sgn of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sgn * w * 0.25, -14, sgn * w / 2, -4); ctx.lineTo(sgn * w / 2, -h); ctx.quadraticCurveTo(sgn * w * 0.25, -h - 14, 0, -h + 6); ctx.closePath(); shape('#fbf4e6'); }
  for (let i = 1; i < 6; i++) { const yy = -h + i * h / 6.5 + 4; line(-w * 0.42, yy, -w * 0.08, yy + 2, Math.max(2, w / 120), '#b9ab96'); line(w * 0.08, yy + 2, w * 0.42, yy, Math.max(2, w / 120), '#b9ab96'); }
  if (flip > 0 && flip < 1) { const px = w / 2 * Math.cos(flip * Math.PI), lift = Math.sin(flip * Math.PI); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(px * 0.5, -14 - 20 * lift, px, -4 - 30 * lift); ctx.lineTo(px, -h - 30 * lift); ctx.quadraticCurveTo(px * 0.5, -h - 14, 0, -h + 6); ctx.closePath(); shape('#fffaf0'); }
  ctx.restore();
}
function lightRays(x, y, len, T, n = 7, col = '#ffe7a8') { ctx.save(); ctx.globalAlpha *= 0.35 + 0.15 * Math.sin(T * 2); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.22; poly([[x, y], [x + Math.cos(a - 0.05) * len, y + Math.sin(a - 0.05) * len], [x + Math.cos(a + 0.05) * len, y + Math.sin(a + 0.05) * len]], col, 0); } ctx.restore(); }
// The PrayerSeed motif: a seedling. growth 0..1 (0 = seed under soil, 0.3 = shoot, 0.6 = two leaves, 1 = flower).
function seedling(x, y, s, growth, T = 0) {
  at(x, y, s, () => {
    const g = clamp(growth), sway = Math.sin(T * 1.6) * 3 * g;
    if (g <= 0.02) { ellipse(0, 10, 12, 8, '#8a5a3c'); return; }
    const h = 150 * ease(g / 0.7);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(8, -h * 0.5, sway, -h); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = BRAND.leaf; ctx.stroke();
    const l = clamp((g - 0.25) / 0.35);
    if (l > 0) { leaf(sway, -h, -1, 70 * l); leaf(sway, -h, 1, 80 * l); }
    const f = clamp((g - 0.8) / 0.2);
    if (f > 0) { for (let k = 0; k < 6; k++) { const a = k * 1.047 + T * 0.2; circle(sway + Math.cos(a) * 20 * f, -h - 30 + Math.sin(a) * 20 * f, 16 * f, '#ffffff', 3); } circle(sway, -h - 30, 12 * f, BRAND.gold, 3); }
  });
}
function leaf(x, y, dir, len) { if (len < 2) return; ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(-0.35); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.4, -len * 0.45, len, -len * 0.12); ctx.quadraticCurveTo(len * 0.5, len * 0.25, 0, 0); ctx.closePath(); shape(BRAND.leaf, 4); line(0, 0, len * 0.8, -len * 0.1, 2.5, '#3d8c35'); ctx.restore(); }
// Underground cross-section: soil from soilY down, roots spreading with growth 0..1.
function soilSection(soilY, growth, x = 540, T = 0) {
  const g = ctx.createLinearGradient(0, soilY, 0, PH); g.addColorStop(0, '#8a5a3c'); g.addColorStop(1, '#5e3b27'); ctx.fillStyle = g; ctx.fillRect(-200, soilY, W + 400, PH - soilY + 200); line(-200, soilY, W + 200, soilY);
  const r = rng(12); for (let i = 0; i < 40; i++) circle(r() * W, soilY + 30 + r() * (PH - soilY), 3 + r() * 6, '#a87552', 0);
  ellipse(x, soilY + 70, 16, 11, '#c9a070', 4);
  const rg = clamp(growth); if (rg <= 0) return;
  ctx.save(); ctx.lineCap = 'round';
  const roots = [[0, 1, 1], [-0.6, 0.8, 0.8], [0.6, 0.85, 0.85], [-1.1, 0.5, 0.6], [1.1, 0.55, 0.6], [-0.3, 0.7, 0.5], [0.35, 0.9, 0.55]];
  roots.forEach(([dx, dy, k], i) => { const L = 320 * k * ease(rg); ctx.beginPath(); ctx.moveTo(x, soilY + 78); ctx.quadraticCurveTo(x + dx * L * 0.3, soilY + 78 + dy * L * 0.5, x + dx * L * 0.7, soilY + 78 + dy * L); ctx.lineWidth = 7 - i * 0.5; ctx.strokeStyle = '#f1e2c4'; ctx.stroke(); });
  ctx.restore();
}
// A floating word/prayer chip that drifts up and fades (p 0..1)
function floatingChip(label, x, y, p, { blur = true, color = '#8a7766', bg = '#fffaf1', size = 40 } = {}) {
  if (p < 0 || p > 1) return; ctx.save(); ctx.globalAlpha *= Math.sin(p * Math.PI) * 0.95; if (blur) ctx.filter = `blur(${Math.max(0, (p - 0.5) * 14)}px)`;
  ctx.font = `600 ${size}px "DM Sans"`; const tw = ctx.measureText(label).width; rr(x - tw / 2 - 16, y - size * 0.75, tw + 32, size * 1.3, 12); ctx.fillStyle = bg; ctx.fill(); ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x, y); ctx.restore();
}
// Pill label at the top of a scene (pops in). t = seconds since it appeared.
function tag(label, t, y = 120) {
  if (!label) return; const a = easeOut(t / 0.35); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.font = '700 40px "DM Sans"'; ctx.letterSpacing = '3px';
  const tw = ctx.measureText(label).width; const sc = lerp(0.85, 1, back(t / 0.4));
  ctx.translate(540, y + lerp(20, 0, a)); ctx.scale(sc, sc);
  rr(-tw / 2 - 28, -36, tw + 56, 72, 16); ctx.fillStyle = 'rgba(255,251,244,.94)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = rgba(BRAND.gold, .6); ctx.stroke();
  ctx.fillStyle = BRAND.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 3);
  ctx.restore();
}
// Bible verse card: lines appear one by one. t = seconds since start.
// Full-panel prayer card: kicker lines at the top, then the prayer revealed line by line as each segment starts.
// L = [[segId, ['line', 'line']], ...]; the last entry is drawn bold (the Amen). bg = [skyTop, skyBottom].
function prayerPanel(kick, L, T, { bg = ['#14284a', '#2E5A8E'], size = 37, y = 190, h = 880 } = {}) {
  sky(bg[0], bg[1]); for (const s of STARS) circle(s.x, s.y, s.r, '#fff8e0', 0);
  glow(540, 560, 700, '#ffe7a8', 0.15);
  const x = 90, w = 900;
  rr(x, y, w, h, 34); shape('#fffaf1', 4); rect(x + 46, y + 150, 6, h - 200, BRAND.gold, 0);
  kick.forEach((k, i) => text(k, 540, y + 62 + i * 40, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' }));
  const lh = Math.round(size * 1.27); let yy = y + 185;
  L.forEach(([id, lines], k) => {
    const a = clamp((since(id) + 0.2) / 0.6), nx = L[k + 1], cur = since(id) >= 0 && (!nx || since(nx[0]) < 0), last = k === L.length - 1;
    lines.forEach((ln, i) => text(ln, 560, yy + i * lh, { size, weight: last ? 700 : 400, family: 'Lora', italic: !last, color: cur ? BRAND.navy : INK, alpha: a }));
    yy += lines.length * lh + 26;
  });
}
function verseCard(lines, ref, t, { y = 150, w = 860 } = {}) {
  const lh = 66, h = lines.length * lh + 150, x = 540 - w / 2;
  const a = easeOut(t / 0.4); ctx.save(); ctx.globalAlpha *= a;
  rr(x, y, w, h, 26); ctx.fillStyle = '#fffaf1'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = rgba(BRAND.gold, .7); ctx.stroke();
  rect(x + 40, y + 40, 6, h - 80, BRAND.gold, 0);
  lines.forEach((l, i) => { const la = clamp((t - 0.3 - i * 0.55) / 0.4); text(l, 540 + 10, y + 70 + i * lh, { size: 50, weight: 400, family: 'Lora', italic: true, color: INK, alpha: la }); });
  text(ref.toUpperCase(), 540 + 10, y + h - 52, { size: 32, weight: 700, color: BRAND.goldText, spacing: '4px', alpha: clamp((t - 0.4 - lines.length * 0.55) / 0.4) });
  ctx.restore();
}
// Message card (phone/chat UI). typed 0..1, sent bool.
function messageCard(name, msg, typed, sent, { x = 540, y = 380, s = 1 } = {}) {
  at(x, y, s, () => {
    rr(-320, -190, 640, 330, 26); shape('#fffaf1', 4); rr(-320, -190, 640, 70, [26, 26, 0, 0]); shape('#f1e4cf', 4);
    circle(-270, -155, 20, BRAND.gold, 3); text(name, -236, -154, { size: 32, weight: 700, align: 'left' });
    const shown = msg.slice(0, Math.floor(msg.length * clamp(typed)));
    ctx.font = '600 30px "DM Sans"'; const by = sent ? -40 : 70;
    rr(-290, by - 40, 580, 80, 22); ctx.fillStyle = sent ? BRAND.navy2 : '#efe7da'; ctx.fill();
    text(shown, 0, by, { size: 30, weight: 600, color: sent ? '#fff' : INK });
    if (sent) text('Sent', 280, by + 62, { size: 24, weight: 500, color: '#9a8a7a', align: 'right' });
  });
}
// Circular inset (zoom bubble). drawFn draws in panel coords, clipped to the circle.
function inset(x, y, r, drawFn, { bg = '#fbf4e6', a = 1 } = {}) { ctx.save(); ctx.globalAlpha *= a; circle(x, y, r, bg, 5); ctx.beginPath(); ctx.arc(x, y, r - 4, 0, 7); ctx.clip(); drawFn(); ctx.restore(); }
function thoughtBubble(x, y, w, h, drawFn) { circle(x - w * 0.42, y + h * 0.62, 12, '#fffaf1', 4); circle(x - w * 0.34, y + h * 0.5, 20, '#fffaf1', 4); rr(x - w / 2, y - h / 2, w, h, h / 2.2); shape('#fffaf1', 5); if (drawFn) { ctx.save(); rr(x - w / 2, y - h / 2, w, h, h / 2.2); ctx.clip(); drawFn(); ctx.restore(); } }
function speechBubble(x, y, label, { size = 40, tail = 'down' } = {}) { ctx.font = `700 ${size}px "DM Sans"`; const tw = ctx.measureText(label).width; rr(x - tw / 2 - 30, y - size, tw + 60, size * 2, 24); shape('#fffaf1', 4); if (tail === 'down') poly([[x - 16, y + size - 2], [x + 16, y + size - 2], [x, y + size + 26]], '#fffaf1', 0); text(label, x, y + 2, { size, weight: 700 }); }
function questionMark(x, y, T, a = 1, col = '#ffd77a') { if (a <= 0) return; const b = Math.sin(T * 2) * 8; ctx.save(); ctx.globalAlpha *= a; glow(x, y - 70 + b, 180, col, 0.45); text('?', x, y - 70 + b, { size: 210, weight: 700, color: col }); ctx.restore(); }
function worryScribble(x, y, T, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); for (let i = 0; i < 30; i++) { const ang = i * 0.9 + T * 3, r = 40 + 18 * Math.sin(i * 1.7); const px = x + Math.cos(ang) * r * 1.6, py = y + Math.sin(ang) * r * 0.8; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 5; ctx.strokeStyle = '#6b6f78'; ctx.stroke(); ctx.restore(); }

// ---------- PrayerSeed app (illustrated phone, for app-demo videos) ----------
// Show ONLY real features: personalised prayers by child name/age/time of day (Morning, Midday, Night),
// each with a Bible verse; bedtime stories (with audio narration on PrayerSeed+); child profiles;
// family prayer streaks; home-screen widget; weekly virtue themes; prayer journal; milestones; sharing a child with a co-parent.
// phone(x, y, s, screenFn): phone centred at (x, y); screenFn() draws in screen coords 0..292 x 0..632.
function phone(x, y, s, screenFn, { tilt = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s); const oL = LW; LW = 5 / s;
  ctx.save(); ctx.shadowColor = 'rgba(20,30,50,.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; rr(-160, -330, 320, 660, 48); ctx.fillStyle = '#1a1f2b'; ctx.fill(); ctx.restore();
  rr(-160, -330, 320, 660, 48); shape('#1a1f2b');
  ctx.save(); rr(-146, -316, 292, 632, 36); ctx.clip(); ctx.translate(-146, -316); ctx.fillStyle = BRAND.cream; ctx.fillRect(0, 0, 292, 632); if (screenFn) screenFn(); ctx.restore();
  rr(-46, -310, 92, 22, 11); ctx.fillStyle = '#1a1f2b'; ctx.fill();
  LW = oL; ctx.restore();
}
function _wrap(str, maxW, font) { ctx.font = font; const out = []; let cur = ''; for (const w of str.split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
function appTabBar(active = 1) {
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 572, 292, 60); line(0, 572, 292, 572, 1, 'rgba(0,0,0,.08)');
  ['Home', 'Pray', 'Stories', 'Children', 'Settings'].forEach((l, i) => { const x = 29 + i * 58.5, on = i === active; if (i === 1) { circle(x, 584, 22, BRAND.gold, 0); circle(x, 584, 7, '#fff', 0); } else circle(x, 590, 7, on ? BRAND.navy : '#b8bcc6', 0); text(l, x, 618, { size: 9, weight: 600, color: on ? BRAND.navy : '#8b92a0' }); });
}
// A personalised prayer screen. t = seconds since shown (lines reveal like the app's word-by-word fade-in).
function appPrayerScreen(name, slot, prayer, verse, ref, t = 99) {
  const g = ctx.createLinearGradient(0, 0, 292, 120); g.addColorStop(0, BRAND.navy); g.addColorStop(1, BRAND.navy2); ctx.fillStyle = g; ctx.fillRect(0, 0, 292, 130);
  text(slot.toUpperCase() + ' PRAYER', 20, 56, { size: 12, weight: 700, color: BRAND.goldLight, align: 'left', spacing: '2px' });
  text('For ' + name, 20, 92, { size: 26, weight: 700, family: 'Playfair Display', color: '#F0EDE8', align: 'left' });
  const font = '500 15px "DM Sans"'; const lines = _wrap(prayer, 252, font); let y = 162;
  lines.forEach((l, i) => { const a = clamp((t - i * 0.25) / 0.4); let x = 20; ctx.font = font; for (const w of l.split(' ')) { const isName = w.replace(/[^A-Za-z]/g, '') === name; text(w, x, y, { size: 15, weight: isName ? 700 : 500, color: isName ? BRAND.goldText : '#1A1A2E', align: 'left', alpha: a }); ctx.font = (isName ? '700' : '500') + ' 15px "DM Sans"'; x += ctx.measureText(w + ' ').width; } y += 25; });
  y += 12; const va = clamp((t - lines.length * 0.25) / 0.5);
  withAlpha(va, () => { rect(20, y - 4, 4, 70, BRAND.gold, 0); _wrap(verse, 236, 'italic 400 14px Lora').slice(0, 3).forEach((l, i) => text(l, 34, y + 10 + i * 20, { size: 14, weight: 400, family: 'Lora', italic: true, color: '#3a3a4a', align: 'left' })); text(ref, 34, y + 72, { size: 11, weight: 700, color: BRAND.goldText, align: 'left', spacing: '1px' }); });
  withAlpha(clamp((t - lines.length * 0.25 - 0.5) / 0.4), () => { rr(20, 512, 252, 44, 12); const gg = ctx.createLinearGradient(20, 0, 272, 0); gg.addColorStop(0, BRAND.gold); gg.addColorStop(1, BRAND.goldLight); ctx.fillStyle = gg; ctx.fill(); text('Amen', 146, 534, { size: 16, weight: 700, color: '#fff' }); });
  appTabBar(1);
}
// Home screen: greeting, daily verse card, three prayer slots for a child, streak ring.
function appHomeScreen(name, streak, done = [true, true, false], verse = 'The Lord is my shepherd; I shall lack nothing.', ref = 'Psalm 23:1') {
  text('Good evening', 20, 44, { size: 13, weight: 500, color: '#6B7280', align: 'left' }); text('Hello, Mum', 20, 70, { size: 24, weight: 700, family: 'Playfair Display', color: '#1A1A2E', align: 'left' });
  rr(16, 92, 260, 120, 18); const g = ctx.createLinearGradient(16, 92, 276, 212); g.addColorStop(0, BRAND.navy); g.addColorStop(1, BRAND.navy2); ctx.fillStyle = g; ctx.fill();
  text('VERSE OF THE DAY', 32, 116, { size: 10, weight: 700, color: BRAND.goldLight, align: 'left', spacing: '2px' });
  _wrap(verse, 220, 'italic 400 15px Lora').slice(0, 3).forEach((l, i) => text(l, 32, 142 + i * 21, { size: 15, family: 'Lora', italic: true, weight: 400, color: '#F0EDE8', align: 'left' })); text(ref, 32, 198, { size: 10, weight: 700, color: BRAND.goldLight, align: 'left' });
  rr(16, 228, 260, 150, 18); shape('#ffffff', 0); text(name + "'s prayers today", 32, 254, { size: 14, weight: 700, color: '#1A1A2E', align: 'left' });
  ['Morning', 'Midday', 'Night'].forEach((l, i) => { const y = 286 + i * 30; circle(40, y, 9, done[i] ? BRAND.green : null, 2.5); text(l, 60, y, { size: 13, weight: 500, color: '#1A1A2E', align: 'left' }); text(done[i] ? 'Prayed' : 'Tonight', 258, y, { size: 11, weight: 600, color: done[i] ? BRAND.green : BRAND.goldText, align: 'right' }); });
  rr(16, 394, 260, 160, 18); shape('#ffffff', 0); ctx.beginPath(); ctx.arc(90, 474, 46, 0, 7); ctx.lineWidth = 9; ctx.strokeStyle = '#efe7da'; ctx.stroke(); ctx.beginPath(); ctx.arc(90, 474, 46, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, streak / 30)); ctx.strokeStyle = BRAND.gold; ctx.stroke();
  text(String(streak), 90, 470, { size: 26, weight: 700, color: '#1A1A2E' }); text('days', 90, 494, { size: 11, weight: 500, color: '#6B7280' }); text('Family prayer', 160, 462, { size: 13, weight: 700, color: '#1A1A2E', align: 'left' }); text('streak', 160, 482, { size: 13, weight: 700, color: '#1A1A2E', align: 'left' });
  appTabBar(0);
}
// Bedtime story screen with a night illustration and a narration play button.
function appStoryScreen(title, firstLines, T = 0) {
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 292, 230); ctx.clip(); const g = ctx.createLinearGradient(0, 0, 0, 230); g.addColorStop(0, '#14284a'); g.addColorStop(1, BRAND.navy2); ctx.fillStyle = g; ctx.fillRect(0, 0, 292, 230);
  for (const s of STARS.slice(0, 22)) circle(s.x % 292, s.y % 200, s.r * 0.8, '#fff8e0', 0); circle(220, 70, 26, '#fbf1cf', 0); ctx.beginPath(); ctx.arc(232, 62, 23, 0, 7); ctx.fillStyle = '#1c3460'; ctx.fill(); ctx.restore();
  text('BEDTIME STORY', 20, 262, { size: 11, weight: 700, color: BRAND.goldText, align: 'left', spacing: '2px' });
  _wrap(title, 252, '700 22px "Playfair Display"').slice(0, 2).forEach((l, i) => text(l, 20, 294 + i * 28, { size: 22, weight: 700, family: 'Playfair Display', color: '#1A1A2E', align: 'left' }));
  _wrap(firstLines, 252, '400 14px "DM Sans"').slice(0, 5).forEach((l, i) => text(l, 20, 360 + i * 22, { size: 14, weight: 400, color: '#3a3a4a', align: 'left' }));
  rr(20, 498, 252, 56, 16); shape(BRAND.navy, 0); circle(52, 526, 16, BRAND.gold, 0); poly([[47, 518], [47, 534], [60, 526]], '#fff', 0);
  for (let i = 0; i < 22; i++) { const h = 6 + 14 * Math.abs(Math.sin(i * 1.3 + T * 4)); rr(82 + i * 8, 526 - h / 2, 4, h, 2); ctx.fillStyle = BRAND.goldLight; ctx.fill(); } appTabBar(2);
}
// Home-screen widget (daily verse), drawn at (x, y) top-left, size w x h.
function verseWidget(x, y, w = 300, h = 150, verse = 'Be strong and courageous.', ref = 'Joshua 1:9') {
  rr(x, y, w, h, 26); shape(BRAND.cream, 3); if (LOGO_IMG()) ctx.drawImage(LOGO_IMG(), x + w - 52, y + 14, 36, 36);
  text('TODAY', x + 22, y + 32, { size: 13, weight: 700, color: BRAND.goldText, align: 'left', spacing: '2px' });
  _wrap(verse, w - 44, 'italic 400 20px Lora').slice(0, 3).forEach((l, i) => text(l, x + 22, y + 66 + i * 26, { size: 20, family: 'Lora', italic: true, weight: 400, color: '#1A1A2E', align: 'left' }));
  text(ref, x + 22, y + h - 18, { size: 12, weight: 700, color: BRAND.navy, align: 'left' });
}
function LOGO_IMG() { return (typeof LOGO !== 'undefined' && LOGO && LOGO.complete) ? LOGO : null; }
