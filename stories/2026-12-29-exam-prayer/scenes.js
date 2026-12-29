// A Prayer for Your Child Before an Exam (Philippians 4:6-7) — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const MUME = { ...MOM, skin: SKIN[4], hair: '#1b1410', hairStyle: 'bun', body: '#2f8a7a', legs: '#3d3a4e' };
const TEENE = { ...TEEN_GIRL, skin: SKIN[4], hair: '#1b1410', body: '#d9694f', legs: '#3b4a6b' };

function notes(x, y, n, seed = 4) { const r = rng(seed); for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x + (r() - 0.5) * 300, y + (r() - 0.5) * 30); ctx.rotate((r() - 0.5) * 0.6); rr(-50, -32, 100, 64, 4); shape(['#fffaf1', '#fff3a8', '#cfe6ff'][i % 3], 3); for (let k = 0; k < 3; k++) line(-36, -16 + k * 14, 30 - k * 10, -16 + k * 14, 2, '#8a8fa3'); ctx.restore(); } }
function studyRoom(T, { dim = 0.25, lamp = 1 } = {}) {
  wall('#d9d2c4', FLOOR, '#8c7262');
  windowFrame(680, 150, 260, 320, 'night', T, false);
  shelf(340, 440); calendar(130, 340, 'EXAM', 0.8);
  if (dim > 0) { ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400); }
  table(260, 820, 800);
  notes(540, 772, 6);
  // desk lamp
  line(760, 786, 730, 680, 6, '#4a4a55'); poly([[690, 690], [780, 690], [760, 640], [710, 640]], '#e8c27a');
  if (lamp) glow(700, 760, 360, '#ffd58a', 0.35 * lamp);
}
function teenAtDesk(T, { worried = 1, eyes = false, glowA = 0, armF = 1.2 } = {}) {
  chair(300, FLOOR, 1);
  person({ ...TEENE, x: 330, y: FLOOR, dir: 1, pose: 'sit', sitH: 104, armF, armB: 0.9, tilt: 0.18 * worried, lean: 0.12, closedEyes: eyes, chestGlow: glowA });
}
function prayerCard(t, T) {
  sky('#14284a', '#2E5A8E'); for (const s of STARS) circle(s.x, s.y, s.r, '#fff8e0', 0);
  glow(540, 560, 700, '#ffe7a8', 0.15);
  const x = 90, y = 190, w = 900, h = 880;
  rr(x, y, w, h, 34); shape('#fffaf1', 4); rect(x + 46, y + 150, 6, h - 200, BRAND.gold, 0);
  text('A PRAYER FOR YOUR CHILD', 540, y + 62, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' });
  text('BEFORE AN EXAM', 540, y + 102, { size: 30, weight: 700, color: BRAND.goldText, spacing: '4px' });
  const L = [
    ['p1', ['Lord, thank You that You know', 'every question before it\u2019s asked.']],
    ['p2', ['Calm my child\u2019s racing mind.', 'Help them remember what they\u2019ve learned.']],
    ['p3', ['Give them clear thoughts, steady', 'hands and a peaceful heart.']],
    ['p4', ['Whatever the result, remind them', 'they are loved, not graded.']],
    ['p5', ['Let Your peace guard', 'their heart and their mind.']],
    ['p6', ['In Jesus\u2019 name, Amen.']],
  ];
  let yy = y + 185;
  L.forEach(([id, lines], k) => {
    const a = clamp((since(id) + 0.2) / 0.6), nx = L[k + 1], cur = since(id) >= 0 && (!nx || since(nx[0]) < 0);
    lines.forEach((ln, i) => text(ln, 560, yy + i * 47, { size: 37, weight: id === 'p6' ? 700 : 400, family: 'Lora', italic: id !== 'p6', color: cur ? BRAND.navy : INK, alpha: a }));
    yy += lines.length * 47 + 26;
  });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.2, cx: 540, cy: 760, draw(t, T) {
    studyRoom(T);
    teenAtDesk(T);
    worryScribble(420, 560, T, 0.9);
  } },
  { ids: ['sc1'], zoom: 1.35, cx: 480, cy: 800, draw(t, T) {
    studyRoom(T, { dim: 0.3 });
    teenAtDesk(T, { worried: 1.3, armF: 1.5 });
    const p = clamp(t / 0.5);
    withAlpha(p, () => thoughtBubble(560, 540, 300, 110, () => text('Tomorrow...', 560, 542, { size: 40, weight: 700, color: BRAND.navy })));
    if (since('sc1') > 2.2) withAlpha(clamp((since('sc1') - 2.2) / 0.4), () => worryScribble(360, 600, T, 0.7));
  } },
  { ids: ['sc2'], zoom: 1.2, cx: 540, cy: 760, draw(t, T) {
    studyRoom(T, { dim: 0.25 });
    const w = clamp(t / 1.6);
    teenAtDesk(T, { worried: 1 - w, eyes: w >= 1, armF: lerp(1.2, 0.9, w) });
    person({ ...MUME, x: lerp(-120, 200, ease(w)), y: FLOOR, dir: 1, pose: w < 1 ? 'walk' : 'stand', phase: T * 6, closedEyes: w >= 1, armF: w < 1 ? 0.3 : 1.45, tilt: 0.1 });
    if (w >= 1) glow(300, FLOOR - 260, 220, '#ffe2a0', 0.4);
  } },
  { ids: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) { prayerCard(t, T); } },
  { ids: ['verse'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    sky('#2a2238', '#5b4f8f'); glow(540, 820, 520, '#ffe7a8', 0.35); lightRays(540, 760, 700, T, 9);
    bibleOpen(540, 960, 560, 0, 0.8);
    verseCard(['And the peace of God, which', 'surpasses all understanding,', 'will guard your hearts and your', 'thoughts in Christ Jesus.'], 'Philippians 4:7 \u00b7 WEB', t + 0.2, { y: 200 });
  } },
  { ids: ['action'], zoom: 1.2, cx: 540, cy: 760, draw(t, T) {
    studyRoom(T, { dim: 0.2, lamp: 0.6 });
    teenAtDesk(T, { worried: 0, eyes: true, armF: 0.9, glowA: 0.6 });
    person({ ...MUME, x: 200, y: FLOOR, dir: 1, pose: 'stand', closedEyes: true, armF: 1.45, tilt: 0.1, chestGlow: 0.5 });
    glow(300, FLOOR - 260, 260, '#ffe2a0', 0.5);
    heart(300, 560, 0.5 * easeOut((t - 1.4) / 0.5), BRAND.coral);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
