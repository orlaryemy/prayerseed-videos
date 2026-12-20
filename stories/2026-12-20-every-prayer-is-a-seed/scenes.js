// Every Prayer Is a Seed — scenes. Panel is 1080 x 1180. t = seconds into the scene, T = absolute time.
const FLOOR = 1000;
function bedroom(T, { mode = 'night', dim = 0 } = {}) {
  wall(mode === 'night' ? '#d7cbe0' : '#f1e4cf', FLOOR, '#9b7a64');
  windowFrame(620, 150, 260, 380, mode, T, true);
  frame(120, 230, 180, 140, T);
  // bedside table + lamp
  rect(150, FLOOR - 170, 150, 170, '#a06d4b'); line(225, FLOOR - 170, 225, FLOOR - 300, 5); poly([[175, FLOOR - 300], [275, FLOOR - 300], [255, FLOOR - 370], [195, FLOOR - 370]], '#f2d58f');
  if (mode === 'night') { ctx.fillStyle = rgba('#1B2D45', 0.32 + dim); ctx.fillRect(-200, -200, W + 400, PH + 400); glow(225, FLOOR - 320, 420, '#ffd58a', 0.42 * (1 - dim)); }
  else glow(750, 340, 520, '#ffe2a8', 0.35);
}
function momPraying(x = 360, extra = {}) { person({ ...MOM, x, y: FLOOR, dir: 1, pose: 'pray', closedEyes: true, tilt: 0.12, ...extra }); }
function gardenBG(T, mode = 'day') {
  if (mode === 'gold') sky('#f6c79c', '#fbead2'); else daySky();
  sun(mode === 'gold' ? 820 : 860, mode === 'gold' ? 420 : 200, 70);
  cloud(200, 170, 1); cloud(640, 250, 0.7);
  hill([[0, 780], [300, 740], [700, 770], [1080, 730]], '#a9cc8e');
  house(40, 900, 280, 220, { T, smoke: false });
  fence(360, 1050, 900);
  ground(900, '#b9d79f', '#9fc385');
}
function soilPatch(x, y, w = 300) { ellipse(x, y, w / 2, 34, '#8a5a3c'); for (let i = -2; i <= 2; i++) line(x + i * w / 6 - 20, y - 4, x + i * w / 6 + 20, y - 4, 3, '#6e4630'); }
function trowel() { line(0, 0, 0, -50, 8, '#8a5a3c'); poly([[-14, -50], [14, -50], [0, -95]], '#b9c3cf'); }

window.SCENES = [
  { ids: ['q'], zoom: 1.12, cx: 560, cy: 700, draw(t, T) {
    bedroom(T); bedWithChild(430, FLOOR, 560, { child: GIRL, glowA: 0.3 }); momPraying(); zzz(560, 800, T);
    questionMark(400, 600, T, easeOut((t - 0.4) / 0.6), BRAND.goldLight);
  } },
  { ids: ['night', 'dark'], zoom: 1.35, cx: 470, cy: 800, draw(t, T) {
    const d = clamp(since('dark') / 1.5) * 0.3;
    bedroom(T, { dim: d }); bedWithChild(430, FLOOR, 560, { child: GIRL, glowA: 0.4 * (1 - d * 3) }); momPraying(360, { chestGlow: 0.4 * (1 - d * 3) });
    const words = ['Protect her', 'Give her peace', 'Make her brave', 'Keep her close'];
    words.forEach((w, i) => { const p = (since('dark') - 0.3 - i * 0.7) / 2.6; floatingChip(w, 420 + Math.sin(i * 2.3) * 120 * p, 760 - p * 520, p); });
  } },
  { ids: ['plant'], zoom: 1.35, cx: 600, cy: 820, draw(t, T) {
    gardenBG(T); soilPatch(600, 965);
    person({ ...MOM, x: 470, y: 990, dir: 1, pose: 'kneel', armF: 1.1, armB: 0.8, tilt: 0.3 });
    const drop = clamp((t - 2.2) / 0.5);
    person({ ...GIRL, x: 740, y: 990, dir: -1, pose: 'kneel', armF: lerp(0.6, 1.3, ease((t - 1.2) / 0.6)), armB: 0.4, tilt: 0.35 });
    if (t > 1.4) ellipse(lerp(668, 620, drop), lerp(880, 960, easeIn(drop)), 9, 6, '#c9a070', 3);
  } },
  { ids: ['check', 'nothing', 'still', 'dig'], zoom: 1.25, cx: 560, cy: 800, draw(t, T) {
    gardenBG(T); soilPatch(600, 965);
    const runEnd = 2.6; const x = t < runEnd ? lerp(220, 700, ease(t / runEnd)) : 700;
    const crouched = t >= runEnd;
    const sad = clamp(since('still') / 0.8);
    person({ ...GIRL, x, y: 990, dir: -1 * (t < runEnd ? -1 : 1), pose: t < runEnd ? 'run' : 'kneel', phase: T * 11, tilt: crouched ? 0.35 + sad * 0.2 : 0, lean: crouched ? 0.1 + sad * 0.15 : 0,
      armF: crouched ? (since('dig') > 0 ? 1.2 : 0.8) : undefined, armB: crouched ? 0.5 : undefined, hold: since('dig') > 0 ? trowel : null });
    if (sad > 0) worryScribble(690, 650, T, sad * (since('dig') > 2 ? 0 : 1));
    if (since('dig') > 2.2) { const m = clamp((since('dig') - 2.2) / 1.2); person({ ...MOM, x: lerp(120, 420, ease(m)), y: 990, dir: 1, pose: m < 1 ? 'walk' : 'stand', phase: T * 6, armF: 0.2 }); }
    // little stopwatch-style day markers
    if (since('nothing') > 0) sparkle(600, 940, 0);
  } },
  { ids: ['wait', 'see'], from: { zoom: 1.45, cx: 540, cy: 430 }, to: { zoom: 1.0, cx: 540, cy: 590 }, moveDur: 3.2, draw(t, T) {
    daySky(); sun(880, 140, 60); cloud(220, 120, 0.9);
    ground(520, '#b9d79f');
    soilSection(520, clamp((t - 1.2) / (se('see') - st('wait') + 0.4)), 540, T);
    person({ ...MOM, x: 380, y: 520, dir: 1, pose: 'kneel', armF: 0.9, armB: 0.6, tilt: 0.25, s: 0.9 });
    person({ ...GIRL, x: 700, y: 520, dir: -1, pose: 'kneel', armF: 0.7, armB: 0.4, tilt: 0.3 });
    seedling(540, 522, 0.6, 0.03, T);
  } },
  { ids: ['shoot'], zoom: 1.5, cx: 620, cy: 820, draw(t, T) {
    gardenBG(T); soilPatch(600, 965);
    const g = lerp(0.05, 0.62, ease((t - 1.2) / 2.2));
    glow(600, 900, 260, '#fff1b8', 0.5 * clamp((t - 1.2) / 1));
    seedling(600, 962, 0.85, g, T);
    const jump = t > 3.0 ? Math.abs(Math.sin((t - 3.0) * 6)) * 30 * clamp(4.6 - t) : 0;
    person({ ...GIRL, x: 790, y: 990 - jump, dir: -1, pose: t > 3.0 ? 'stand' : 'kneel', tilt: t > 3.0 ? -0.1 : 0.35, armF: t > 3.0 ? 2.6 : 0.7, armB: t > 3.0 ? 2.4 : 0.4 });
    if (t > 1.6) sparkles(600, 860, 300, 200, T, 7, 5);
  } },
  { ids: ['turn', 'seed'], zoom: 1.3, cx: 500, cy: 790, draw(t, T) {
    bedroom(T); bedWithChild(430, FLOOR, 560, { child: GIRL, glowA: 0.5 + 0.4 * clamp(since('seed') / 2) }); momPraying(360, { chestGlow: 0.6 });
    // golden seeds drift from her hands to the child
    for (let i = 0; i < 9; i++) { const p = ((t * 0.45 + i / 9) % 1); const x = lerp(440, 520, p), y = lerp(820, 860, p) - Math.sin(p * Math.PI) * 140; ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); glow(x, y, 26, '#ffd98a', 0.8); ellipse(x, y, 8, 5.5, BRAND.gold, 2); ctx.restore(); }
    const ia = easeOut(since('seed') / 0.6);
    if (ia > 0) inset(720, 560, 140 * ia, () => { glow(720, 640, 200, '#fff1b8', 0.6); soilPatch(720, 650, 240); seedling(720, 648, 0.8, lerp(0.1, 0.75, ease(since('seed') / 2.5)), T); });
  } },
  { ids: ['years'], zoom: 1.3, cx: 560, cy: 780, draw(t, T) {
    gardenBG(T, 'gold'); soilPatch(470, 965, 240);
    seedling(470, 962, 1.25, lerp(0.62, 1, ease(t / 2.8)), T);
    flowers(470, 965, Math.floor(clamp(t / 3) * 8), T, 7);
    const ages = [{ ...GIRL }, { ...TEEN_GIRL }, { ...MOM, body: BRAND.navy2, s: 0.98 }]; const labels = ['AGE 6', 'AGE 16', 'AGE 26'];
    const stage = clamp(t / 1.5, 0, 2.999); const k = Math.floor(stage), f = stage - k;
    ages.forEach((p, i) => { const a = i === k ? 1 - clamp((f - 0.75) / 0.25) : i === k + 1 ? clamp((f - 0.75) / 0.25) : 0; if (a > 0) { person({ ...p, x: 720, y: 990, dir: -1, armF: 0.3, armB: 0.1, alpha: a }); text(labels[i], 720, 1060, { size: 34, weight: 700, color: BRAND.navy, alpha: a, spacing: '3px' }); } });
    if (t > 2) sparkles(470, 700, 300, 240, T, 6, 9);
  } },
  { ids: ['verse'], draw(t, T) {
    sky('#fbf6ea', '#efe2c8'); glow(540, 980, 520, '#fff1b8', 0.6);
    ground(1010, '#b9d79f', '#9fc385'); soilPatch(540, 1018, 260); seedling(540, 1015, 1.1, 1, T); flowers(540, 1018, 6, T, 4);
    verseCard(['Let us not be weary', 'in doing good, for we', 'will reap in due season,', 'if we don\u2019t give up.'], 'Galatians 6:9 \u00b7 WEB', t, { y: 120 });
  } },
  { ids: ['keep'], zoom: 1.25, cx: 520, cy: 760, draw(t, T) {
    bedroom(T, { mode: 'dawn' }); bedWithChild(430, FLOOR, 560, { child: GIRL, glowA: 0.6 }); momPraying(360, { chestGlow: 0.5 });
    // a potted seedling on the windowsill, in flower
    rr(715, 492, 70, 56, 8); shape(BRAND.coral); seedling(750, 494, 0.55, 1, T);
    sparkles(750, 380, 200, 160, T, 4, 3, '#ffe39a', 20);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
