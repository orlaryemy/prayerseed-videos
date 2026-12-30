// Make a Prayer Stones Jar with Your Kids (Joshua 4:6-7) — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const MUMJ = { ...MOM, skin: SKIN[0], hair: '#c9873d', hairStyle: 'bun', body: '#6a7fc1', legs: '#3d3a4e' };
const GIRLJ = { ...GIRL, skin: SKIN[0], hair: '#c9873d', body: '#e98aa6', legs: '#5b6e8f' };
const BOYJ = { ...BOY, skin: SKIN[0], hair: '#c9873d', body: '#8cc07a', legs: '#4d5a63', s: 0.62 };
const STONE_COLS = ['#b8b2a7', '#cfc6b8', '#a39c92', '#d8cfc0', '#bfb4a3'];
const LABELS = ['Grandma', 'New friend', 'Job', 'Safe trip', 'Sleep', 'Rain', 'Exam', 'Baby'];

function stone(x, y, s = 1, col = '#cfc6b8', label = '', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ellipse(0, 0, 46, 32, col, 4); ellipse(-12, -10, 14, 7, 'rgba(255,255,255,0.35)', 0);
  if (label) text(label, 0, 4, { size: label.length > 7 ? 15 : 18, weight: 700, color: BRAND.navy });
  ctx.restore();
}
// glass jar; base at (x, y), n stones inside
function jar(x, y, n = 0, { s = 1, labels = false, glowA = 0 } = {}) {
  at(x, y, s, () => {
    if (glowA > 0) glow(0, -130, 260, '#ffe2a0', glowA);
    rr(-110, -280, 220, 280, 40); shape('rgba(220,238,245,0.55)', 5, '#5d6f80');
    const r = rng(11);
    for (let i = 0; i < n; i++) { const row = Math.floor(i / 3), col = i % 3;
      stone(-62 + col * 62 + (row % 2) * 18, -36 - row * 46, 0.62, STONE_COLS[i % 5], labels ? LABELS[i % LABELS.length] : '', (r() - 0.5) * 0.5); }
    rr(-86, -310, 172, 36, 10); shape('#a06d4b', 4);
    ellipse(-60, -200, 10, 60, 'rgba(255,255,255,0.5)', 0);
  });
}
function kitchen(T, dim = 0) {
  wall('#f1e3cf', FLOOR, '#a8785a');
  windowFrame(680, 150, 260, 300, 'dusk', T, false);
  shelf(120, 380); hangingLamp(520, 0, 1);
  if (dim > 0) { ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400); }
  table(200, 880, 800);
}
function family({ eyes = false, armK = 0.8, glowA = 0 } = {}) {
  person({ ...MUMJ, x: 250, y: FLOOR, dir: 1, pose: 'stand', armF: armK, armB: 0.4, closedEyes: eyes, chestGlow: glowA });
  person({ ...GIRLJ, x: 840, y: FLOOR, dir: -1, pose: 'stand', armF: armK, closedEyes: eyes, chestGlow: glowA });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.05, cx: 540, cy: 660, draw(t, T) {
    kitchen(T);
    family();
    jar(540, 786, 0);
    questionMark(540, 420, T, clamp(t / 0.6) * 0.9);
  } },
  { ids: ['mid'], zoom: 1.1, cx: 540, cy: 700, draw(t, T) {
    kitchen(T, 0.1);
    person({ ...MUMJ, x: 360, y: FLOOR, dir: 1, pose: 'standPray', closedEyes: true });
    const items = ['Grandma\u2019s health', 'A new friend', 'Dad\u2019s job', 'Good sleep'];
    items.forEach((l, i) => { const p = clamp((t - 0.3 - i * 0.5) / 0.4), f = clamp((since('mid') - 3.2) / 1.2);
      floatingChip(l, 660 + (i % 2) * 90, 360 + i * 110, p * (1 - f * 0.85), { size: 44, blur: false, color: BRAND.navy }); });
  } },
  { ids: ['turn'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    daySky(); sun(860, 220, 70);
    hill([[0, 700], [300, 640], [700, 690], [1080, 630]], '#a7cf8f');
    ground(800, '#d9c79a', '#c7b27f');
    river(-200, 960, T);
    const n = Math.floor(clamp(t / 3) * 12);
    for (let i = 0; i < n; i++) { const row = i < 5 ? 0 : i < 9 ? 1 : i < 11 ? 2 : 3, k = [0, 5, 9, 11][row], c = i - k, w = [5, 4, 2, 1][row];
      stone(540 + (c - (w - 1) / 2) * 92, 860 - row * 58, 1.0, STONE_COLS[i % 5]); }
    person({ ...BOYJ, x: 260, y: 880, dir: 1, pose: 'stand', armF: 0.6, s: 0.62 });
    person({ ...MUMJ, x: 170, y: 880, dir: 1, pose: 'stand', armF: 1.2 });
  } },
  { ids: ['verse'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    daySky(); hill([[0, 700], [300, 640], [700, 690], [1080, 630]], '#a7cf8f'); ground(800, '#d9c79a', '#c7b27f'); river(-200, 960, T);
    for (let i = 0; i < 12; i++) { const row = i < 5 ? 0 : i < 9 ? 1 : i < 11 ? 2 : 3, k = [0, 5, 9, 11][row], c = i - k, w = [5, 4, 2, 1][row];
      stone(540 + (c - (w - 1) / 2) * 92, 860 - row * 58, 1.0, STONE_COLS[i % 5]); }
    verseCard(['\u201c...when your children ask', 'in the future, saying, \u2018What', 'do you mean by these stones?\u2019\u201d'], 'Joshua 4:6 \u00b7 WEB', t + 0.2, { y: 200 });
  } },
  { ids: ['try', 's1'], zoom: 1.3, cx: 540, cy: 680, draw(t, T) {
    kitchen(T);
    const p = back(clamp((since('try') - 0.2) / 0.6));
    jar(540, 786, 0, { s: lerp(0.6, 1.1, p), glowA: 0.3 * p });
    const b = clamp((since('s1') - 1.8) / 0.5);
    if (b > 0) withAlpha(b, () => { for (let i = 0; i < 6; i++) stone(740 + (i % 3) * 50, 770 - Math.floor(i / 3) * 34, 0.6, STONE_COLS[i % 5]); });
  } },
  { ids: ['s2'], zoom: 1.3, cx: 540, cy: 680, draw(t, T) {
    kitchen(T);
    jar(540, 786, 0, { s: 1.1 });
    const w = clamp((t - 0.4) / 1.6), d = clamp((t - 3.0) / 0.5);
    const sy = d > 0 ? lerp(480, 760, easeIn(d)) : 560, sx = d > 0 ? 540 : 760;
    if (d < 1) stone(sx, sy, 1.3, '#d8cfc0', w > 0.3 ? 'Grandma' : '', d > 0 ? 0 : -0.15);
    else jar(540, 786, 1, { s: 1.1, labels: true });
    if (w > 0 && w < 1) { const px = 730 + w * 60; line(px, 520, px + 40, 470, 8, BRAND.navy); }
  } },
  { ids: ['ex'], zoom: 1.3, cx: 540, cy: 680, draw(t, T) {
    kitchen(T);
    const n = 1 + (since('ex') > 0.6 ? 1 : 0) + (since('ex') > 2.2 ? 1 : 0);
    jar(540, 786, n, { s: 1.1, labels: true });
    const a1 = clamp((t - 0.1) / 0.3), a2 = clamp((t - 1.6) / 0.3);
    withAlpha(a1, () => speechBubble(380, 380, '"Grandma got better."', { size: 34 }));
    withAlpha(a2, () => speechBubble(700, 470, '"I made a new friend."', { size: 34 }));
  } },
  { ids: ['s3'], zoom: 1.05, cx: 540, cy: 660, draw(t, T) {
    kitchen(T);
    family({ armK: 1.1 });
    jar(860, 786, 0, { s: 0.7 });
    const p = clamp((t - 0.8) / 1.2), r = rng(5);
    for (let i = 0; i < 9; i++) { const tx = 300 + (i % 5) * 105 + (r() - 0.5) * 20, ty = 772 - Math.floor(i / 5) * 40;
      stone(lerp(860, tx, easeOut(p)), lerp(640, ty, easeOut(p)), 0.75, STONE_COLS[i % 5], LABELS[i % LABELS.length], (r() - 0.5) * 0.4); }
    heart(540, 560, 0.5 * easeOut((t - 2.4) / 0.5), BRAND.coral);
  } },
  { ids: ['why'], zoom: 1.3, cx: 540, cy: 680, draw(t, T) {
    kitchen(T, 0.15);
    const n = Math.min(15, 3 + Math.floor(t * 4));
    jar(540, 786, n, { s: 1.1, labels: true, glowA: 0.45 * clamp(t / 1.5) });
    withAlpha(clamp(t / 1.5), () => sparkles(540, 520, 420, 320, T, 10, 3));
  } },
  { ids: ['action'], zoom: 1.05, cx: 540, cy: 660, draw(t, T) {
    kitchen(T, 0.3);
    family({ eyes: true, armK: 1.0, glowA: 0.5 });
    jar(540, 786, 1, { s: 0.9, labels: true, glowA: 0.4 });
    questionMark(540, 450, T, 0.6 * clamp((since('action') - 2.4) / 0.6));
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
