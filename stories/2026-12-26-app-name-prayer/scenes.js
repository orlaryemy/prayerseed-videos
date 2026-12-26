// When You Don't Know What to Pray — PrayerSeed app demo. Panel is 1080 x 1180.
const FLOOR = 1000;
const MUMA = { ...MOM, skin: SKIN[2], hair: '#2a1d16', hairStyle: 'curly', body: '#8f6fb8', legs: '#3d3a4e' };
const MAYA = { ...GIRL, skin: SKIN[2], hair: '#2a1d16', hairStyle: 'pigtails' };
const PRAYER = 'Father, thank You for Maya and her kind heart today. As she sleeps, wrap her in Your peace. Quiet every worry and give her sweet rest. Let her wake up knowing she is loved. Amen.';
const PRAYER2 = (n, slot) => slot === 'Morning' ? `Father, thank You for ${n}. Go with them today. Give them courage, kindness and joy, and help them know You are near. Amen.` : `Father, be with ${n} this afternoon. Help them be kind, listen well and keep going. Fill their heart with Your peace. Amen.`;
const VERSE = 'In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety.';

function room(T, dim = 0.32, mode = 'night') {
  wall('#c9cfe3', FLOOR, '#8c7262');
  windowFrame(700, 160, 240, 330, mode, T, true);
  shelf(120, 380);
  ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400);
}
function awakeEyes(bx, by, child) {
  const hx = bx + 90, hy = by - 132, k = child.s / 0.72 * 0.9;
  ctx.save(); ctx.translate(hx, hy); ctx.scale(k, k); circle(4, 2, 4.5, INK, 0); circle(20, -1, 4.5, INK, 0); ctx.restore();
}
function miniPhone(T, a = 1) { // phone held in the hand, screen glowing
  return () => { ctx.save(); ctx.rotate(-0.3); rr(-18, -60, 36, 64, 6); ctx.fillStyle = '#1a1f2b'; ctx.fill(); rr(-14, -56, 28, 56, 4); ctx.fillStyle = mixc('#1a1f2b', '#fbf4e6', a); ctx.fill(); ctx.restore(); if (a > 0) glow(0, -30, 120, '#fff2c4', 0.5 * a); };
}
function bedScene(T, { sleeping = false, mumPose = 'sit', phoneA = 0, eyesClosed = false, glowA = 0 } = {}) {
  bedWithChild(420, FLOOR, 560, { child: MAYA, blanket: '#e98aa6', sleeping, glowA });
  if (!sleeping) awakeEyes(420, FLOOR, MAYA);
  person({ ...MUMA, x: 330, y: FLOOR, dir: 1, pose: mumPose, sitH: 40, armF: phoneA > 0 ? 1.0 : 0.5, armB: 0.3, tilt: 0.15, closedEyes: eyesClosed,
    hold: phoneA > 0 ? miniPhone(T, phoneA) : undefined });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    room(T); bedScene(T);
    const a = clamp((t - 1.5) / 0.5);
    if (a > 0) questionMark(330, 620, T, a * 0.8, '#ffd77a');
  } },
  { ids: ['sc1', 'sc2'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    const p = clamp((since('sc2') + 0.2) / 0.6);
    room(T, 0.34 - 0.1 * p); bedScene(T, { phoneA: p });
    const b = 1 - p;
    if (b > 0) withAlpha(b, () => { thoughtBubble(360, 520, 380, 150, null); text('"Bless Maya..."', 360, 524, { size: 42, weight: 700, color: BRAND.navy }); worryScribble(360, 640, T, 0.4); });
    if (p > 0) withAlpha(p, () => { if (LOGO_IMG()) ctx.drawImage(LOGO_IMG(), 480, 430, 120, 120); else seedling(540, 560, 0.7, 1, T); text('PrayerSeed', 540, 600, { size: 46, weight: 700, family: 'Playfair Display', color: BRAND.navy }); });
  } },
  { ids: ['s1'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    sky('#1c2f52', '#2E5A8E'); for (const s of STARS) circle(s.x, s.y, s.r, '#fff8e0', 0);
    glow(540, 600, 600, '#ffe7a8', 0.2);
    phone(540, 640, 1.3 * lerp(0.92, 1, easeOut(t / 0.5)), () => appPrayerScreen('Maya', 'Night', PRAYER, VERSE, 'Psalm 4:8', t - 0.6));
  } },
  { ids: ['s2'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    sky('#f6e6c8', '#efd6b0');
    phone(540, 650, 1.25, () => appHomeScreen('Maya', 12, [true, true, false], 'The Lord is my shepherd; I shall lack nothing.', 'Psalm 23:1'));
    ['Morning', 'Midday', 'Night'].forEach((l, i) => { const p = clamp((t - 3.0 - i * 0.6) / 0.4); if (p > 0) withAlpha(p, () => at(i === 1 ? 900 : 180, 470 + i * 150, lerp(0.8, 1, back(p)), () => { rr(-100, -40, 200, 80, 40); shape(i === 2 ? BRAND.gold : '#fffaf1', 4); text(l, 0, 2, { size: 38, weight: 700, color: BRAND.navy }); })); });
  } },
  { ids: ['s3'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    sky('#1c2f52', '#2E5A8E'); for (const s of STARS) circle(s.x, s.y, s.r, '#fff8e0', 0);
    const z = ease(clamp(t / 1.2));
    ctx.save(); ctx.translate(540, 640); ctx.scale(lerp(1.3, 1.45, z), lerp(1.3, 1.45, z)); ctx.translate(0, lerp(0, 30, z));
    phone(0, 0, 1, () => { appPrayerScreen('Maya', 'Night', PRAYER, VERSE, 'Psalm 4:8', 99); const g = clamp((t - 1.0) / 0.6); if (g > 0) { const vy = 162 + _wrap(PRAYER, 252, '500 15px "DM Sans"').length * 25 + 12; rr(12, vy - 16, 268, 100, 12); ctx.lineWidth = 3; ctx.strokeStyle = rgba(BRAND.gold, g); ctx.stroke(); } });
    ctx.restore();
    sparkles(760, 560, 200, 200, T, 5, 3, '#ffd36e', 22 * clamp((t - 1.2) / 0.6));
  } },
  { ids: ['s4'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    sky('#f6e6c8', '#efd6b0');
    const kids = [['Josh', 'Morning', -0.08, 250], ['Maya', 'Night', 0, 540], ['Ruby', 'Midday', 0.08, 830]];
    const txt = (n, slot) => slot === 'Night' ? PRAYER : PRAYER2(n, slot);
    kids.forEach(([n, slot, rot, x], i) => { const p = clamp((t - 0.3 - i * 0.5) / 0.5); if (p > 0) withAlpha(p, () =>
      phone(x, 660 - (i === 1 ? 30 : 0), 0.85 * lerp(0.9, 1, back(p)), () => appPrayerScreen(n, slot, txt(n, slot), VERSE, 'Psalm 4:8', 99), { tilt: rot })); });
  } },
  { ids: ['pray'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    room(T, 0.3); bedScene(T, { phoneA: 1, glowA: 0.6 * clamp(t / 1.5) });
    glow(460, 820, 260, '#ffe2a0', 0.35 * clamp(t / 1.5));
  } },
  { ids: ['moment'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    room(T, 0.36); bedScene(T, { sleeping: true, phoneA: 0.3, eyesClosed: true, glowA: 0.7 });
    zzz(600, 790, T);
    const p = clamp((t - 0.8) / 0.6);
    if (p > 0) withAlpha(p, () => { rr(460, 600, 200, 70, 35); shape('#fffaf1', 4, BRAND.gold); text('Maya', 560, 637, { size: 40, weight: 600, family: 'Lora', italic: true, color: BRAND.navy }); });
    heart(700, 640, 0.5 * easeOut((t - 1.6) / 0.5), BRAND.coral);
  } },
  { ids: ['morning'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    room(T, 0.05, 'dawn'); glow(820, 330, 420, '#ffe2a0', 0.4);
    bedScene(T, { phoneA: 1, glowA: 0.3 });
    const p = clamp((t - 0.8) / 0.5);
    if (p > 0) withAlpha(p, () => { rr(400, 590, 320, 70, 35); shape('#fffaf1', 4, BRAND.gold); text('Morning prayer', 560, 627, { size: 36, weight: 700, color: BRAND.navy }); });
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
