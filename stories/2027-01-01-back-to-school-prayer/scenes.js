// A Prayer for Your Child's First Day Back at School (Joshua 1:9) — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const DADB = { ...DAD, skin: SKIN[1], hair: '#6b4a2f', body: '#3f6f9a', legs: '#33363f' };
const KIDB = { ...GIRL, skin: SKIN[1], hair: '#6b4a2f', body: '#2f4f7f', legs: '#5a5f6b' }; // school jumper

function hallway(T, { dim = 0, open = 0 } = {}) {
  wall('#e9dcc6', FLOOR, '#9a7a5e');
  // front door (opens to a winter morning)
  rr(620, 380, 280, 620, 8); shape('#dfe9f0', 4);
  if (open > 0) { ctx.save(); rr(620, 380, 280, 620, 8); ctx.clip(); sky('#cfe5f1', '#f7efdd'); ground(900, '#cfd8c4'); fence(600, 940, 900); ctx.restore(); }
  ctx.save(); ctx.translate(620, 380); ctx.scale(1 - 0.75 * open, 1); rr(0, 0, 280, 620, 8); shape('#3f6f5a', 4); rr(40, 60, 200, 180, 8); shape('#2f5a48', 3); circle(240, 330, 10, '#f2c14e', 3); ctx.restore();
  // coat hooks + shoes
  rect(150, 420, 300, 14, '#8a5a3c'); [190, 290, 390].forEach((hx, i) => { circle(hx, 440, 8, '#8a5a3c', 3); rr(hx - 40, 446, 80, 150, 20); shape(['#c96a6a', '#6f8fc7', '#8cc07a'][i], 4); });
  [[220, '#2f2a28'], [300, '#e06b5a']].forEach(([sx, c]) => { ellipse(sx, FLOOR - 12, 40, 14, c, 3); ellipse(sx + 50, FLOOR - 12, 40, 14, c, 3); });
  if (dim > 0) { ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400); }
}

window.SCENES = [
  { ids: ['q'], zoom: 1.1, cx: 540, cy: 700, draw(t, T) {
    hallway(T);
    person({ ...KIDB, x: 520, y: FLOOR, dir: 1, pose: 'stand', armF: 0.3, hold() { } });
    backpack(630, FLOOR, 0.6, BRAND.coral);
    person({ ...DADB, x: 360, y: FLOOR, dir: 1, pose: 'stand', armF: 0.9 });
  } },
  { ids: ['sc1'], zoom: 1.35, cx: 480, cy: 780, draw(t, T) {
    hallway(T);
    person({ ...KIDB, x: 480, y: FLOOR, dir: -1, pose: 'stand', armF: 0.9, tilt: 0.15 });
    backpack(570, FLOOR, 0.6, BRAND.coral);
    // butterflies
    for (let i = 0; i < 3; i++) { const bx = 420 + i * 60 + Math.sin(T * 3 + i) * 20, by = 640 - i * 30 + Math.cos(T * 4 + i) * 14, f = Math.abs(Math.sin(T * 12 + i));
      withAlpha(clamp(t / 0.6), () => { ellipse(bx - 8, by, 10 * f + 2, 12, ['#f6c445', '#f28ca0', '#b59ae0'][i], 2); ellipse(bx + 8, by, 10 * f + 2, 12, ['#f6c445', '#f28ca0', '#b59ae0'][i], 2); }); }
  } },
  { ids: ['sc2'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    hallway(T, { open: clamp(t / 1.2) });
    const k = clamp((t - 0.8) / 1.0);
    person({ ...KIDB, x: 580, y: FLOOR, dir: -1, pose: 'stand', armF: 0.4, closedEyes: k >= 1 });
    backpack(670, FLOOR, 0.6, BRAND.coral);
    person({ ...DADB, x: 440, y: FLOOR, dir: 1, pose: k > 0.5 ? 'kneel' : 'stand', armF: lerp(0.6, 1.5, k), closedEyes: k >= 1, tilt: 0.1 });
    if (k >= 1) glow(520, FLOOR - 220, 220, '#ffe2a0', 0.5);
  } },
  { ids: ['p1', 'p2', 'p3', 'p4', 'p5'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    prayerPanel(['A PRAYER FOR YOUR CHILD', 'FIRST DAY BACK AT SCHOOL'], [
      ['p1', ['Lord, thank You that You go', 'ahead of my child today.']],
      ['p2', ['Be with them in the classroom,', 'and on the playground.']],
      ['p3', ['When they feel nervous, make them', 'brave. When they feel alone,', 'send a kind friend.']],
      ['p4', ['Help them learn,', 'and help them be kind.']],
      ['p5', ['Bring them home happy tonight.', 'In Jesus\u2019 name, Amen.']],
    ], T, { bg: ['#f2b27a', '#fbe3c4'] });
  } },
  { ids: ['verse'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    daySky(); sun(860, 380, 70);
    hill([[0, 860], [400, 820], [1080, 850]], '#a7cf8f'); ground(FLOOR, '#8fbf7a', '#78a865');
    school(500, FLOOR - 10, 0.9);
    const w = clamp(since('verse') / 7);
    person({ ...KIDB, x: lerp(160, 460, w), y: FLOOR + 40, dir: 1, pose: 'walk', phase: T * 6, s: 0.62, hold() { } });
    verseCard(['\u201cBe strong and courageous. Don\u2019t', 'be afraid. Don\u2019t be dismayed,', 'for Yahweh your God is with', 'you wherever you go.\u201d'], 'Joshua 1:9 \u00b7 WEB', t + 0.2, { y: 200 });
  } },
  { ids: ['action'], zoom: 1.25, cx: 540, cy: 760, draw(t, T) {
    hallway(T, { open: 1 });
    person({ ...DADB, x: 470, y: FLOOR, dir: 1, pose: 'stand', armF: 1.3, tilt: 0.1 });
    person({ ...KIDB, x: 560, y: FLOOR, dir: -1, pose: 'stand', armF: 1.3 });
    backpack(650, FLOOR, 0.6, BRAND.coral);
    heart(515, 560, 0.55 * easeOut((t - 2.6) / 0.5), BRAND.coral);
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
