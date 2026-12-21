// Two Small Coins — scenes. Panel is 1080 x 1180. t = seconds into the scene, T = absolute time.
const FLOOR = 1000;
const MUM = { ...MOM, skin: SKIN[0], hair: '#b5652f', hairStyle: 'bun', body: '#7a8fc4' };
const KID = { ...BOY, skin: SKIN[0], hair: '#b5652f' };
const TSK = SKIN[2];
const JESUS = { body: '#f1ebdf', hair: '#4a3328', hairStyle: 'long', legs: '#c9b89c', skin: TSK, s: 1.0, beard: true, dress: true };
const RICH = { body: '#7d3f7a', hair: '#2f2622', hairStyle: 'short', legs: '#5a2f58', skin: TSK, s: 1.05, beard: true, dress: true };
const RICH2 = { body: '#2f6f88', hair: '#3b2d26', hairStyle: 'short', legs: '#24566a', skin: SKIN[3], s: 1.0, dress: true };
const WIDOW = { body: '#6b5a4e', hair: '#5a4a40', hairStyle: 'long', legs: '#4e4038', skin: TSK, s: 0.92, dress: true, lean: 0.08 };
const DISC = { body: '#a8784f', hair: '#2f2622', hairStyle: 'short', legs: '#7a5a3c', skin: TSK, s: 1.0, beard: true, dress: true };
const DISC2 = { body: '#5e7d5a', hair: '#3b2d26', hairStyle: 'curly', legs: '#475f44', skin: SKIN[3], s: 0.98, dress: true };

function coin(x, y, r = 10, a = 1) { withAlpha(a, () => { circle(x, y, r, '#d4a853', 3); circle(x, y, r * 0.5, null, 2); }); }
function bedroomNight(T, { lamp = 1, dawn = false } = {}) {
  wall('#cfc3da', FLOOR, '#8f7461');
  windowFrame(640, 160, 250, 360, 'night', T, true);
  shelf(120, 360);
  rect(150, FLOOR - 160, 140, 160, '#a06d4b'); clock(220, FLOOR - 210, 40, 10, 4);
  ctx.fillStyle = rgba('#1B2D45', 0.34); ctx.fillRect(-200, -200, W + 400, PH + 400);
  if (lamp > 0) glow(220, FLOOR - 260, 380, '#ffd58a', 0.3 * lamp);
}
function tired(x, y, T) { for (let i = 0; i < 2; i++) { const p = (T * 0.35 + i / 2) % 1; text('z', x + p * 30, y - p * 70, { size: 30 + i * 8, color: '#c7cfe6', alpha: Math.sin(p * Math.PI) }); } }
function temple(T) {
  daySky(); sun(900, 150, 55);
  // stone wall with big blocks
  ctx.fillStyle = '#e6d3ad'; ctx.fillRect(-200, 300, W + 400, 700);
  for (let r = 0; r < 7; r++) for (let c = -1; c < 10; c++) { const off = r % 2 ? 70 : 0; ctx.strokeStyle = 'rgba(120,90,50,.25)'; ctx.lineWidth = 3; ctx.strokeRect(c * 140 + off, 300 + r * 100, 140, 100); }
  line(-200, 300, W + 200, 300, 5);
  for (const cx of [90, 330, 750, 990]) { rect(cx - 34, 300, 68, 700, '#f1e4c6', 4); rect(cx - 48, 280, 96, 30, '#d9c39a', 4); rect(cx - 48, 970, 96, 30, '#d9c39a', 4); }
  ctx.fillStyle = '#d8c39a'; ctx.fillRect(-200, FLOOR, W + 400, 300); line(-200, FLOOR, W + 200, FLOOR);
  for (let x = -100; x < W + 200; x += 160) line(x, FLOOR, x - 50, PH + 100, 2, 'rgba(90,70,40,.18)');
}
// treasury chest with a trumpet-shaped mouth. origin at floor centre.
function treasury(x, y, s = 1) { at(x, y, s, () => { rr(-90, -150, 180, 150, 10); shape('#8a5a3c', 4); line(-90, -100, 90, -100, 4, '#6e4630'); line(-90, -50, 90, -50, 4, '#6e4630'); poly([[-20, -150], [20, -150], [60, -250], [-60, -250]], '#c9a35a', 4); ellipse(0, -250, 60, 14, '#7a5a2a', 4); }); }
function moneyBag(fat = 1) { ellipse(0, 18, 20 + 8 * fat, 24 + 6 * fat, '#b98b55', 3); line(-10, -6, 10, -6, 4, '#6e4630'); }
function scales(x, y, T, tiltA = 0, left, right) {
  line(x, y, x, y + 330, 10, '#8a6a3c'); rr(x - 80, y + 320, 160, 28, 8); shape('#a07a48', 4);
  const a = tiltA; const L = 230; const lx = x - Math.cos(a) * L, ly = y + Math.sin(-a) * L * -1, rx = x + Math.cos(a) * L, ry = y - Math.sin(a) * L * -1;
  const yl = y - Math.sin(a) * L, yr = y + Math.sin(a) * L;
  line(x - Math.cos(a) * L, yl, x + Math.cos(a) * L, yr, 10, '#c9a35a'); circle(x, y, 14, BRAND.gold, 4);
  for (const [px, py, fn] of [[x - Math.cos(a) * L, yl, left], [x + Math.cos(a) * L, yr, right]]) { line(px, py, px - 60, py + 140, 3); line(px, py, px + 60, py + 140, 3); ellipse(px, py + 145, 80, 14, '#d4a853', 4); fn(px, py + 135); }
}

window.SCENES = [
  { ids: ['q'], zoom: 1.25, cx: 560, cy: 760, draw(t, T) {
    bedroomNight(T);
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: '#8fc39a', glowA: 0.2 });
    person({ ...MUM, x: 360, y: FLOOR, dir: 1, pose: 'sit', sitH: 26, armF: 0.4, armB: 0.3, tilt: 0.35, lean: 0.1, closedEyes: true });
    tired(400, 690, T);
    questionMark(560, 520, T, easeOut((t - 0.4) / 0.6), BRAND.goldLight);
  } },
  { ids: ['late'], zoom: 1.2, cx: 520, cy: 740, draw(t, T) {
    wall('#efe4d0', FLOOR, '#9b7a64'); windowFrame(560, 220, 240, 280, 'night', T);
    clock(260, 300, 70, 10, 0);
    // counter + sink + drying rack
    rect(380, FLOOR - 300, 720, 300, '#d9c7ad', 4); rr(360, FLOOR - 320, 760, 30, 6); shape('#a06d4b', 4);
    for (let i = 0; i < 5; i++) { ellipse(880 + i * 26, FLOOR - 370, 8, 46, '#ffffff', 3); }
    rect(850, FLOOR - 330, 160, 14, '#c0c6cf', 3);
    const w = clamp((t - 1.6) / 2.2);
    person({ ...MUM, x: lerp(720, 200, ease(w)), y: FLOOR, dir: w > 0 ? -1 : 1, pose: w > 0 && w < 1 ? 'walk' : 'stand', phase: T * 5, armF: w > 0 ? undefined : 1.2, armB: w > 0 ? undefined : 1.0, tilt: 0.15, lean: 0.06,
      hold() { if (w <= 0) ellipse(10, 0, 30, 8, '#ffffff', 3); } });
    ctx.fillStyle = rgba('#1B2D45', 0.12); ctx.fillRect(-200, -200, W + 400, PH + 400);
  } },
  { ids: ['kneel', 'asleep'], zoom: 1.3, cx: 520, cy: 780, draw(t, T) {
    bedroomNight(T);
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: '#8fc39a', glowA: 0.3 });
    const s = ease(since('asleep') / 1.6);
    person({ ...MUM, x: lerp(380, 330, s), y: FLOOR, dir: 1, pose: s > 0.05 ? 'kneel' : 'pray', closedEyes: true, tilt: lerp(0.12, 0.7, s), lean: lerp(0, 0.4, s), armF: s > 0.05 ? lerp(0.75, 1.25, s) : undefined, armB: s > 0.05 ? lerp(0.95, 1.2, s) : undefined, chestGlow: 0.4 * (1 - s) });
    const words = ['Lord,', 'please keep them', 'safe, and\u2026'];
    words.forEach((w, i) => { const p = (since('kneel') - 1.0 - i * 0.9) / 3.2; floatingChip(w, 470 + i * 50, 700 - clamp(p) * 260, clamp(p, 0, s > 0.3 ? 0.999 : 0.55)); });
    if (s > 0.5) tired(470, 700, T);
  } },
  { ids: ['wake'], zoom: 1.4, cx: 470, cy: 790, draw(t, T) {
    bedroomNight(T, { lamp: 0.3 });
    clock(220, FLOOR - 210, 40, 12, 0);
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: '#8fc39a' });
    const up = ease(t / 0.8);
    person({ ...MUM, x: lerp(330, 360, up), y: FLOOR, dir: 1, pose: 'kneel', tilt: lerp(0.7, 0.3, up), lean: lerp(0.4, 0.05, up), armF: lerp(1.25, 2.6, ease((t - 1.6) / 0.6)), armB: lerp(1.2, 0.4, up) });
    worryScribble(420, 600, T, clamp((t - 1.2) / 0.6));
  } },
  { ids: ['story', 'rich'], zoom: 1.05, cx: 540, cy: 680, draw(t, T) {
    temple(T);
    treasury(620, FLOOR, 1);
    person({ ...JESUS, x: 180, y: FLOOR, dir: 1, pose: 'sit', sitH: 70, armF: 0.5, armB: 0.4, tilt: -0.05 });
    rect(120, FLOOR - 70, 140, 70, '#cdb48a', 4);
    const r = since('rich');
    const wk = clamp(r / 1.8);
    person({ ...RICH, x: lerp(1150, 760, ease(wk)), y: FLOOR, dir: -1, pose: wk < 1 ? 'walk' : 'stand', phase: T * 5, armF: wk < 1 ? 0.3 : lerp(0.3, 1.9, ease((r - 1.8) / 0.5)), armB: 0.3, tilt: -0.1, hold() { moneyBag(1); } });
    person({ ...RICH2, x: lerp(1300, 950, ease(clamp((r - 0.6) / 2))), y: FLOOR, dir: -1, pose: 'walk', phase: T * 5 + 1, hold() { moneyBag(0.8); } });
    if (r > 2.3) for (let i = 0; i < 14; i++) { const p = ((r - 2.3) * 1.3 + i / 14) % 1; if (r - 2.3 > i * 0.08) coin(lerp(700, 625, p) + Math.sin(i * 3) * 10, lerp(800, 760, p) - Math.sin(p * Math.PI) * 60, 9, 1 - p * 0.3); }
  } },
  { ids: ['widow'], zoom: 1.3, cx: 560, cy: 760, draw(t, T) {
    temple(T); treasury(620, FLOOR, 1);
    const wk = clamp(t / 1.6);
    person({ ...WIDOW, x: lerp(980, 760, ease(wk)), y: FLOOR, dir: -1, pose: wk < 1 ? 'walk' : 'stand', phase: T * 4, armF: wk < 1 ? 0.2 : lerp(0.2, 1.5, ease((t - 1.6) / 0.4)), armB: 0.1, tilt: 0.15 });
    const d = clamp((t - 2.0) / 0.7);
    if (t > 1.9) { coin(lerp(690, 625, d), lerp(780, 750, easeIn(d)), 10, 1 - clamp((d - 0.9) * 10)); coin(lerp(700, 618, clamp(d - 0.15)), lerp(790, 750, easeIn(clamp(d - 0.15))), 10, 1 - clamp((d - 0.95) * 10)); }
    const ia = easeOut((t - 2.6) / 0.5);
    if (ia > 0.05) inset(360, 520, 150 * ia, () => { ctx.fillStyle = '#efe2c8'; ctx.fillRect(200, 360, 320, 320); glow(360, 520, 140, '#fff1b8', 0.6); coin(330, 520, 34); coin(395, 530, 34); });
  } },
  { ids: ['jesus'], zoom: 1.1, cx: 520, cy: 700, draw(t, T) {
    temple(T); treasury(620, FLOOR, 1);
    person({ ...WIDOW, x: lerp(760, 1000, ease((t - 1.5) / 3)), y: FLOOR, dir: t > 1.5 ? 1 : -1, pose: t > 1.5 ? 'walk' : 'stand', phase: T * 4, tilt: 0.15, chestGlow: 0.4 });
    rect(120, FLOOR - 70, 140, 70, '#cdb48a', 4);
    const pt = ease((t - 0.8) / 0.5);
    person({ ...JESUS, x: 180, y: FLOOR, dir: 1, pose: 'sit', sitH: 70, armF: lerp(0.5, 1.75, pt), armB: 0.4 });
    const c = ease(t / 1.4);
    person({ ...DISC, x: lerp(-120, 330, c), y: FLOOR, dir: 1, pose: c < 1 ? 'walk' : 'stand', phase: T * 5, armF: 0.2 });
    person({ ...DISC2, x: lerp(-260, 440, c), y: FLOOR, dir: 1, pose: c < 1 ? 'walk' : 'stand', phase: T * 5 + 2, armF: 0.2 });
  } },
  { ids: ['verse'], draw(t, T) {
    temple(T); ctx.fillStyle = 'rgba(251,246,234,.55)'; ctx.fillRect(-200, -200, W + 400, PH + 400);
    glow(540, 920, 360, '#fff1b8', 0.7); coin(510, 920, 40); coin(580, 930, 40); sparkles(545, 900, 260, 120, T, 5, 3);
    verseCard(['This poor widow gave', 'more than all those', 'who are giving into', 'the treasury.'], 'Mark 12:43 \u00b7 WEB', t, { y: 140 });
  } },
  { ids: ['why'], zoom: 1.15, cx: 540, cy: 720, draw(t, T) {
    temple(T);
    const D = se('why') - st('why'), k = clamp((t - D * 0.45) / 0.6);
    person({ ...RICH, x: 280, y: FLOOR, dir: 1, armF: 0.6, armB: 0.3, tilt: -0.1, alpha: lerp(1, 0.45, k), hold() { moneyBag(1.6); } });
    text('LEFT OVER', 290, FLOOR + 70, { size: 30, weight: 700, color: '#7a6a50', spacing: '3px', alpha: clamp(t / 0.5) * lerp(1, 0.5, k) });
    person({ ...WIDOW, x: 780, y: FLOOR, dir: -1, armF: lerp(0.2, 1.2, ease(k)), armB: lerp(0.1, 1.0, ease(k)), tilt: -0.05, chestGlow: k });
    if (k > 0) { glow(760, 760, 260, '#fff1b8', 0.5 * k); text('EVERYTHING', 780, FLOOR + 70, { size: 30, weight: 700, color: BRAND.goldText, spacing: '3px', alpha: k }); }
  } },
  { ids: ['turn'], zoom: 1, cx: 540, cy: 590, draw(t, T) {
    sky('#fbf6ea', '#efe2c8'); ground(1000, '#e6d6b8', '#d8c39a');
    const bal = ease((t - 1.6) / 1.2);
    scales(540, 520, T, lerp(-0.22, 0, bal),
      (x, y) => { rr(x - 60, y - 60, 120, 60, 8); shape('#fffaf1', 3); for (let i = 0; i < 3; i++) line(x - 44, y - 44 + i * 14, x + 44, y - 44 + i * 14, 3, '#b9ab96'); rr(x - 70, y - 70, 20, 80, 8); shape('#e9dcc2', 3); rr(x + 50, y - 70, 20, 80, 8); shape('#e9dcc2', 3); text('LONG', x, y - 150, { size: 28, weight: 700, color: '#8a7766', spacing: '3px' }); },
      (x, y) => { rr(x - 40, y - 30, 80, 30, 6); shape('#fffaf1', 3); line(x - 28, y - 15, x + 20, y - 15, 3, '#b9ab96'); text('SHORT', x, y - 150, { size: 28, weight: 700, color: '#8a7766', spacing: '3px' }); });
    if (bal > 0) { glow(540, 520, 420, '#ffe7a8', 0.35 * bal); sparkles(540, 560, 600, 300, T, 6, 4); }
  } },
  { ids: ['apply', 'seen'], zoom: 1.3, cx: 520, cy: 760, draw(t, T) {
    bedroomNight(T);
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: '#8fc39a', glowA: 0.3 + 0.5 * clamp(since('seen') / 1) });
    person({ ...MUM, x: 330, y: FLOOR, dir: 1, pose: 'kneel', closedEyes: true, tilt: 0.7, lean: 0.4, armF: 1.25, armB: 1.2, chestGlow: 0.3 + 0.5 * clamp(since('seen') / 1) });
    tired(470, 700, T);
    // the half-sentence turns into two coins and rises into the light
    const p = clamp((t - 0.6) / 2.4);
    if (p < 0.6) floatingChip('please keep them safe, and\u2026', 540, 680 - p * 120, clamp(p / 0.6 * 0.5 + 0.25));
    const c = clamp((t - 2.0) / 2.6);
    if (c > 0) { const y = lerp(600, 380, ease(c)); glow(560, y, 120, '#ffe39a', 0.7); coin(540, y, 22); coin(585, y + 6, 22); }
    const L = clamp(since('seen') / 0.8);
    if (L > 0) { withAlpha(L, () => lightRays(765, 300, 700, T, 5)); sparkles(560, 420, 280, 200, T, 5, 6); }
  } },
  { ids: ['action', 'rest'], zoom: 1.25, cx: 560, cy: 760, draw(t, T) {
    bedroomNight(T, { lamp: 0.8 });
    bedWithChild(430, FLOOR, 560, { child: KID, blanket: '#8fc39a', glowA: 0.6 });
    const go = clamp(since('rest') / 2.4);
    if (since('rest') < 0) {
      person({ ...MUM, x: 380, y: FLOOR, dir: 1, pose: 'kneel', closedEyes: true, tilt: 0.2, armF: 1.85, armB: 0.9, chestGlow: 0.6 });
      const p = clamp((since('action') - 1.2) / 2.5); floatingChip('Lord, keep them safe.', 560, 700 - p * 140, clamp(p * 0.5 + 0.2));
    } else {
      person({ ...MUM, x: lerp(380, 120, ease(go)), y: FLOOR, dir: -1, pose: go > 0 && go < 1 ? 'walk' : 'stand', phase: T * 4, tilt: 0.05, armF: 0.1 });
      withAlpha(clamp(since('rest') / 1.2), () => { glow(765, 330, 260, '#fff2c0', 0.5); sparkles(760, 360, 200, 200, T, 4, 9, '#fff2c0', 18); });
    }
    zzz(560, 800, T);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
