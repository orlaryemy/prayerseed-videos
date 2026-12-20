// The Gift He Kept — scenes. Panel is 1080 x 1180. t = seconds into the scene, T = absolute time.
const FLOOR = 1000;
const SK = SKIN[3];
const DADX = { ...DAD, skin: SK, body: '#3f7a5e' };
const MUMX = { ...MOM, skin: SK, hairStyle: 'curly', hair: '#2a2221', body: '#b8495a' };
const SAM = { ...BOY, skin: SK, body: '#c8434f', hairStyle: 'curly', hair: '#2a2221' };
const SAM_TEEN = { ...TEEN, skin: SK, body: '#3e5f8a', hairStyle: 'curly', hair: '#2a2221' };

function snowWindow(x, y, w, h, T) {
  ctx.save(); rr(x, y, w, h, 10); ctx.clip();
  sky('#cfdbe6', '#eef1f2');
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x + w * 0.4, y + h + 20, w * 0.9, h * 0.28, 0, 0, 7); ctx.fill();
  pine(x + w * 0.78, y + h * 0.9, 0.45, '#5f8a74');
  const r = rng(7); for (let i = 0; i < 40; i++) { const sx = x + r() * w, sp = 30 + r() * 40; const sy = y + ((T * sp + r() * h) % h); circle(sx + Math.sin(T + i) * 6, sy, 2 + r() * 3, '#ffffff', 0); }
  ctx.restore(); rr(x, y, w, h, 10); shape(null, 7); line(x + w / 2, y, x + w / 2, y + h, 6); line(x, y + h / 2, x + w, y + h / 2, 6);
  rect(x - 20, y + h, w + 40, 20, '#a77a58');
}
function xmasTree(x, y, s, T, lit = 1) {
  pine(x, y, s, '#3f7a55');
  const r = rng(21); const cols = ['#e8505b', '#f2c14e', '#6fa3c9', '#ffffff'];
  for (let i = 0; i < 16; i++) { const k = r(); const hy = -40 - k * 170; const half = (1 - k * 0.8) * 52; const bx = (r() - 0.5) * 2 * half; const c = cols[i % 4]; circle(x + bx * s, y + hy * s, 9 * s / 1.6, c, 3); if (lit > 0) glow(x + bx * s, y + hy * s, 26, c, 0.35 * lit * (0.5 + 0.5 * Math.sin(T * 3 + i))); }
  at(x, y - 228 * s, s, () => { glow(0, 0, 50, '#ffe39a', 0.6 * lit); sparkle(0, 0, 26, BRAND.gold); });
}
function present(x, y, w, h, col, rib = '#f6e7c1') { rect(x - w / 2, y - h, w, h, col, 4); rect(x - 6, y - h, 12, h, rib, 0); rect(x - w / 2, y - h * 0.6 - 5, w, 10, rib, 0); ellipse(x - 14, y - h - 8, 14, 8, rib, 3, -0.4); ellipse(x + 14, y - h - 8, 14, 8, rib, 3, 0.4); }
function paperScraps(T, a = 1) { withAlpha(a, () => { const r = rng(33); const cols = ['#e8505b', '#f2c14e', '#6fa3c9', '#8fc39a']; for (let i = 0; i < 12; i++) { const x = 300 + r() * 560, y = FLOOR + 10 + r() * 60; poly([[x, y], [x + 40 + r() * 20, y - 10], [x + 30, y + 22], [x - 6, y + 16]], cols[i % 4], 3); } }); }
function bike(x, y, s = 1) { at(x, y, s, () => { circle(-70, -40, 38, null, 6); circle(70, -40, 38, null, 6); line(-70, -40, -10, -90, 7, '#e8505b'); line(-10, -90, 50, -90, 7, '#e8505b'); line(50, -90, 70, -40, 7, '#e8505b'); line(-10, -90, 0, -40, 7, '#e8505b'); line(0, -40, -70, -40, 7, '#e8505b'); line(50, -90, 46, -118, 6); line(34, -120, 60, -116, 6); ellipse(-12, -98, 18, 6, INK, 0); }); }
// robot toy: origin at its feet. broken 0..1 = arm falls off + tilt
function robot(x, y, s = 1, broken = 0, grey = 0) {
  at(x, y, s, () => {
    const c = mixc('#9cc7e0', '#aab0b6', grey), c2 = mixc('#e8505b', '#9a9a9a', grey);
    ctx.save(); ctx.rotate(-0.25 * broken);
    rect(-22, -20, 14, 20, c2, 3); rect(8, -20, 14, 20, c2, 3);
    rr(-34, -86, 68, 66, 8); shape(c, 4); circle(0, -54, 9, mixc('#f2c14e', '#b0b0b0', grey), 3);
    rr(-26, -132, 52, 42, 8); shape(c, 4); circle(-10, -112, 5, INK, 0); circle(10, -112, 5, INK, 0);
    line(0, -132, 0, -152, 3); circle(0, -156, 6, c2, 3);
    line(-34, -76, -50, -46, 8, INK);
    ctx.restore();
    if (broken < 0.5) line(34, -76, 50, -46, 8, INK);
    else { const k = clamp((broken - 0.5) * 2); ctx.save(); ctx.translate(lerp(42, 70, k), lerp(-60, -6, easeIn(k))); ctx.rotate(k * 1.4); line(-8, -14, 8, 14, 8, INK); ctx.restore(); }
  });
}
function jumper(x, y, s = 1, grey = 0) { at(x, y, s, () => { const c = mixc('#3f7a5e', '#a6aaa8', grey); poly([[-50, -70], [50, -70], [80, -40], [62, -24], [44, -40], [44, 0], [-44, 0], [-44, -40], [-62, -24], [-80, -40]], c, 4); for (let i = -1; i <= 1; i++) sparkle(i * 22, -32, 9, mixc('#ffffff', '#cfcfcf', grey)); }); }
// the little wooden prayer box. origin bottom-centre. open 0..1
function prayerBox(x, y, s = 1, open = 0, glowA = 0, T = 0) {
  at(x, y, s, () => {
    if (glowA > 0) glow(0, -40, 170, '#ffd98a', 0.7 * glowA);
    if (open > 0) { // lid swings back
      ctx.save(); ctx.translate(0, -70); ctx.scale(1, Math.cos(open * 1.9)); rr(-64, -24, 128, 24, 6); shape('#b07a4f', 4); ctx.restore();
      for (let i = 0; i < 5; i++) { const nx = -44 + i * 22; rr(nx - 10, -92 - (i % 2) * 8, 26, 34, 3); shape('#fbf4e6', 3); }
      if (glowA > 0) sparkles(0, -100, 140, 60, T, 4, 5, '#ffe39a', 14);
    }
    rr(-60, -70, 120, 70, 8); shape('#9b6a45', 4); line(-60, -48, 60, -48, 3, '#7a5238');
    if (open <= 0) { rr(-64, -86, 128, 22, 6); shape('#b07a4f', 4); }
    circle(0, -48, 6, BRAND.gold, 3);
  });
}
function noteCard(x, y, year, line1, a, { w = 820 } = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); const k = lerp(0.9, 1, back(a));
  ctx.translate(x, y + lerp(30, 0, easeOut(a))); ctx.scale(k, k); ctx.rotate(Math.sin(year) * 0.02);
  rr(-w / 2, -70, w, 140, 14); shape('#fffaf1', 3); line(-w / 2 + 20, -14, w / 2 - 20, -14, 2, 'rgba(184,134,47,.25)');
  text('CHRISTMAS ' + year, -w / 2 + 40, -38, { size: 26, weight: 700, color: BRAND.goldText, align: 'left', spacing: '3px' });
  text(line1, 0, 26, { size: 44, weight: 400, family: 'Lora', italic: true, color: INK });
  ctx.restore();
}
function livingRoom(T, { night = false, scraps = 0, tree = true } = {}) {
  wall('#f3e3cc', FLOOR, '#9b7a64');
  // bunting
  for (let i = 0; i < 9; i++) poly([[60 + i * 60, 90 + Math.sin(i * 0.5) * 6], [110 + i * 60, 92 + Math.sin(i * 0.5 + 0.5) * 6], [85 + i * 60, 140]], ['#e8505b', '#f2c14e', '#3f7a5e'][i % 3], 3);
  snowWindow(470, 190, 250, 330, T);
  frame(130, 250, 170, 130, T);
  rr(-40, FLOOR - 6, 1160, 14, 4); shape('#c9a98a', 0);
  ellipse(560, FLOOR + 60, 380, 50, '#c98f6a', 0);
  if (tree) { glow(860, 800, 360, '#ffe2a8', 0.35); xmasTree(860, FLOOR, 1.6, T); }
  if (scraps > 0) paperScraps(T, scraps);
  if (night) { ctx.fillStyle = rgba('#1B2D45', 0.25); ctx.fillRect(-200, -200, W + 400, PH + 400); }
}

window.SCENES = [
  { ids: ['q'], zoom: 1.15, cx: 640, cy: 700, draw(t, T) {
    livingRoom(T);
    present(760, FLOOR, 110, 80, '#e8505b'); present(900, FLOOR, 90, 110, '#6fa3c9', '#f2c14e'); present(1000, FLOOR, 80, 60, '#f2c14e', '#e8505b');
    person({ ...SAM, x: 560, y: FLOOR, dir: 1, pose: 'sit', sitH: 24, armF: 0.9, armB: 0.6, tilt: -0.1 });
    questionMark(570, 800, T, easeOut((t - 0.4) / 0.6), BRAND.goldLight);
  } },
  { ids: ['morning'], zoom: 1.1, cx: 600, cy: 690, draw(t, T) {
    livingRoom(T, { scraps: clamp(t / 1.2) });
    sofa(70, FLOOR, 300, '#6f8fc7');
    person({ ...MUMX, x: 170, y: FLOOR - 70, dir: 1, pose: 'sit', sitH: 110, armF: 1.4, armB: 0.5, hold() { mug(10, 6, T); } });
    bike(820, FLOOR, 0.95 * easeOut((t - 2.8) / 0.4));
    present(1010, FLOOR, 80, 60, '#f2c14e', '#e8505b');
    const lift = easeOut((t - 1.2) / 0.5);
    person({ ...SAM, x: 560, y: FLOOR, dir: 1, pose: 'sit', sitH: 24, armF: lerp(0.8, 2.5, lift), armB: lerp(0.5, 2.3, lift), tilt: -0.25 * lift, hold() { if (lift > 0) robot(0, 30, 0.55); } });
    if (t > 1.5) sparkles(600, 640, 260, 160, T, 5, 8);
    // game box
    rr(380, FLOOR - 10, 120, 70, 6); shape('#f2c14e', 4); text('GAME', 440, FLOOR + 27, { size: 26, weight: 700, color: BRAND.navy });
  } },
  { ids: ['spring'], zoom: 1.2, cx: 560, cy: 760, draw(t, T) {
    wall('#e7eef0', FLOOR, '#9b7a64');
    windowFrame(640, 170, 260, 340, 'day', T);
    calendar(150, 230, 'APR', 1);
    bedWithChild(380, FLOOR, 560, { child: SAM, sleeping: false, blanket: '#c8434f' });
    // under the bed: the game, half hidden
    rr(560, FLOOR - 50, 130, 44, 6); shape('#d9c07a', 4);
    rect(390, FLOOR - 62, 540, 12, '#8a5a3c', 0);
    ctx.fillStyle = 'rgba(40,30,30,.25)'; ctx.fillRect(404, FLOOR - 50, 512, 50);
    robot(250, FLOOR + 20, 1.1, clamp(0.5 + t / 1.5), 0.55);
    withAlpha(0.5, () => { for (let i = 0; i < 6; i++) circle(240 + i * 22, FLOOR + 30 + Math.sin(i) * 6, 4, '#b8aa98', 0); });
  } },
  { ids: ['one', 'small'], zoom: 1.2, cx: 520, cy: 740, draw(t, T) {
    // camera move starts when 'small' starts
    livingRoom(T, { scraps: 1 });
    present(1010, FLOOR, 80, 60, '#f2c14e', '#e8505b');
    const w = clamp(t / 2.2), kn = since('small') > -0.6;
    person({ ...SAM, x: 600, y: FLOOR, dir: -1, pose: 'sit', sitH: 24, armF: 0.6, armB: 0.4, tilt: 0.1 });
    person({ ...DADX, x: lerp(-60, 380, ease(w)), y: FLOOR, dir: 1, pose: kn ? 'kneel' : (w < 1 ? 'walk' : 'stand'), phase: T * 6, armF: kn ? 1.25 : 1.0, armB: 0.3, tilt: kn ? 0.25 : 0.05,
      hold() { prayerBox(18, 34, 0.48); } });
  } },
  { ids: ['open', 'n1', 'n2', 'n3'], zoom: 1, cx: 540, cy: 590, draw(t, T) {
    livingRoom(T, { scraps: 1 }); ctx.fillStyle = 'rgba(27,45,69,.35)'; ctx.fillRect(-200, -200, W + 400, PH + 400);
    const op = ease((t - 0.2) / 0.8);
    glow(540, 980, 520, '#fff1b8', 0.45 * op);
    prayerBox(540, 1080, 2.3, op, op, T);
    noteCard(540, 300, 2018, 'Lord, give him a kind heart.', since('n1') / 0.5);
    noteCard(540, 480, 2019, 'Help him know he is never alone.', since('n2') / 0.5);
    noteCard(540, 660, 2020, 'Make him brave. Keep him close to You.', since('n3') / 0.5, { w: 900 });
    if (since('n1') < 0) { for (let i = 0; i < 6; i++) { const p = clamp((t - 1.0 - i * 0.35) / 1.4); if (p > 0 && p < 1) { withAlpha(Math.sin(p * Math.PI), () => { rr(480 + i * 24 - 40, 880 - p * 320, 80, 54, 6); shape('#fbf4e6', 3); }); } } }
  } },
  { ids: ['asks', 'dad'], zoom: 1.3, cx: 540, cy: 740, draw(t, T) {
    livingRoom(T, { scraps: 1 });
    person({ ...SAM, x: 620, y: FLOOR, dir: -1, pose: 'sit', sitH: 24, armF: 1.2, armB: 0.9, tilt: -0.15, chestGlow: 0.5, hold() { rr(-24, -20, 48, 36, 4); shape('#fffaf1', 3); } });
    prayerBox(700, FLOOR + 6, 0.5, 1, 0.5, T);
    person({ ...DADX, x: 400, y: FLOOR, dir: 1, pose: 'kneel', armF: 0.9, armB: 0.4, tilt: 0.15 });
    const ia = easeOut(since('dad') / 0.6);
    if (ia > 0.05) inset(560, 520, 170 * ia, () => {
      ctx.fillStyle = '#2a3c5c'; ctx.fillRect(300, 200, 500, 500); glow(560, 480, 260, '#ffd98a', 0.5);
      at(540, 610, 0.62, () => {
        // a crib with a baby, Dad (younger) praying beside it
        rect(-40, -160, 14, 160, '#c9a98a', 4); rect(260, -160, 14, 160, '#c9a98a', 4); rr(-30, -100, 300, 40, 8); shape('#f4efe8', 4);
        circle(60, -112, 26, SK); ellipse(140, -110, 90, 26, '#9ccbe8', 4);
        for (let i = 0; i < 6; i++) line(-20 + i * 52, -160, -20 + i * 52, -60, 4, '#c9a98a');
        line(-40, -160, 274, -160, 6, '#c9a98a');
        person({ ...DADX, x: -150, y: 0, dir: 1, pose: 'pray', closedEyes: true, tilt: 0.15, chestGlow: 0.6 });
      });
    });
    if (since('dad') > 0.4) heart(560, 720 - since('dad') * 20, 0.6 * easeOut((since('dad') - 0.4) / 0.4));
  } },
  { ids: ['turn'], zoom: 1.2, cx: 540, cy: 780, draw(t, T) {
    const D = se('turn') - st('turn');
    wall('#efe5d6', FLOOR, '#9b7a64'); snowWindow(420, 220, 240, 300, T);
    const k1 = clamp((t - 0.15 * D) / 0.6), k2 = clamp((t - 0.38 * D) / 0.6), k3 = clamp((t - 0.62 * D) / 0.8);
    robot(270, FLOOR, 1.1, k1, k1 * 0.8);
    jumper(540, FLOOR - 10, lerp(1.2, 0.7, ease(k2)), k2 * 0.8);
    if (k2 > 0.3) text('TOO SMALL', 540, FLOOR + 50, { size: 30, weight: 700, color: '#fffaf1', alpha: k2, spacing: '3px' });
    glow(820, 920, 300, '#fff1b8', 0.55 * k3);
    prayerBox(820, FLOOR, lerp(1.0, 1.35, ease(k3)), k3, k3, T);
  } },
  { ids: ['apply'], from: { zoom: 1.7, cx: 860, cy: 820 }, to: { zoom: 1.12, cx: 620, cy: 720 }, moveDur: 3.0, draw(t, T) {
    livingRoom(T);
    present(760, FLOOR, 110, 80, '#e8505b'); present(900, FLOOR, 90, 110, '#6fa3c9', '#f2c14e'); present(1000, FLOOR, 80, 60, '#f2c14e', '#e8505b');
    const g = clamp((t - 1.2) / 1);
    person({ ...SAM, x: 420, y: FLOOR, dir: 1, pose: 'sit', sitH: 24, armF: 1.2, armB: 1.0, tilt: 0.15, chestGlow: 0.6 * g, hold() { prayerBox(8, 30, 0.42, 1, g, T); } });
    person({ ...DADX, x: 230, y: FLOOR, dir: 1, pose: 'kneel', armF: 0.5, armB: 0.3, tilt: 0.1 });
    if (t > 1.6) sparkles(460, 820, 220, 160, T, 5, 11);
  } },
  { ids: ['verse'], draw(t, T) {
    nightSky(T); glow(540, 980, 520, '#fff1b8', 0.25);
    at(540, 860, 1, () => { lightRays(0, 0, 420, T, 9); glow(0, 0, 140, '#fff1b8', 0.8); sparkle(0, 0, 70, '#ffe7a8'); });
    ground(1060, '#e9eef5', '#cfd9e6');
    house(160, 1070, 260, 200, { lit: 1, T }); church(640, 1070, 0.55, { lit: 1 });
    verseCard(['Every good gift and', 'every perfect gift is', 'from above, coming down', 'from the Father of lights\u2026'], 'James 1:17 \u00b7 WEB', t, { y: 140 });
  } },
  { ids: ['action'], zoom: 1.2, cx: 600, cy: 720, draw(t, T) {
    wall('#e9dccb', FLOOR, '#9b7a64'); windowFrame(140, 200, 240, 320, 'night', T); hangingLamp(680, 0, 1);
    ctx.fillStyle = 'rgba(27,45,69,.18)'; ctx.fillRect(-200, -200, W + 400, PH + 400);
    chair(470, FLOOR, 1);
    table(520, 930, 810);
    const D = se('action') - st('action'), fold = clamp((t - D * 0.62) / 0.6);
    person({ ...MUMX, x: 440, y: FLOOR, dir: 1, pose: 'sit', sitH: 100, armF: 1.45, armB: 1.2, tilt: 0.3, lean: 0.12, hold() { line(-4, 0, 14, -34, 5, BRAND.navy); } });
    mug(860, 796, T);
    // the note: lines appear as she writes, then it folds in half
    ctx.save(); ctx.translate(640, 790); ctx.scale(1, lerp(1, 0.5, ease(fold))); rr(-70, -12, 150, 22, 3); shape('#fffaf1', 3); ctx.restore();
    if (fold < 0.2) { rr(560, 640, 240, 110, 10); shape('#fffaf1', 3); const n = clamp(t / (D * 0.55)); for (let i = 0; i < 3; i++) { const w = clamp(n * 3 - i) * 180; if (w > 0) line(590, 670 + i * 28, 590 + w, 670 + i * 28, 4, '#8a7766'); } }
    if (fold > 0) { withAlpha(fold, () => { glow(660, 700, 120, '#ffd98a', 0.6); heart(660, 700, 0.7 * easeOut(fold)); }); }
  } },
  { ids: ['give'], zoom: 1.2, cx: 580, cy: 700, draw(t, T) {
    livingRoom(T);
    present(1000, FLOOR, 80, 60, '#f2c14e', '#e8505b');
    const g = easeOut((t - 0.6) / 0.8);
    person({ ...DADX, x: 380, y: FLOOR, dir: 1, hair: '#9a9590', lean: 0.06, armF: lerp(0.6, 1.3, g), armB: 0.2, tilt: 0.1, hold() { if (g < 0.5) prayerBox(16, 30, 0.42, 0, 0.6 * g, T); } });
    person({ ...SAM_TEEN, x: 640, y: FLOOR, dir: -1, armF: lerp(0.4, 1.3, g), armB: 0.2, tilt: 0.1, chestGlow: 0.5 * g, hold() { if (g >= 0.5) prayerBox(16, 30, 0.42, 0, 0.7, T); } });
    if (t > 1.2) sparkles(510, 700, 260, 160, T, 5, 13);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
