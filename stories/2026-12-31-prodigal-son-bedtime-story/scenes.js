// The Son Who Came Home: the prodigal son (Luke 15:11-24) as a bedtime story — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const FATHER = { ...GRANDPA, skin: SKIN[2], hair: '#d8d2c8', body: '#8b6a4a', legs: '#8b6a4a', dress: true, beard: true, lean: 0.04 };
const SON = { ...TEEN, skin: SKIN[2], hair: '#2a1d16', body: '#5b7fb8', legs: '#5b7fb8', dress: true, s: 0.95 };
const RAGS = { ...SON, body: '#9a8a72', legs: '#9a8a72' };
const ROBED = { ...SON, body: '#b33a3a', legs: '#b33a3a' };
const BROTHER = { ...DAD, skin: SKIN[2], hair: '#2a1d16', body: '#6f8a5a', legs: '#6f8a5a', dress: true, beard: true, s: 1.0 };
const KIDP = { ...BOY, skin: SKIN[2], hair: '#2a1d16', body: '#7b9fd6' };
const MUMP = { ...MOM, skin: SKIN[2], hair: '#2a1d16', hairStyle: 'bun', body: '#6a5a8f', legs: '#4b4560' };

function farm(x, y, s = 1, lit = 0) { // the father's house: flat roof, olive tree
  at(x, y, s, () => {
    rect(0, -220, 300, 220, '#e2d1ae', 4); rect(-10, -236, 320, 18, '#bfa784', 4);
    rr(118, -130, 64, 130, [32, 32, 0, 0]); shape('#7b4a33', 4);
    rr(30, -180, 50, 50, 8); shape(mixc('#6b5a48', '#ffd773', lit), 3); rr(220, -180, 50, 50, 8); shape(mixc('#6b5a48', '#ffd773', lit), 3);
    if (lit) glow(150, -100, 260, '#ffd773', 0.3 * lit);
  });
  roundTree(x - 50 * s, y, 0.9 * s, '#8aa872');
}
function road(T, sky = 'day') {
  if (sky === 'day') daySky(); else if (sky === 'dusk') duskSky(); else nightSky(T);
  hill([[0, 800], [300, 760], [700, 790], [1080, 740]], sky === 'night' ? '#2a4365' : '#a7cf8f');
  ground(880, sky === 'night' ? '#24395a' : '#d9c79a', sky === 'night' ? '#1b2d48' : '#c7b27f');
  ctx.beginPath(); ctx.moveTo(-200, PH); ctx.lineTo(380, 880); ctx.lineTo(560, 880); ctx.lineTo(900, PH); ctx.closePath(); ctx.fillStyle = sky === 'night' ? '#33496b' : '#e8d9b3'; ctx.fill();
}
function farCity(x, y, s, lit = 1) {
  at(x, y, s, () => { [[0, 260, 140], [150, 340, 120], [280, 220, 160], [450, 300, 130]].forEach(([dx, h, w]) => {
    rect(dx, -h, w, h, '#6a5a7a', 4); for (let k = 0; k < 3; k++) rr(dx + 20 + k * 38, -h + 40, 24, 30, 6), shape(mixc('#4a4058', '#ffd773', lit), 2); }); });
}
function pig(x, y, s = 1, dir = 1) {
  at(x, y, s, () => { ctx.scale(dir, 1);
    rect(-34, -30, 12, 30, '#e9a3a8', 3); rect(22, -30, 12, 30, '#e9a3a8', 3);
    ellipse(0, -52, 62, 38, '#f2b8bc', 4); circle(56, -66, 28, '#f2b8bc', 4); ellipse(78, -62, 12, 10, '#e98aa0', 3);
    circle(58, -76, 4, INK, 0); poly([[40, -90], [52, -104], [58, -88]], '#e98aa0'); });
}
function lantern(x, y, T, i) { line(x, 0, x, y - 30, 2, '#6b5a48'); rr(x - 18, y - 30, 36, 46, 10); shape('#f2c14e', 3); glow(x, y - 8, 90, '#ffd773', 0.5 + 0.15 * Math.sin(T * 3 + i)); }

window.SCENES = [
  { ids: ['q'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    road(T, 'dusk'); sun(840, 760, 80);
    farm(160, 880, 1.0, 0.8);
    person({ ...FATHER, x: 520, y: 960, dir: 1, pose: 'stand', armF: 1.55, tilt: -0.05 });
  } },
  { ids: ['s1'], zoom: 1.15, cx: 540, cy: 700, draw(t, T) {
    road(T); sun(860, 220, 70); farm(110, 880, 1.0);
    person({ ...BROTHER, x: 470, y: 960, dir: 1, pose: 'stand', armF: 0.3 });
    person({ ...FATHER, x: 600, y: 960, dir: -1, pose: 'stand', armF: 1.0 });
    person({ ...SON, x: 740, y: 960, dir: -1, pose: 'stand', armF: 0.5 });
    heart(600, 560, 0.5 * easeOut((t - 2) / 0.5), BRAND.coral);
  } },
  { ids: ['s2'], zoom: 1.1, cx: 540, cy: 680, draw(t, T) {
    road(T); sun(860, 220, 70); farm(90, 880, 0.9);
    const w = clamp((since('s2') - 2.8) / 3);
    person({ ...FATHER, x: 420, y: 960, dir: 1, pose: 'stand', armF: w > 0 ? 1.3 + 0.2 * Math.sin(T * 6) : 0.8, tilt: w > 0 ? 0.1 : 0 });
    person({ ...SON, x: lerp(560, 1120, w), y: lerp(960, 900, w), s: lerp(0.95, 0.6, w), dir: 1, pose: w > 0 ? 'walk' : 'stand', phase: T * 6, armF: w > 0 ? 0.3 : 1.2,
      hold() { circle(0, 10, 22, '#c9a25a', 3); } });
  } },
  { ids: ['s3'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    nightSky(T, '#2a1f3d', '#4a3a6a'); farCity(120, 900, 1.3, 1); ground(900, '#4a4058', '#3a3248');
    person({ ...SON, x: 540, y: 1000, dir: 1, pose: 'sit', sitH: 0, armF: 1.2, tilt: 0.3 });
    const r = rng(7);
    for (let i = 0; i < 6; i++) { const p = ((t * 0.6 + i / 6) % 1); withAlpha(1 - p, () => circle(640 + r() * 120, 760 + p * 220, 14, '#f2c14e', 3)); }
  } },
  { ids: ['s4'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    duskSky(); hill([[0, 820], [400, 780], [1080, 810]], '#b5b07a'); ground(900, '#9a8a62', '#7f7050');
    rect(140, 860, 800, 10, '#6e4a32', 0); for (let k = 0; k < 9; k++) rect(150 + k * 98, 800, 10, 100, '#6e4a32', 0);
    pig(220, 960, 1.0, 1); pig(820, 970, 1.1, -1); pig(640, 995, 0.8, 1);
    person({ ...RAGS, x: 440, y: 1000, dir: 1, pose: 'sit', sitH: 0, armF: 0.6, tilt: 0.35 });
  } },
  { ids: ['s5'], zoom: 1.2, cx: 540, cy: 720, draw(t, T) {
    duskSky(); hill([[0, 820], [400, 780], [1080, 810]], '#b5b07a'); ground(900, '#9a8a62', '#7f7050');
    pig(820, 980, 1.0, -1);
    const up = clamp((since('s5') - 3.5) / 0.8);
    person({ ...RAGS, x: 420, y: 1000, dir: 1, pose: up > 0.5 ? 'stand' : 'sit', sitH: 0, armF: 0.5, tilt: up > 0.5 ? -0.05 : 0.15 });
    withAlpha(clamp(t / 0.5), () => thoughtBubble(620, 520, 300, 220, () => { ctx.save(); ctx.translate(520, 600); ctx.scale(0.55, 0.55); farm(0, 0, 1, 1); ctx.restore(); }));
  } },
  { ids: ['s6'], zoom: 1.15, cx: 540, cy: 700, draw(t, T) {
    road(T, 'dusk'); sun(860, 780, 80); farm(100, 880, 0.95, 0.7);
    person({ ...FATHER, x: 540, y: 960, dir: 1, pose: 'stand', armF: 1.55, tilt: -0.05 });
    // tiny figure far down the road
    const p = clamp((since('s6') - 2) / 0.6);
    if (p > 0) withAlpha(p, () => person({ ...RAGS, x: 960, y: 880, s: 0.32, dir: -1, pose: 'walk', phase: T * 5 }));
  } },
  { ids: ['verse'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    road(T, 'dusk'); sun(860, 780, 80);
    const m = clamp((since('verse') - 2.5) / 3.5);
    person({ ...FATHER, x: lerp(220, 600, ease(m)), y: 1000, dir: 1, pose: m > 0 && m < 1 ? 'run' : 'stand', phase: T * 9, armF: m >= 1 ? 1.4 : 0.6 });
    person({ ...RAGS, x: lerp(900, 700, ease(m)), y: lerp(940, 1000, ease(m)), s: lerp(0.6, 0.95, ease(m)), dir: -1, pose: m < 1 ? 'walk' : 'stand', phase: T * 4, armF: m >= 1 ? 1.2 : 0.3, tilt: 0.1 });
    if (m >= 1) heart(650, 560, 0.6, BRAND.coral);
    verseCard(['\u201cWhile he was still far off, his father', 'saw him, and was moved with', 'compassion, and ran, and fell on', 'his neck, and kissed him.\u201d'], 'Luke 15:20 \u00b7 WEB', t + 0.2, { y: 200 });
  } },
  { ids: ['s7'], zoom: 1.3, cx: 560, cy: 760, draw(t, T) {
    road(T, 'dusk'); sun(860, 780, 80); farm(70, 880, 0.9, 0.7);
    person({ ...FATHER, x: 520, y: 1000, dir: 1, pose: 'stand', armF: 1.3, tilt: 0.1 });
    person({ ...RAGS, x: 660, y: 1000, dir: -1, pose: 'kneel', armF: 0.8, tilt: 0.25, closedEyes: true });
  } },
  { ids: ['s8', 's9'], zoom: 1.15, cx: 540, cy: 700, draw(t, T) {
    nightSky(T, '#1d2a4a', '#3a4f7a'); ground(900, '#c7b27f', '#b39d6a');
    farm(100, 900, 1.0, 1);
    for (let i = 0; i < 6; i++) lantern(180 + i * 150, 340 + (i % 2) * 40, T, i);
    const robe = clamp((since('s8') - 1.4) / 0.6);
    person({ ...FATHER, x: 470, y: 1000, dir: 1, pose: 'stand', armF: 1.0 + (since('s9') > 0 ? 0.5 : 0) });
    person({ ...(robe > 0.5 ? ROBED : RAGS), x: 620, y: 1000, dir: -1, pose: 'stand', armF: 0.6, chestGlow: since('s9') > 0 ? 0.6 : 0 });
    if (robe > 0) { sparkle(600, 760, 30 * robe, '#ffd36e'); sparkle(670, 880, 22 * robe, '#ffd36e'); }
    if (since('s8') > 3) person({ ...BROTHER, x: 860, y: 1000, dir: -1, pose: 'stand', armF: 0.4, alpha: clamp((since('s8') - 3) / 0.6) });
    const f = clamp(since('s9') / 0.5);
    if (f > 0) withAlpha(f, () => { rr(360, 470, 360, 90, 45); shape('#fffaf1', 4, BRAND.gold); text('Lost \u2192 Found', 540, 518, { size: 48, weight: 700, family: 'Playfair Display', color: BRAND.navy }); });
  } },
  { ids: ['mean'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    road(T, 'night'); moon(840, 220, 50, '#14284a');
    farm(380, 880, 1.0, 1);
    glow(540, 880, 420, '#ffd773', 0.25 * clamp(t / 1.5));
    person({ ...FATHER, x: 540, y: 960, dir: 1, pose: 'stand', armF: 1.35, chestGlow: 0.5 });
  } },
  { ids: ['pray'], zoom: 1.2, cx: 540, cy: 760, draw(t, T) {
    wall('#c9c1dc', FLOOR, '#8c7262'); windowFrame(680, 160, 260, 320, 'night', T, false);
    ctx.fillStyle = rgba('#14203a', 0.3); ctx.fillRect(-200, -200, W + 400, PH + 400);
    bedWithChild(300, FLOOR, 560, { child: KIDP, blanket: '#8fb8de', sleeping: since('pray') > 4.5, glowA: 0.5 });
    if (since('pray') > 4.5) zzz(560, 700, T);
  } },
  { ids: ['parent'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    wall('#c9c1dc', FLOOR, '#8c7262'); windowFrame(560, 160, 340, 420, 'night', T, false);
    ctx.fillStyle = rgba('#14203a', 0.35); ctx.fillRect(-200, -200, W + 400, PH + 400);
    glow(560, 760, 300, '#ffe2a0', 0.4 * clamp(t / 1.5));
    person({ ...MUMP, x: 500, y: FLOOR, dir: 1, pose: 'standPray', closedEyes: since('parent') > 3, chestGlow: 0.5 * clamp(t / 1.5) });
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
