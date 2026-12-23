// How to Pray With a Wriggly Toddler — scenes. Panel is 1080 x 1180.
const FLOOR = 1000;
const MUM = { ...MOM, skin: SKIN[0], hair: '#a8532e', hairStyle: 'long', body: '#5f9e8f', legs: '#4b4668' };
const TOT = { ...TODDLER, skin: SKIN[0], hair: '#c06a3a', hairStyle: 'tuft', body: '#f2c14e', legs: '#f2c14e', s: 0.52 };

function lounge(T, mode = 'dusk', dim = 0) {
  wall('#f3e3cc', FLOOR, '#b58763');
  windowFrame(120, 170, 230, 320, mode, T, false);
  frame(470, 220, 150, 120, T);
  hangingLamp(820, 0, 1);
  if (dim > 0) { ctx.fillStyle = rgba('#14203a', dim); ctx.fillRect(-200, -200, W + 400, PH + 400); }
}
// toddler with bouncy arms; wiggle = how wild
function toddler(x, y, T, { dir = 1, pose = 'stand', wiggle = 0, arms, ...rest } = {}) {
  const b = Math.sin(T * 9);
  person({ ...TOT, x, y: y - Math.abs(b) * 14 * wiggle, dir, pose, phase: T * 11,
    armF: arms ? arms[0] : (wiggle ? 2.3 + b * 0.5 : undefined), armB: arms ? arms[1] : (wiggle ? 2.0 - b * 0.5 : undefined), ...rest });
}
function lineCard(label, x, y, a, active) {
  if (a <= 0) return;
  withAlpha(a, () => {
    const s = lerp(0.9, 1, back(a));
    at(x, y, s, () => {
      ctx.font = '700 46px "DM Sans"'; const tw = ctx.measureText(label).width;
      rr(-tw / 2 - 40, -46, tw + 80, 92, 24); shape(active ? '#fffaf1' : '#f6eee0', 4, active ? BRAND.gold : INK);
      text(label, 0, 2, { size: 46, weight: 700, color: active ? BRAND.navy : INK });
    });
  });
}
function bathTub(T) {
  rr(-150, -40, 300, 120, 50); shape('#ffffff');
  circle(-20, -60, 46, TOT.skin); ctx.save(); ctx.translate(-20, -60); hairFront('tuft', TOT.hair); ctx.restore(); circle(-20, -60, 46, null);
  ctx.beginPath(); ctx.arc(-2, -56, 7, 0.2, Math.PI - 0.2); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 7; i++) circle(-120 + i * 40, -40 + Math.sin(T * 3 + i) * 6, 22, '#e6f4fb', 3);
  ellipse(90, -60, 26, 18, '#f6c445', 3); circle(108, -76, 12, '#f6c445', 3);
}
function carSeat(T) {
  rr(-120, -150, 240, 260, 40); shape('#5b6e8f'); rr(-90, -40, 180, 120, 26); shape('#7d90b0');
  circle(0, -70, 50, TOT.skin); ctx.save(); ctx.translate(0, -70); hairFront('tuft', TOT.hair); ctx.restore(); circle(0, -70, 50, null);
  circle(-16, -66, 5, INK, 0); circle(16, -66, 5, INK, 0);
  ctx.beginPath(); ctx.arc(0, -52, 14, 0.2, Math.PI - 0.2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  line(-60, -10, 0, 60, 10, '#2f3a4e'); line(60, -10, 0, 60, 10, '#2f3a4e');
}
function lapScene(T) {
  rr(-200, -40, 400, 160, 30); shape('#6f8fc7');
  person({ ...MUM, x: -40, y: 70, dir: 1, pose: 'sit', sitH: 110, s: 0.62, armF: 1.2, armB: 0.9 });
  person({ ...TOT, x: 30, y: 20, dir: 1, pose: 'sit', sitH: 30, s: 0.36, armF: 2.4 + Math.sin(T * 6) * 0.3, armB: 2.2 });
}

window.SCENES = [
  { ids: ['q'], zoom: 1.15, cx: 560, cy: 720, draw(t, T) {
    lounge(T, 'dusk');
    sofa(470, FLOOR, 440, '#6f8fc7');
    person({ ...MUM, x: 640, y: FLOOR, dir: -1, pose: 'sit', sitH: 172, armF: 0.8, armB: 0.6, tilt: -0.1 });
    const x = 330 + Math.sin(T * 1.6) * 90;
    toddler(x, FLOOR, T, { dir: Math.cos(T * 1.6) > 0 ? 1 : -1, pose: 'run', wiggle: 1 });
    sparkles(x, FLOOR - 200, 160, 120, T, 5, 2, '#ffd36e', 18);
  } },
  { ids: ['mess', 'worry'], zoom: 1.15, cx: 560, cy: 720, draw(t, T) {
    const wo = clamp(since('worry') / 0.6);
    lounge(T, 'dusk', 0.05 + 0.08 * wo);
    table(640, 960, FLOOR - 190);
    person({ ...MUM, x: 330, y: FLOOR, dir: 1, pose: 'pray', closedEyes: wo < 0.5, tilt: wo > 0.5 ? 0.15 : 0 });
    // toddler: praying for ~2 s next to Mum, then runs under the table
    const go = clamp((since('mess') - 1.9) / 1.4);
    if (go <= 0) person({ ...TOT, x: 450, y: FLOOR, dir: -1, pose: 'standPray' });
    else if (go < 1) toddler(lerp(450, 800, ease(go)), FLOOR, T, { dir: 1, pose: 'run', wiggle: 0.6 });
    else { person({ ...TOT, x: 800, y: FLOOR, dir: -1, pose: 'sit', sitH: 26, armF: 2.4 + Math.sin(T * 7) * 0.4, armB: 2.1 });
      if (wo < 0.5) floatingChip('hee hee!', 860, FLOOR - 230, ((since('mess') - 3.4) % 1.6) / 1.6, { blur: false, size: 34, color: BRAND.coral }); }
    if (wo > 0) withAlpha(wo, () => { thoughtBubble(330, 500, 440, 150, null); text('Does this count?', 330, 504, { size: 44, weight: 700, color: BRAND.navy });
      circle(250, 610, 12, '#fffaf1', 4); });
  } },
  { ids: ['turn', 'try'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    lounge(T, 'dusk');
    const come = clamp(t / 1.0);
    person({ ...MUM, x: 420, y: FLOOR, dir: 1, pose: 'sit', sitH: 22, armF: lerp(0.6, 1.5, ease(come)), armB: 1.2, tilt: 0.12 });
    if (come < 1) toddler(lerp(820, 520, ease(come)), FLOOR, T, { dir: -1, pose: 'run', wiggle: 0.5 });
    else person({ ...TOT, x: 505, y: FLOOR - 40, dir: -1, pose: 'sit', sitH: 28, armF: 2.5 + Math.sin(T * 6) * 0.3, armB: 2.3 });
    glow(470, FLOOR - 200, 300, '#ffe2a0', 0.35 * clamp((t - 1) / 1));
    const w = ['short', 'loud', 'joyful'];
    w.forEach((label, i) => { const p = clamp((since('turn') - 1.6 - i * 0.45) / 0.4);
      if (p > 0) withAlpha(p, () => at(250 + i * 290, 580 - (i % 2) * 40, lerp(0.8, 1, back(p)), () => { rr(-110, -44, 220, 88, 44); shape(i === 2 ? BRAND.gold : '#fffaf1', 4); text(label, 0, 2, { size: 44, weight: 700, color: BRAND.navy }); })); });
    sparkles(470, FLOOR - 260, 360, 200, T, 7, 5, '#ffd36e', 22 * clamp((t - 1) / 1));
  } },
  { ids: ['s1'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    sky('#fbefdc', '#f3e0c4');
    const items = [[230, 'ON YOUR LAP', lapScene, 1.6], [540, 'IN THE BATH', bathTub, 2.4], [850, 'IN THE CAR', carSeat, 3.4]];
    items.forEach(([x, label, fn, at0], i) => {
      const p = clamp((t - at0 + 0.4) / 0.5); if (p <= 0) return;
      withAlpha(p, () => {
        const s = lerp(0.85, 1, back(p));
        ctx.save(); ctx.translate(x, 620); ctx.scale(s, s); ctx.translate(-x, -620);
        inset(x, 620, 140, () => at(x, 640, 0.8, () => fn(T)));
        text(label, x, 810, { size: 34, weight: 700, color: BRAND.navy, spacing: '2px' });
        ctx.restore();
      });
    });
    seedling(540, 1060, 0.6, clamp(t / 3), T);
  } },
  { ids: ['s2'], zoom: 1.0, cx: 540, cy: 590, draw(t, T) {
    lounge(T, 'night', 0.1);
    const L = [['Thank You, God!', 2.4], ['Please help me.', 3.3], ['I love You. Amen!', 4.2]];
    L.forEach(([label, at0], i) => { const a = clamp((t - at0 + 0.3) / 0.45); const nxt = L[i + 1] ? t < L[i + 1][1] - 0.3 : true;
      lineCard(`${i + 1}.  ${label}`, 540, 300 + i * 130, a, a > 0 && nxt); });
    person({ ...MUM, x: 430, y: FLOOR, dir: 1, pose: 'pray', closedEyes: true });
    person({ ...TOT, x: 600, y: FLOOR, dir: -1, pose: 'standPray', closedEyes: true });
  } },
  { ids: ['s3'], zoom: 1.2, cx: 540, cy: 740, draw(t, T) {
    lounge(T, 'night', 0.1);
    const hug = t > 3.3;
    person({ ...MUM, x: 420, y: FLOOR, dir: 1, pose: 'kneel', armF: hug ? 1.7 : 0.6, armB: hug ? 1.5 : 0.4, tilt: hug ? 0.2 : 0 });
    if (!hug) {
      const c = Math.sin(T * 10) > 0;
      person({ ...TOT, x: 620, y: FLOOR, dir: -1, armF: c ? 1.6 : 2.0, armB: c ? 1.6 : 1.2 });
      if (t > 1.8) floatingChip('CLAP! = thank you', 640, 640, ((t - 1.8) % 1.5) / 1.5, { blur: false, size: 38, color: BRAND.navy });
      if (c && t > 1.8) sparkles(600, 780, 80, 60, T, 3, 9, '#ffd36e', 18);
    } else {
      person({ ...TOT, x: 520, y: FLOOR, dir: -1, armF: 1.6, armB: 1.5 });
      const p = clamp((t - 3.4) / 0.5);
      heart(480, 600, 0.9 * easeOut(p), BRAND.coral);
      if (p > 0) withAlpha(p, () => text('HUG = I love You', 540, 470, { size: 44, weight: 700, color: BRAND.navy }));
    }
  } },
  { ids: ['why'], zoom: 1.2, cx: 540, cy: 760, draw(t, T) {
    lounge(T, 'night', 0.12);
    glow(540, FLOOR - 220, 340, '#ffe2a0', 0.4);
    person({ ...MUM, x: 420, y: FLOOR, dir: 1, pose: 'pray', closedEyes: true, chestGlow: 0.6 * clamp(t / 1.5) });
    person({ ...TOT, x: 590, y: FLOOR, dir: -1, pose: 'standPray', closedEyes: true, chestGlow: 0.5 * clamp((t - 0.6) / 1.5) });
    sparkles(520, FLOOR - 300, 300, 160, T, 6, 4, '#ffd36e', 20);
  } },
  { ids: ['jesus', 'verse'], from: { zoom: 1.25, cx: 540, cy: 800 }, to: { zoom: 1.0, cx: 540, cy: 590 }, moveDur: 2.6, draw(t, T) {
    duskSky(); sun(820, 640, 70);
    hill([[0, 900], [360, 860], [760, 890], [1080, 850]], '#9cc283');
    ground(990, '#86b36f', '#6f9a5c');
    roundTree(140, 990, 1.1, '#7fae6d'); roundTree(960, 990, 0.9, '#8fbf7a');
    const r = clamp(t / 4);
    person({ ...GIRL, skin: SKIN[2], x: lerp(150, 520, r), y: 990, dir: 1, pose: r < 1 ? 'run' : 'stand', phase: T * 11 });
    person({ ...BOY, skin: SKIN[4], x: lerp(60, 420, r), y: 990, dir: 1, pose: r < 1 ? 'run' : 'stand', phase: T * 11 + 1 });
    toddler(lerp(250, 640, r), 990, T, { pose: r < 1 ? 'run' : 'stand', wiggle: r < 1 ? 0.4 : 0.8 });
    if (since('verse') > -0.2) verseCard(['\u201cAllow the little children', 'to come to me! Don\u2019t', 'forbid them\u2026\u201d'], 'Mark 10:14 \u00b7 WEB', since('verse') + 0.2, { y: 150 });
  } },
  { ids: ['action'], zoom: 1.2, cx: 540, cy: 760, draw(t, T) {
    wall('#c9c6e0', FLOOR, '#8c7262'); windowFrame(680, 170, 240, 330, 'night', T, true);
    ctx.fillStyle = rgba('#14203a', 0.28); ctx.fillRect(-200, -200, W + 400, PH + 400);
    bedWithChild(380, FLOOR, 520, { child: TOT, blanket: '#f2c14e', sleeping: true, glowA: 0.6 });
    zzz(520, 820, T);
    person({ ...MUM, x: 290, y: FLOOR, dir: 1, pose: 'stand', armF: lerp(0.2, 1.2, ease(t / 1.2)), tilt: 0.15, closedEyes: true });
    const L = ['Thank You', 'Please help', 'I love You'];
    L.forEach((l, i) => floatingChip(l, 600 + (i - 1) * 180, 600 - (i % 2) * 50, clamp((t - 0.8 - i * 0.7) / 2.4), { blur: false, size: 36, color: BRAND.navy }));
  } },
  { ids: ['cta'], endcard: true, draw() {} },
];
