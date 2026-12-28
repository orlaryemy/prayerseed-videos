// A New Year Blessing to Speak Over Your Child (Numbers 6:24-26) — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const DADN = { ...DAD, skin: SKIN[3], hair: '#1f1713', body: '#3f6f9a', legs: '#33363f', beard: true };
const KIDN = { ...BOY, skin: SKIN[3], hair: '#1f1713', body: '#e3a75a' };

function fireworks(T, cx, cy, a = 1) {
  [[0, 0, 0], [140, 60, 1.3], [-120, 80, 2.1]].forEach(([dx, dy, off], k) => {
    const p = ((T * 0.45 + off) % 1.6) / 1.6; if (p > 0.9) return;
    const col = ['#ffd36e', '#f28ca0', '#9fd3ff'][k];
    for (let i = 0; i < 12; i++) { const ang = i / 12 * Math.PI * 2, r = 70 * easeOut(p);
      ctx.save(); ctx.globalAlpha *= a * (1 - p); circle(cx + dx + Math.cos(ang) * r, cy + dy + Math.sin(ang) * r, 5, col, 0); ctx.restore(); }
  });
}
function bedroom(T, { dim = 0.32, fw = 1, mode = 'night' } = {}) {
  wall('#d3cbe0', FLOOR, '#8c7262');
  windowFrame(660, 150, 280, 340, mode, T, false);
  if (fw) { ctx.save(); ctx.beginPath(); ctx.rect(674, 164, 252, 312); ctx.clip(); fireworks(T, 800, 290, fw); ctx.restore(); }
  calendar(170, 330, '2027', 0.9);
  ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400);
}
function awakeEyes(bx, by, child) { const hx = bx + 90, hy = by - 132, k = child.s / 0.72 * 0.9; ctx.save(); ctx.translate(hx, hy); ctx.scale(k, k); circle(4, 2, 4.5, INK, 0); circle(20, -1, 4.5, INK, 0); ctx.restore(); }
function blessingCard(t, T) {
  sky('#14284a', '#2E5A8E'); for (const s of STARS) circle(s.x, s.y, s.r, '#fff8e0', 0);
  fireworks(T, 540, 170, 0.6);
  const x = 90, y = 220, w = 900, h = 720;
  rr(x, y, w, h, 34); shape('#fffaf1', 4); rect(x + 46, y + 150, 6, h - 220, BRAND.gold, 0);
  text('A BLESSING FOR YOUR CHILD', 540, y + 66, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' });
  text('NUMBERS 6:24-26 \u00b7 WEB', 540, y + 108, { size: 26, weight: 700, color: BRAND.navy2, spacing: '3px' });
  const L = [['v1', ['\u201cYahweh bless you,', 'and keep you.']], ['v2', ['Yahweh make his face to shine', 'on you, and be gracious to you.']], ['v3', ['Yahweh lift up his face toward', 'you, and give you peace.\u201d']]];
  let yy = y + 215;
  L.forEach(([id, lines], k) => {
    const a = clamp((since(id) + 0.2) / 0.6), cur = since(id) >= 0 && (!L[k + 1] || since(L[k + 1][0]) < 0);
    lines.forEach((ln, i) => text(ln, 560, yy + i * 64, { size: 50, weight: 400, family: 'Lora', italic: true, color: cur ? BRAND.navy : INK, alpha: a }));
    yy += lines.length * 64 + 44;
  });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    bedroom(T);
    bedWithChild(430, FLOOR, 560, { child: KIDN, blanket: '#5ea89b', sleeping: false, glowA: 0.3 });
    awakeEyes(430, FLOOR, KIDN);
    person({ ...DADN, x: 330, y: FLOOR, dir: 1, pose: 'sit', sitH: 40, armF: 0.6, tilt: 0.1 });
  } },
  { ids: ['sc1'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    sky('#2a2238', '#5b4f8f');
    glow(540, 620, 520, '#ffe7a8', 0.35);
    lightRays(540, 560, 700, T, 9);
    bibleOpen(540, 760, 620, 0, 0.8);
    const p = clamp((t - 1.2) / 0.5);
    if (p > 0) withAlpha(p, () => { rr(380, 360, 320, 80, 40); shape('#fffaf1', 4, BRAND.gold); text('Numbers 6', 540, 402, { size: 44, weight: 700, family: 'Playfair Display', color: BRAND.navy }); });
  } },
  { ids: ['sc2'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    bedroom(T, { dim: 0.36 });
    const r = clamp(t / 1.2);
    bedWithChild(430, FLOOR, 560, { child: KIDN, blanket: '#5ea89b', sleeping: false, glowA: 0.4 * r });
    awakeEyes(430, FLOOR, KIDN);
    person({ ...DADN, x: 410, y: FLOOR, dir: 1, pose: 'kneel', armF: lerp(0.6, 1.95, ease(r)), armB: 0.4, tilt: 0.2, closedEyes: r >= 1 });
    if (r >= 1) glow(520, FLOOR - 140, 140, '#ffe2a0', 0.6);
  } },
  { ids: ['v1', 'v2', 'v3'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) { blessingCard(t, T); } },
  { ids: ['m1', 'm2'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    dawnSky(); sun(540, 760, 90);
    hill([[0, 880], [360, 830], [760, 860], [1080, 820]], '#a7cf8f');
    ground(FLOOR, '#8fbf7a', '#78a865');
    const w = clamp(since('m2') / 3);
    person({ ...KIDN, x: lerp(300, 620, ease(w)), y: FLOOR, dir: 1, pose: w > 0 && w < 1 ? 'walk' : 'stand', phase: T * 6, chestGlow: 0.5 });
    ['Kept', 'Smiled on', 'Given peace'].forEach((l, i) => { const p = clamp((since('m1') - 0.3 - i * 0.9) / 0.4);
      if (p > 0) withAlpha(p, () => at(290 + i * 250, 520 + (i % 2) * 70, lerp(0.8, 1, back(p)), () => { ctx.font = '700 40px "DM Sans"'; const tw = ctx.measureText(l).width; rr(-tw / 2 - 30, -40, tw + 60, 80, 40); shape(i === 2 ? BRAND.gold : '#fffaf1', 4); text(l, 0, 2, { size: 40, weight: 700, color: BRAND.navy }); })); });
    const c = clamp(since('m2') / 0.6);
    if (c > 0) withAlpha(c, () => calendar(720, 640, '2027', 0.9));
  } },
  { ids: ['m3'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    bedroom(T, { dim: 0.34, fw: 0 });
    bedWithChild(430, FLOOR, 560, { child: KIDN, blanket: '#5ea89b', sleeping: false, glowA: 0.5 });
    awakeEyes(430, FLOOR, KIDN);
    person({ ...DADN, x: 410, y: FLOOR, dir: 1, pose: 'kneel', armF: 0.8, tilt: 0.15 });
    const b = easeOut((t - 1.6) / 0.4);
    if (b > 0) withAlpha(b, () => speechBubble(620, 620, '"...and give you peace!"', { size: 36 }));
    heart(800, 520, 0.5 * easeOut((t - 2.6) / 0.5), BRAND.coral);
  } },
  { ids: ['bless'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    bedroom(T, { dim: 0.25, fw: 0.6 });
    glow(500, FLOOR - 220, 340, '#ffe2a0', 0.5 * clamp(t / 1.5));
    ctx.save(); ctx.globalAlpha *= clamp(t / 1.5); lightRays(500, FLOOR - 640, 600, T, 7); ctx.restore();
    person({ ...DADN, x: 500, y: FLOOR, dir: 1, pose: 'stand', closedEyes: true, tilt: -0.1, chestGlow: 0.7 * clamp(t / 1.5) });
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
