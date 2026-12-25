// A Christmas Prayer for Your Children — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const MUMC = { ...MOM, skin: SKIN[1], hair: '#3b2a20', hairStyle: 'bun', body: '#b34a4a', legs: '#3d3a4e' };
const DADC = { ...DAD, skin: SKIN[1], hair: '#5a3a2a', body: '#2f6b55', legs: '#3d3a40' };
const KID1 = { ...GIRL, skin: SKIN[1], hair: '#5a3a2a', body: '#e9b949', legs: '#5b6e8f' };
const KID2 = { ...BOY, skin: SKIN[1], hair: '#5a3a2a', body: '#7b9fd6', legs: '#4d5a63', s: 0.62 };

function xmasTree(x, y, T, s = 1) {
  at(x, y, s, () => {
    rect(-14, -40, 28, 40, '#6d4a35'); rect(-50, -14, 100, 30, '#b34a4a', 4);
    poly([[-150, -40], [150, -40], [0, -230]], '#3f7a55'); poly([[-120, -170], [120, -170], [0, -340]], '#3f7a55'); poly([[-90, -290], [90, -290], [0, -440]], '#3f7a55');
    const B = [[-80, -70, '#e0484f'], [60, -90, '#f2c14e'], [-20, -140, '#7bb3e0'], [70, -200, '#e0484f'], [-60, -220, '#f2c14e'], [10, -270, '#e98aa6'], [-30, -340, '#7bb3e0'], [40, -360, '#e0484f']];
    B.forEach(([bx, by, c], i) => { circle(bx, by, 14, c, 3); glow(bx, by, 40, '#ffe7a8', 0.25 + 0.2 * Math.sin(T * 3 + i)); });
    glow(0, -450, 120, '#fff2c0', 0.6); sparkle(0, -450, 36, '#ffd36e');
  });
}
function present(x, y, w, h, col, rib = '#f2c14e') { rect(x - w / 2, y - h, w, h, col, 4); rect(x - 6, y - h, 12, h, rib, 0); rect(x - w / 2, y - h / 2 - 6, w, 12, rib, 0); ellipse(x - 14, y - h - 8, 14, 9, rib, 3); ellipse(x + 14, y - h - 8, 14, 9, rib, 3); }
function paperBits() { const r = rng(9); for (let i = 0; i < 14; i++) { const x = 80 + r() * 920, y = FLOOR + 10 + r() * 60; ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 3); rr(-20, -10, 40, 20, 4); shape(['#e0484f', '#f2c14e', '#7bb3e0', '#ffffff'][i % 4], 3); ctx.restore(); } }
function lounge(T, dim = 0.15) {
  wall('#efdcc2', FLOOR, '#a8785a');
  windowFrame(470, 160, 220, 300, 'night', T, true);
  for (let i = 0; i < 9; i++) circle(130 + i * 105, 120 + Math.sin(i) * 12, 9, ['#e0484f', '#f2c14e', '#7bb3e0'][i % 3], 2); // fairy lights
  line(80, 110, 1000, 110, 2, '#6b5a48');
  xmasTree(880, FLOOR, T, 1.0);
  present(760, FLOOR, 90, 70, '#7bb3e0'); present(980, FLOOR, 80, 90, '#e0484f', '#ffffff');
  paperBits();
  if (dim > 0) { ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400); }
  glow(880, FLOOR - 250, 380, '#ffd98a', 0.25);
}
function family(T, { pray = false, glowA = 0, sleepy = 0 } = {}) {
  sofa(110, FLOOR, 520, '#6f8fc7');
  const ce = pray || sleepy > 0.5;
  person({ ...DADC, x: 165, y: FLOOR, dir: 1, pose: 'sit', sitH: 172, closedEyes: pray, armF: pray ? 0.9 : 0.7, armB: 0.6, tilt: 0.1, chestGlow: glowA * 0.5 });
  person({ ...KID2, x: 305, y: FLOOR - 40, dir: 1, pose: 'sit', sitH: 140, closedEyes: ce, tilt: sleepy * 0.35, armF: pray ? 1.0 : 0.5 });
  person({ ...KID1, x: 415, y: FLOOR - 40, dir: 1, pose: 'sit', sitH: 140, closedEyes: ce, tilt: sleepy * 0.3, armF: pray ? 1.0 : 0.6 });
  person({ ...MUMC, x: 575, y: FLOOR, dir: -1, pose: 'sit', sitH: 172, closedEyes: pray, armF: pray ? 1.0 : 0.7, armB: 0.6, tilt: -0.1, chestGlow: glowA * 0.5 });
}
function prayerCard(t, T) {
  sky('#4a1e2a', '#7a2f3c'); const r = rng(3); for (let i = 0; i < 40; i++) sparkle(r() * W, r() * PH, 6 + r() * 10 * (0.5 + 0.5 * Math.sin(T * 2 + i)), '#ffe7a8');
  glow(540, 560, 700, '#ffe7a8', 0.18);
  const x = 90, y = 170, w = 900, h = 900;
  rr(x, y, w, h, 34); shape('#fffaf1', 4); rect(x + 46, y + 150, 6, h - 200, BRAND.gold, 0);
  text('A CHRISTMAS PRAYER', 540, y + 62, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' });
  text('FOR YOUR CHILDREN', 540, y + 102, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' });
  const L = [
    ['p1', ['Father, thank You for Christmas,', 'and for Jesus, Your greatest gift.']],
    ['p2', ['Thank You for every laugh today,', 'and everyone around our table.']],
    ['p3', ['As the presents are put away,', 'let the joy stay in our hearts.']],
    ['p4', ['Help my children know', 'that Jesus came for them.']],
    ['p5', ['Fill our home with Your peace,', 'this year and every year.']],
    ['p6', ['In Jesus\u2019 name, Amen.']],
  ];
  let yy = y + 180;
  L.forEach(([id, lines], k) => {
    const a = clamp((since(id) + 0.2) / 0.6), nx = L[k + 1], cur = since(id) >= 0 && (!nx || since(nx[0]) < 0);
    lines.forEach((ln, i) => text(ln, 560, yy + i * 47, { size: 38, weight: id === 'p6' ? 700 : 400, family: 'Lora', italic: id !== 'p6', color: cur ? BRAND.navy : INK, alpha: k < 3 ? 1 : a }));
    yy += lines.length * 47 + 24;
  });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) { lounge(T, 0.1); family(T, { sleepy: 0.3 }); } },
  { ids: ['sc1', 'sc2'], zoom: 1.2, cx: 480, cy: 740, draw(t, T) {
    const g = clamp(since('sc2') / 1.5);
    lounge(T, 0.15);
    family(T, { sleepy: lerp(0.7, 0.2, g) });
    if (g > 0) glow(360, FLOOR - 260, 320, '#ffe2a0', 0.4 * g);
  } },
  { ids: ['p1', 'p2', 'p3'], zoom: 1.15, cx: 520, cy: 720, draw(t, T) {
    const g = clamp(since('p1') / 2.5);
    lounge(T, 0.2 - 0.1 * g);
    glow(360, FLOOR - 260, 380, '#ffe2a0', 0.5 * g); ctx.save(); ctx.globalAlpha *= g; lightRays(360, FLOOR - 700, 700, T, 7); ctx.restore();
    family(T, { pray: true, glowA: g });
    sparkles(360, FLOOR - 420, 500, 200, T, 7, 5, '#ffd36e', 20 * g);
  } },
  { ids: ['p4', 'p5', 'p6'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) { prayerCard(t, T); } },
  { ids: ['verse'], from: { zoom: 1.3, cx: 540, cy: 780 }, to: { zoom: 1.0, cx: 540, cy: 590 }, moveDur: 2.6, draw(t, T) {
    nightSky(T); moon(860, 180, 55, '#1a2e50');
    ground(960, '#e9eef5', '#cfd8e6');
    house(300, 960, 480, 360, { lit: 1, smoke: true, T, roof: '#8a3a3a', wall: '#f2e6d2' });
    pine(140, 960, 0.9, '#3f6b55'); pine(960, 960, 0.8, '#3f6b55');
    const r = rng(11); for (let i = 0; i < 50; i++) { const x = r() * W, sp = 40 + r() * 40, y = ((T * sp + r() * PH) % PH); circle(x, y, 3 + r() * 3, '#ffffff', 0); }
    glow(540, 820, 300, '#ffd98a', 0.3);
    verseCard(['Now thanks be to God', 'for his unspeakable gift!'], '2 Corinthians 9:15 \u00b7 WEB', t + 0.2, { y: 200 });
  } },
  { ids: ['action'], zoom: 1.2, cx: 480, cy: 740, draw(t, T) {
    lounge(T, 0.25);
    sofa(110, FLOOR, 520, '#6f8fc7');
    person({ ...KID2, x: 260, y: FLOOR - 40, dir: 1, pose: 'sit', sitH: 140, closedEyes: true, tilt: 0.5 });
    person({ ...KID1, x: 370, y: FLOOR - 40, dir: 1, pose: 'sit', sitH: 140, closedEyes: true, tilt: 0.4 });
    person({ ...MUMC, x: 640, y: FLOOR, dir: -1, pose: 'stand', closedEyes: true, armF: 1.2, chestGlow: 0.4 });
    zzz(420, 680, T);
    heart(520, 560, 0.6 * easeOut((t - 1.2) / 0.5), BRAND.coral);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
