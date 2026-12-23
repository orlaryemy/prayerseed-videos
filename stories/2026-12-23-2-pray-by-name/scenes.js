// Pray for Your Children by Name — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const PA = { ...DAD, skin: SKIN[4], hair: '#151110', hairStyle: 'short', body: '#c0703f', legs: '#34384a', beard: true };
const SAM = { ...BOY, skin: SKIN[4], hair: '#151110', body: '#4f8fc0', legs: '#3d4a5c' };
const ELLA = { ...GIRL, skin: SKIN[4], hair: '#1d1512', body: '#e98aa6', legs: '#5b4e78' };
const NOAH = { ...TODDLER, skin: SKIN[4], hair: '#1d1512', body: '#9ccb7e', legs: '#9ccb7e' };
const KIDS = [['Sam', SAM], ['Ella', ELLA], ['Noah', NOAH]];

function bedroom(T, dim = 0.3) {
  wall('#cdd3e6', FLOOR, '#8c7262');
  windowFrame(700, 170, 240, 320, 'night', T, false);
  [0, 1, 2].forEach(i => frame(150 + i * 150, 240 + (i % 2) * 30, 110, 90, T));
  ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400);
}
function bigBed(x, w) { // grown-ups' bed seen side-on
  rect(x, FLOOR - 200, 26, 200, '#7a5238'); rect(x + w - 26, FLOOR - 140, 26, 140, '#7a5238');
  rr(x + 10, FLOOR - 130, w - 20, 70, 12); shape('#f4efe8');
  rr(x + 30, FLOOR - 170, 150, 50, 20); shape('#ffffff');
  rr(x + 150, FLOOR - 150, w - 170, 90, 14); shape('#6f7fb0');
}
function nightstand(x, T, on = 1) {
  rect(x, FLOOR - 170, 150, 170, '#a06d4b'); rect(x + 20, FLOOR - 110, 110, 40, '#8a5a3c');
  line(x + 75, FLOOR - 170, x + 75, FLOOR - 250, 5); poly([[x + 35, FLOOR - 250], [x + 115, FLOOR - 250], [x + 95, FLOOR - 310], [x + 55, FLOOR - 310]], '#f2d58f');
  if (on) glow(x + 75, FLOOR - 230, 300, '#ffd58a', 0.4 * on);
}
function nameCard(name, x, y, a, { lit = 0, s = 1, rot = 0 } = {}) {
  if (a <= 0) return;
  withAlpha(a, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (lit > 0) glow(0, 0, 160, '#ffe2a0', 0.6 * lit);
    rr(-95, -60, 190, 120, 14); shape('#fffaf1', 4, lit > 0.5 ? BRAND.gold : INK);
    text(name, 0, 4, { size: 54, weight: 600, family: 'Lora', italic: true, color: BRAND.navy });
    ctx.restore(); });
}
function kidSpot(i, x, a, T, lit = 0) {
  const [name, k] = KIDS[i]; if (a <= 0) return;
  withAlpha(a, () => {
    glow(x, FLOOR - 140, 200, '#fff0c4', 0.35 + 0.4 * lit);
    person({ ...k, x, y: FLOOR, dir: i === 2 ? -1 : 1, armF: i === 2 ? 2.2 + Math.sin(T * 5) * 0.3 : undefined, chestGlow: lit * 0.6 });
    const ty = FLOOR - (k.s * 360) - 60;
    rr(x - 80, ty - 34, 160, 68, 34); shape(lit > 0.5 ? BRAND.gold : '#fffaf1', 4);
    text(name, x, ty + 2, { size: 40, weight: 700, color: BRAND.navy });
  });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    bedroom(T, 0.22);
    bigBed(380, 560); nightstand(150, T);
    person({ ...PA, x: 470, y: FLOOR, dir: 1, pose: 'sit', sitH: 120, armF: 1.0, armB: 0.5, tilt: 0.1,
      hold() { bibleClosed(18, -10, 70, 90, 0.3); } });
  } },
  { ids: ['mid'], zoom: 1.2, cx: 560, cy: 740, draw(t, T) {
    const sl = clamp((t - 2.4) / 1.0);
    bedroom(T, 0.3 + 0.1 * sl);
    bigBed(380, 560); nightstand(150, T, 1 - sl * 0.6);
    person({ ...PA, x: 470, y: FLOOR, dir: 1, pose: 'sit', sitH: 120, armF: 0.6, armB: 0.4, tilt: lerp(0, 0.45, ease(sl)), closedEyes: t > 0.6 });
    const b = easeOut((t - 0.4) / 0.4) * (1 - clamp((t - 2.6) / 0.4));
    if (b > 0) withAlpha(b, () => speechBubble(620, 560, '"bless the kids..."', { size: 38 }));
    if (sl > 0) withAlpha(sl, () => zzz(600, 640, T));
  } },
  { ids: ['turn'], zoom: 1.3, cx: 540, cy: 790, draw(t, T) {
    nightSky(T, '#1c2f52', '#3a5f8e');
    ground(FLOOR, '#2d4a6e', '#22395a');
    const xs = [280, 540, 800];
    KIDS.forEach((_, i) => kidSpot(i, xs[i], clamp((since('turn') - 1.2 - i * 0.5) / 0.5), T, clamp((since('turn') - 2.8) / 0.8)));
    sparkles(540, 560, 700, 160, T, 8, 6, '#ffe28a', 22 * clamp((since('turn') - 2.8) / 0.8));
  } },
  { ids: ['try', 's1'], zoom: 1.1, cx: 540, cy: 680, draw(t, T) {
    bedroom(T, 0.25);
    bigBed(560, 480); nightstand(330, T);
    const c = since('s1');
    KIDS.forEach(([n], i) => nameCard(n, 200 + i * 210, 600 - (i % 2) * 30, clamp((c - 1.9 - i * 0.6) / 0.4), { rot: (i - 1) * 0.05 }));
    if (c < 1.8) person({ ...PA, x: 250, y: FLOOR, dir: 1, pose: 'stand', armF: 1.2, hold() { rect(-6, -40, 10, 50, BRAND.navy, 3); } });
    else person({ ...PA, x: 250, y: FLOOR, dir: 1, pose: 'stand', armF: lerp(1.2, 1.5, Math.sin(T * 6) * 0.5 + 0.5), hold() { rect(-6, -40, 10, 50, BRAND.navy, 3); } });
  } },
  { ids: ['s2', 'ex'], zoom: 1.1, cx: 540, cy: 680, draw(t, T) {
    bedroom(T, 0.3);
    bigBed(560, 480); nightstand(330, T);
    const e = clamp((since('ex') + 0.2) / 0.5);
    KIDS.forEach(([n], i) => nameCard(n, 200 + i * 210, 600 - (i % 2) * 30, 1, { rot: (i - 1) * 0.05, lit: i === 0 ? clamp((since('s2') - 1.2) / 0.6) : 0, s: i === 0 ? 1 + 0.12 * e : 1 }));
    person({ ...PA, x: 560, y: FLOOR, dir: -1, pose: 'pray', closedEyes: true, chestGlow: 0.4 });
    if (e > 0) inset(850, 600, 120 * easeOut(e), () => {
      ctx.fillStyle = '#7fc4e6'; ctx.fillRect(710, 600, 300, 140); line(710, 600, 990, 600, 4);
      for (let i = 0; i < 3; i++) line(750 + i * 80 + Math.sin(T * 2 + i) * 10, 640 + i * 20, 790 + i * 80, 640 + i * 20, 4, '#d8f0fb');
      at(850, 740, 0.7, () => person({ ...SAM, x: 0, y: 0, dir: 1, armF: 2.5, armB: 2.3 }));
      rr(815, 500, 70, 26, 12); shape('#f2c14e', 3);
    }, { bg: '#fff7e6' });
  } },
  { ids: ['s3'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    wall('#f6e6c8', FLOOR, '#b58763'); windowFrame(140, 170, 260, 320, 'dawn', T, false);
    clock(800, 260, 60, 7, 40); mug(950, FLOOR - 190, T); table(820, 1080, FLOOR - 190);
    const k = clamp(t / 1.0);
    person({ ...PA, x: 470, y: FLOOR, dir: 1, pose: k < 1 ? 'walk' : 'kneel', phase: T * 6, armF: k >= 1 ? 1.3 : undefined, tilt: 0.1 });
    person({ ...SAM, x: 620, y: FLOOR, dir: -1, hold() { }, armB: 0.2 });
    backpack(720, FLOOR, 0.8, BRAND.coral);
    const b = easeOut((since('s3') - 2.4) / 0.4);
    if (b > 0) withAlpha(b, () => speechBubble(580, 570, 'I prayed for you last night!', { size: 36 }));
    if (since('s3') > 4) heart(640, 640, 0.6 * easeOut((since('s3') - 4) / 0.5), BRAND.coral);
  } },
  { ids: ['why'], zoom: 1.25, cx: 560, cy: 760, draw(t, T) {
    wall('#f6e6c8', FLOOR, '#b58763'); windowFrame(140, 170, 260, 320, 'day', T, false);
    glow(600, FLOOR - 200, 340, '#ffe2a0', 0.45);
    person({ ...SAM, x: 600, y: FLOOR, dir: -1, chestGlow: 0.7 * clamp(t / 1.5), armF: 0.4 });
    const p = clamp((t - 1.6) / 0.5);
    if (p > 0) withAlpha(p, () => { rr(440, 560, 320, 80, 40); shape(BRAND.gold, 4); text('God knows me', 600, 602, { size: 40, weight: 700, color: BRAND.navy }); });
    sparkles(600, 600, 300, 200, T, 6, 4, '#ffd36e', 20);
  } },
  { ids: ['vin', 'verse'], from: { zoom: 1.3, cx: 540, cy: 780 }, to: { zoom: 1.0, cx: 540, cy: 590 }, moveDur: 2.4, draw(t, T) {
    nightSky(T); moon(850, 190, 60, '#1a2e50');
    hill([[0, 900], [400, 860], [800, 890], [1080, 850]], '#2d4a6e');
    ground(980, '#27405f', '#1d3350');
    house(300, 990, 480, 360, { lit: 1, smoke: false, T, roof: '#6a4a3a', wall: '#e6d8c4' });
    glow(540, 820, 300, '#ffd98a', 0.3);
    if (since('verse') > -0.2) verseCard(['I have called you', 'by your name.', 'You are mine.'], 'Isaiah 43:1 \u00b7 WEB', since('verse') + 0.2, { y: 150 });
  } },
  { ids: ['action'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    bedroom(T, 0.35);
    bedWithChild(470, FLOOR, 520, { child: SAM, blanket: '#4f8fc0', sleeping: true, glowA: 0.5 });
    zzz(620, 800, T);
    person({ ...PA, x: 300, y: FLOOR, dir: 1, pose: 'standPray', closedEyes: true, chestGlow: 0.4 });
    KIDS.forEach(([n], i) => nameCard(n, 300 + i * 200, 610 - (i % 2) * 30, clamp((t - 0.6 - i * 0.8) / 0.5), { s: 0.8, lit: clamp((t - 0.9 - i * 0.8) / 0.5) * (t < 1.7 + i * 0.8 + 0.6 ? 1 : 0.4) }));
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
