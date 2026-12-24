// The Night Jesus Was Born — Christmas Eve bedtime story. Panel is 1080 x 1180.
const FLOOR = 990;
const MARY = { ...MOM, skin: SKIN[2], hair: '#2a1d16', hairStyle: 'long', body: '#5b7fb8', legs: '#5b7fb8', dress: true };
const JOSEPH = { ...DAD, skin: SKIN[2], hair: '#2a1d16', body: '#8b6a4a', legs: '#6e5440', beard: true };
const SHEP1 = { ...GRANDPA, skin: SKIN[3], hair: '#d8d2c8', body: '#a0825e', legs: '#7a6448' };
const SHEP2 = { ...DAD, skin: SKIN[3], hair: '#241a15', body: '#7c8a5a', legs: '#5e6844', beard: true };
const SHEP3 = { ...TEEN, skin: SKIN[2], hair: '#241a15', body: '#b59a6e', legs: '#7a6448' };
const ANGEL = { ...TEEN_GIRL, skin: SKIN[1], hair: '#f2d58f', hairStyle: 'long', body: '#fffaf1', legs: '#fffaf1', dress: true, s: 1.1 };
const KIDB = { ...GIRL, skin: SKIN[2], hair: '#2a1d16' };

function star(x, y, T, s = 1) {
  glow(x, y, 260 * s, '#fff2c0', 0.5); ctx.save(); ctx.globalAlpha *= 0.4 + 0.1 * Math.sin(T * 2);
  poly([[x - 6, y], [x + 6, y], [x + 2, y + 420 * s], [x - 2, y + 420 * s]], '#fff2c0', 0); ctx.restore();
  sparkle(x, y, 46 * s * (1 + 0.08 * Math.sin(T * 3)), '#fff6d0'); sparkle(x, y, 22 * s, '#ffffff');
}
function nightHills(T) {
  nightSky(T, '#101f3d', '#2a4a78');
  hill([[0, 860], [300, 800], [650, 850], [1080, 790]], '#2a4365');
  ground(FLOOR, '#24395a', '#1b2d48');
}
function town(x, y, s, lit = 1) { // little flat-roofed houses of Bethlehem
  at(x, y, s, () => {
    [[0, 160, 120], [130, 200, 150], [300, 140, 110], [420, 180, 130]].forEach(([dx, h, w]) => {
      rect(dx, -h, w, h, '#d9c7a6', 4); rect(dx - 6, -h - 12, w + 12, 14, '#bfa784', 4);
      rr(dx + w / 2 - 18, -h + 40, 36, 40, [18, 18, 0, 0]); shape(mixc('#6b5a48', '#ffd773', lit), 3);
    });
  });
}
function stable(x, y, T, inside = false) {
  if (!inside) {
    rect(x - 200, y - 260, 400, 260, '#6e4a32', 5);
    poly([[x - 240, y - 250], [x + 240, y - 250], [x + 160, y - 330], [x - 160, y - 330]], '#8a5a3c');
    rect(x - 120, y - 190, 240, 190, '#3a2618', 4); glow(x, y - 90, 200, '#ffd98a', 0.5);
    return;
  }
  wall('#5c3f2c', FLOOR, '#c9a464');
  for (let i = 0; i < 6; i++) rect(i * 200 - 20, 0, 22, FLOOR, '#4b3222', 0);
  rect(-50, 90, 1180, 30, '#4b3222', 0);
  for (let i = 0; i < 14; i++) line(i * 80, FLOOR + 4, i * 80 + 30, FLOOR - 16, 4, '#e3c37a');
}
function manger(x, y, baby = 1, glowA = 0.6) {
  if (glowA > 0) glow(x, y - 70, 240, '#ffe2a0', glowA);
  line(x - 90, y, x - 60, y - 90, 8, '#7a5238'); line(x + 90, y, x + 60, y - 90, 8, '#7a5238');
  line(x - 90, y - 90, x + 90, y, 8, '#7a5238'); line(x + 90, y - 90, x - 90, y, 8, '#7a5238');
  poly([[x - 110, y - 130], [x + 110, y - 130], [x + 80, y - 70], [x - 80, y - 70]], '#a0703f');
  for (let i = 0; i < 8; i++) line(x - 100 + i * 28, y - 128, x - 90 + i * 28, y - 150, 4, '#e3c37a');
  if (baby > 0) withAlpha(baby, () => {
    ellipse(x + 10, y - 148, 66, 26, '#f6efe2');
    for (let i = 0; i < 3; i++) line(x - 20 + i * 22, y - 170, x - 8 + i * 22, y - 126, 2.5, '#d9cdb8');
    circle(x - 58, y - 156, 24, SKIN[2]); ctx.beginPath(); ctx.arc(x - 52, y - 154, 5, 0.2, Math.PI - 0.2); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  });
}
function sheep(x, y, s = 1, dir = 1, T = 0) {
  at(x, y, s, () => { ctx.scale(dir, 1);
    line(-30, -10, -30, 30, 8); line(30, -10, 30, 30, 8);
    for (const [dx, dy, r] of [[-34, -36, 30], [0, -48, 34], [34, -36, 30], [-14, -20, 30], [20, -20, 30]]) circle(dx, dy, r, '#f4efe6', 4);
    ellipse(64, -50 + Math.sin(T * 1.5) * 2, 20, 26, '#4a3a30', 4);
  });
}
function angel(x, y, T, a = 1, s = 1) {
  if (a <= 0) return;
  withAlpha(a, () => at(x, y, s, () => {
    glow(0, -200, 420, '#fff2c0', 0.7); lightRays(0, -220, 700, T, 9, '#fff6d6');
    const f = Math.sin(T * 2.4) * 0.12;
    ctx.save(); ctx.rotate(-0.5 - f); ellipse(-80, -230, 120, 46, '#ffffff', 4); ctx.restore();
    ctx.save(); ctx.rotate(0.5 + f); ellipse(80, -230, 120, 46, '#ffffff', 4); ctx.restore();
    person({ ...ANGEL, x: 0, y: Math.sin(T * 1.6) * 8, dir: 1, armF: 1.35, armB: 1.15 });
  }));
}
function campfire(x, y, T) { glow(x, y - 30, 200, '#ffb347', 0.6); line(x - 40, y, x + 40, y - 10, 10, '#6e4a32'); line(x + 40, y, x - 40, y - 10, 10, '#6e4a32');
  const f = Math.sin(T * 9) * 5; poly([[x - 26, y - 8], [x + 26, y - 8], [x + f, y - 70]], '#ffb347', 0); poly([[x - 12, y - 8], [x + 12, y - 8], [x - f, y - 44]], '#ffe28a', 0); }
function kidsRoom(T, dim = 0.3) {
  wall('#c9c6e0', FLOOR, '#8c7262');
  windowFrame(660, 150, 260, 340, 'night', T, true); glow(790, 250, 120, '#fff2c0', 0.5); sparkle(790, 250, 26, '#fff6d0');
  rect(120, 430, 300, 16, '#8a5a3c'); // shelf with a little nativity
  at(270, 430, 0.32, () => { rect(-200, -260, 400, 260, '#6e4a32', 6); poly([[-240, -250], [240, -250], [160, -330], [-160, -330]], '#8a5a3c'); glow(0, -90, 160, '#ffd98a', 0.6); });
  ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400);
}

window.SCENES = [
  { ids: ['q'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    nightHills(T); star(760, 260, T);
    town(80, 860, 0.9, 1); stable(760, 860, T);
  } },
  { ids: ['s1'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    nightHills(T); star(860, 240, T, 0.7);
    town(620, 860, 0.75, 1);
    const w = clamp(t / 6);
    person({ ...JOSEPH, x: lerp(120, 400, w), y: FLOOR, dir: 1, pose: 'walk', phase: T * 5, armF: 0.4, hold() { line(0, 0, 10, -220, 7, '#6e4a32'); } });
    person({ ...MARY, x: lerp(20, 300, w), y: FLOOR, dir: 1, pose: 'walk', phase: T * 4.6 });
  } },
  { ids: ['s2'], zoom: 1.2, cx: 560, cy: 740, draw(t, T) {
    nightHills(T);
    town(330, FLOOR, 1.25, 1);
    person({ ...JOSEPH, x: 300, y: FLOOR, dir: 1, pose: 'stand', tilt: 0.25 });
    person({ ...MARY, x: 200, y: FLOOR, dir: 1, pose: 'stand', tilt: 0.12 });
  } },
  { ids: ['s3', 's4'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    stable(540, FLOOR, T, true);
    const b = clamp((since('s3') - 1.2) / 1.2);
    glow(540, 400, 500, '#fff2c0', 0.25 * b); ctx.save(); ctx.globalAlpha *= b; lightRays(560, 40, 900, T, 7, '#fff2c0'); ctx.restore();
    sheep(860, FLOOR - 30, 1, -1, T);
    manger(560, FLOOR, clamp((since('s4') - 0.6) / 0.8), 0.3 + 0.5 * b);
    person({ ...MARY, x: 400, y: FLOOR, dir: 1, pose: 'kneel', armF: since('s4') > 0.3 && since('s4') < 2.2 ? 1.5 : 0.9, armB: 0.7, tilt: 0.25, chestGlow: 0.4 * b });
    person({ ...JOSEPH, x: 720, y: FLOOR, dir: -1, pose: 'stand', tilt: 0.2, armF: 0.4 });
  } },
  { ids: ['s5'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    nightHills(T); moon(860, 220, 50, '#152645');
    campfire(540, FLOOR, T);
    person({ ...SHEP1, x: 380, y: FLOOR, dir: 1, pose: 'sit', sitH: 50, hold() { line(0, 0, 0, -200, 7, '#6e4a32'); } });
    person({ ...SHEP2, x: 700, y: FLOOR, dir: -1, pose: 'sit', sitH: 50 });
    sheep(180, FLOOR - 10, 0.9, 1, T); sheep(860, FLOOR - 20, 0.8, -1, T); sheep(980, FLOOR - 40, 0.7, -1, T + 1);
  } },
  { ids: ['s6', 's7'], zoom: 1.1, cx: 540, cy: 680, draw(t, T) {
    const a = clamp(since('s6') / 1.4);
    nightHills(T);
    ctx.fillStyle = rgba('#fff6d6', 0.25 * a); ctx.fillRect(-200, -200, W + 400, PH + 400);
    campfire(540, FLOOR, T);
    angel(540, 560, T, a, 0.9);
    const scared = since('s7') > 0 && since('s7') < 2.5;
    person({ ...SHEP1, x: 300, y: FLOOR, dir: 1, pose: a > 0.5 ? 'kneel' : 'sit', sitH: 50, lean: scared ? -0.2 : 0, armF: scared ? 1.5 : 1.0 });
    person({ ...SHEP2, x: 790, y: FLOOR, dir: -1, pose: a > 0.5 ? 'kneel' : 'sit', sitH: 50, lean: scared ? -0.2 : 0, armF: scared ? 1.5 : 1.0 });
    sheep(140, FLOOR - 10, 0.8, 1, T); sheep(950, FLOOR - 20, 0.8, -1, T);
  } },
  { ids: ['v1', 'v2'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    nightHills(T);
    ctx.fillStyle = rgba('#fff6d6', 0.25); ctx.fillRect(-200, -200, W + 400, PH + 400);
    angel(540, 1000, T, 1, 0.7);
    if (since('v2') < 0) verseCard(['\u201cDon\u2019t be afraid, for', 'behold, I bring you good', 'news of great joy\u2026'], 'Luke 2:10 \u00b7 WEB', since('v1') + 0.2, { y: 190 });
    else verseCard(['For there is born to you', 'today, in David\u2019s city,', 'a Savior, who is', 'Christ the Lord.\u201d'], 'Luke 2:11 \u00b7 WEB', since('v2'), { y: 190 });
  } },
  { ids: ['s8'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    nightHills(T);
    ctx.fillStyle = rgba('#fff6d6', 0.2); ctx.fillRect(-200, -200, W + 400, PH + 400);
    const P = [[180, 380], [380, 300], [560, 420], [740, 290], [920, 400], [300, 560], [820, 560]];
    P.forEach(([x, y], i) => angel(x, y + 200, T + i, clamp((t - i * 0.25) / 0.6), 0.42));
    person({ ...SHEP1, x: 380, y: FLOOR, dir: 1, pose: 'stand', tilt: -0.3, armF: 1.6 });
    person({ ...SHEP3, x: 620, y: FLOOR, dir: -1, pose: 'stand', tilt: -0.3, armF: 1.7, armB: 1.4 });
    sheep(820, FLOOR - 10, 0.8, -1, T);
  } },
  { ids: ['s9'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    nightHills(T); star(780, 240, T, 0.8);
    stable(780, FLOOR, T);
    const w = clamp(t / 4.5);
    person({ ...SHEP1, x: lerp(60, 440, w), y: FLOOR, dir: 1, pose: w < 1 ? 'walk' : 'stand', phase: T * 6, hold() { line(0, 0, 0, -200, 7, '#6e4a32'); } });
    person({ ...SHEP2, x: lerp(-90, 300, w), y: FLOOR, dir: 1, pose: w < 1 ? 'run' : 'stand', phase: T * 9 });
    person({ ...SHEP3, x: lerp(-230, 160, w), y: FLOOR, dir: 1, pose: w < 1 ? 'run' : 'stand', phase: T * 9 + 1 });
  } },
  { ids: ['mean'], zoom: 1.1, cx: 540, cy: 690, draw(t, T) {
    stable(540, FLOOR, T, true);
    glow(540, 400, 520, '#fff2c0', 0.3); lightRays(560, 40, 900, T, 7, '#fff2c0');
    manger(540, FLOOR, 1, 0.9);
    person({ ...MARY, x: 380, y: FLOOR, dir: 1, pose: 'kneel', tilt: 0.25, chestGlow: 0.5 });
    person({ ...JOSEPH, x: 700, y: FLOOR, dir: -1, pose: 'stand', tilt: 0.2 });
    person({ ...SHEP1, x: 860, y: FLOOR, dir: -1, pose: 'kneel', closedEyes: true });
    person({ ...SHEP3, x: 200, y: FLOOR, dir: 1, pose: 'kneel', closedEyes: true });
    heart(540, 620, 0.7 * easeOut((t - 2) / 0.6), BRAND.coral);
  } },
  { ids: ['p1', 'p2', 'night'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    const n = clamp(since('night') / 0.8);
    kidsRoom(T, 0.3 + 0.08 * n);
    bedWithChild(440, FLOOR, 540, { child: KIDB, blanket: '#c96a6a', sleeping: n > 0.5, glowA: 0.6 });
    if (n <= 0.5) { const hx = 530, hy = FLOOR - 132; ctx.beginPath(); ctx.arc(hx + 10, hy + 6, 7, 0.2, Math.PI - 0.2); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
    person({ ...MARY, body: '#6fa36f', legs: '#4b4668', x: 350, y: FLOOR, dir: 1, pose: n > 0.5 ? 'stand' : 'pray', closedEyes: true, chestGlow: 0.4 });
    if (n > 0) zzz(640, 800, T);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
