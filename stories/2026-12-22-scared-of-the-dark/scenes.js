// A Prayer for When They're Scared of the Dark — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const MUM = { ...MOM, skin: SKIN[3], hair: '#241a15', hairStyle: 'curly', body: '#c98bb0', legs: '#4b4668' };
const KID = { ...BOY, skin: SKIN[3], hair: '#1f1713', hairStyle: 'short' };
const BLANKET = '#7fa6d6';

// doorway on the left wall; open 0..1 lets warm landing light in
function doorway(open, T) {
  const x = 150, w = 170, top = FLOOR - 400;
  rect(x - 14, top - 14, w + 28, 414, '#a77a58', 4);
  ctx.save(); ctx.beginPath(); ctx.rect(x, top, w, 400); ctx.clip();
  ctx.fillStyle = '#2a2838'; ctx.fillRect(x, top, w, 400);
  const lw = w * open; const g = ctx.createLinearGradient(x, 0, x + lw, 0); g.addColorStop(0, '#ffe2a0'); g.addColorStop(1, '#ffc96a');
  ctx.fillStyle = g; ctx.fillRect(x + w - lw, top, lw, 400);
  ctx.restore();
  // door panel swung inwards (drawn as a narrowing slab)
  const pw = w * (1 - open) + 18; rr(x, top, pw, 400, 4); shape('#c79c74', 4); circle(x + pw - 22, top + 210, 7, BRAND.gold, 3);
  if (open > 0) { // light spilling across the floor
    ctx.save(); ctx.globalAlpha = 0.35 * open; poly([[x + w - w * open, FLOOR], [x + w, FLOOR], [x + w + 380 * open, FLOOR + 180], [x + w - w * open + 120, FLOOR + 180]], '#ffd98a', 0); ctx.restore();
    glow(x + w, FLOOR - 200, 260, '#ffd58a', 0.25 * open);
  }
}
function room(T, { dark = 0.34, open = 0.15, winGlow = 0 } = {}) {
  wall('#c9c6e0', FLOOR, '#8c7262');
  windowFrame(650, 150, 250, 360, 'night', T, true);
  rect(860, FLOOR - 120, 120, 120, '#e3a75a', 4); toyBlocks && toyBlocks(900, FLOOR - 120);
  ctx.fillStyle = rgba('#14203a', dark); ctx.fillRect(-200, -200, W + 400, PH + 400);
  if (winGlow > 0) { glow(775, 330, 520, '#fff0c4', 0.5 * winGlow); ctx.save(); ctx.globalAlpha = winGlow; lightRays(775, 330, 700, T, 7); ctx.restore(); }
  doorway(open, T);
}
// awake child's eyes (bedWithChild draws none when awake). x,y = bed origin as passed to bedWithChild.
function awakeEyes(bx, by, look = 0) {
  const hx = bx + 90, hy = by - 132, k = KID.s / 0.72 * 0.9;
  ctx.save(); ctx.translate(hx, hy); ctx.scale(k, k);
  circle(4 + look, 2, 4.5, INK, 0); circle(20 + look, -1, 4.5, INK, 0);
  ctx.restore();
}
function shadowShape(T, a) { // a coat on a hook throwing a tall wobbly shadow
  if (a <= 0) return; const w = Math.sin(T * 1.7) * 10;
  ctx.save(); ctx.globalAlpha = a * 0.55; ctx.fillStyle = '#0d1426';
  ctx.beginPath(); ctx.moveTo(930, 420); ctx.quadraticCurveTo(1010 + w, 480, 1000 + w, 650); ctx.quadraticCurveTo(1030 + w, 800, 980, 860);
  ctx.lineTo(860, 860); ctx.quadraticCurveTo(820 - w, 760, 850 - w, 640); ctx.quadraticCurveTo(830 - w, 480, 930, 420); ctx.fill();
  ctx.beginPath(); ctx.arc(930, 400, 42 + w * 0.3, 0, 7); ctx.fill(); ctx.restore();
}
function prayerCard(t, T) {
  sky('#1c2f52', '#2E5A8E'); for (const s of STARS) circle(s.x, s.y, s.r, '#fff8e0', 0);
  glow(540, 560, 700, '#ffe7a8', 0.18);
  const x = 90, y = 125, w = 900, h = 990;
  rr(x, y, w, h, 34); shape('#fffaf1', 4); rect(x + 46, y + 160, 6, h - 220, BRAND.gold, 0);
  text('A PRAYER FOR WHEN THEY\u2019RE', 540, y + 62, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' });
  text('SCARED OF THE DARK', 540, y + 104, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' });
  const L = [
    ['p1', ['Father, thank You that the dark', 'is not dark to You.']],
    ['p2', ['You see this room as clearly', 'as the brightest morning.']],
    ['p3', ['Watch over my child tonight.', 'Stand guard at the door.']],
    ['p4', ['When fear creeps in, remind', 'them You are right here.']],
    ['p5', ['Quiet every worry. Give', 'them peace, and sweet sleep.']],
    ['p6', ['And let them wake up knowing', 'they are safe and loved.']],
    ['p7', ['In Jesus\u2019 name, Amen.']],
  ];
  let yy = y + 190;
  L.forEach(([id, lines]) => {
    const a = clamp((since(id) + 0.2) / 0.6), cur = since(id) >= 0 && (id === 'p7' || since(L[L.findIndex(l => l[0] === id) + 1][0]) < 0);
    lines.forEach((ln, i) => text(ln, 560, yy + i * 47, { size: 40, weight: id === 'p7' ? 700 : 400, family: 'Lora', italic: id !== 'p7', color: cur ? BRAND.navy : INK, alpha: id === 'p1' || id === 'p2' || id === 'p3' ? 1 : a }));
    yy += lines.length * 47 + 22;
  });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.2, cx: 560, cy: 740, draw(t, T) {
    room(T, { open: 0.12 });
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: BLANKET, sleeping: false });
    awakeEyes(430, FLOOR, Math.sin(T * 1.3) * 3);
    glow(520, 860, 200, '#ffe7a8', 0.15);
  } },
  { ids: ['call', 'shadow'], zoom: 1.25, cx: 560, cy: 760, draw(t, T) {
    const sh = clamp(since('shadow') / 0.8);
    room(T, { open: 0.12, dark: 0.34 + sh * 0.12 });
    shadowShape(T, sh);
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: BLANKET, sleeping: false });
    awakeEyes(430, FLOOR, sh > 0 ? 5 : -3);
    const b = easeOut((since('call') - 1.3) / 0.4) * (1 - clamp((since('shadow') - 0.2) / 0.4));
    if (b > 0) withAlpha(b, () => speechBubble(620, 620, 'Mum? Leave the door open?', { size: 36 }));
    if (sh > 0) { worryScribble(560, 700, T, sh * 0.8); questionMark(930, 560, T, sh * 0.6, '#9fb0d6'); }
  } },
  { ids: ['sit'], zoom: 1.25, cx: 520, cy: 760, draw(t, T) {
    const op = lerp(0.12, 0.9, ease(t / 0.8));
    room(T, { open: op, dark: 0.38 });
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: BLANKET, sleeping: false });
    awakeEyes(430, FLOOR, -4);
    const w = clamp((t - 0.6) / 1.4), sat = t > 2.1;
    person({ ...MUM, x: lerp(220, 345, ease(w)), y: FLOOR, dir: 1, pose: sat ? 'sit' : (w > 0 && w < 1 ? 'walk' : 'stand'), sitH: 40, phase: T * 5,
      armF: sat ? lerp(0.3, 1.25, ease((t - 2.2) / 0.6)) : undefined, armB: sat ? 0.3 : undefined, tilt: sat ? 0.2 : 0 });
  } },
  { ids: ['p1', 'p2', 'p3'], zoom: 1.3, cx: 560, cy: 720, draw(t, T) {
    const wg = clamp((since('p1') - 0.5) / 2.5), dg = clamp(since('p3') / 1.5);
    room(T, { open: 0.9, dark: lerp(0.38, 0.18, wg), winGlow: wg });
    if (dg > 0) { glow(235, FLOOR - 200, 320, '#fff3c4', 0.6 * dg); sparkles(235, FLOOR - 220, 160, 360, T, 8, 3, '#ffe28a', 22 * dg); }
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: BLANKET, sleeping: false, glowA: 0.4 + 0.4 * wg });
    awakeEyes(430, FLOOR, 2);
    person({ ...MUM, x: 345, y: FLOOR, dir: 1, pose: 'sit', sitH: 40, armF: 1.3, armB: 0.3, tilt: 0.28, closedEyes: true, chestGlow: 0.5 });
  } },
  { ids: ['p4', 'p5', 'p6', 'p7'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) { prayerCard(t, T); } },
  { ids: ['why', 'verse'], from: { zoom: 1.3, cx: 540, cy: 760 }, to: { zoom: 1.0, cx: 540, cy: 590 }, moveDur: 2.6, draw(t, T) {
    nightSky(T); moon(840, 180, 60, '#1a2e50');
    hill([[0, 900], [400, 860], [800, 890], [1080, 850]], '#2d4a6e');
    ground(980, '#27405f', '#1d3350');
    house(300, 990, 480, 360, { lit: 1, smoke: false, T, roof: '#5a3a4e', wall: '#d9cfe2' });
    glow(540, 820, 300, '#ffd98a', 0.3);
    if (since('verse') > -0.2) verseCard(['He who keeps Israel', 'will neither slumber', 'nor sleep.'], 'Psalm 121:4 \u00b7 WEB', since('verse') + 0.2, { y: 150 });
  } },
  { ids: ['action'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    room(T, { open: 0.55, dark: 0.3 });
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: BLANKET, sleeping: true, glowA: 0.6 });
    zzz(600, 800, T);
    const w = clamp(t / 1.6);
    person({ ...MUM, x: lerp(345, 250, ease(w)), y: FLOOR, dir: -1, pose: w < 1 ? 'walk' : 'stand', phase: T * 5, tilt: w >= 1 ? -0.12 : 0 });
    if (w >= 1) heart(330, 620, 0.6 * easeOut((t - 1.7) / 0.5), BRAND.coral);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
