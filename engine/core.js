// Engine core: timeline, scenes, captions, end card, frame rendering.
// A story provides window.SCENES = [{ ids:[segment ids], zoom, cx, cy, draw(t, T) }, ...]
// t = seconds since the scene started, T = absolute time. Helpers: st(id), se(id), since(id).
/* global SCENES */
const canvas = document.getElementById('c');
const main = canvas.getContext('2d');
const offA = Object.assign(document.createElement('canvas'), { width: W, height: PH });
const offB = Object.assign(document.createElement('canvas'), { width: W, height: PH });
let TL = null, SEG = {}, END = 0, STORY = null, LOGO = null;
const CAPTION_BG = BRAND.cream;

function st(id) { if (!SEG[id]) throw new Error('unknown segment ' + id); return SEG[id].start; }
function se(id) { return SEG[id].start + SEG[id].dur; }
let _T = 0;
function since(id) { return _T - st(id); }

function setup(tl, story, logoDataUrl) {
  TL = tl; END = tl.end; STORY = story; tl.segs.forEach(s => { SEG[s.id] = s; });
  if (logoDataUrl) { LOGO = new Image(); LOGO.src = logoDataUrl; }
  SCENES.forEach(sc => { sc.t0 = st(sc.ids[0]) - 0.35; });
  SCENES.forEach((sc, i) => {
    sc.t1 = i < SCENES.length - 1 ? SCENES[i + 1].t0 : END + 1;
    sc.tags = sc.ids.filter(id => SEG[id].tag).map(id => ({ text: SEG[id].tag, t: st(id) }));
  });
  SCENES[0].t0 = -1;
  return LOGO ? new Promise(r => { LOGO.onload = r; }) : null;
}
function sceneMeta() { return SCENES.map(s => ({ ids: s.ids, endcard: !!s.endcard })); }

function drawScene(sc, T, target) {
  ctx = target.getContext('2d'); LW = 5; ctx.save(); ctx.clearRect(0, 0, W, PH);
  const t = T - sc.t0, d = sc.t1 - sc.t0;
  // camera: either a fixed framing (zoom,cx,cy) with a slow push-in, or a move from -> to.
  let z, cx, cy;
  if (sc.from && sc.to) { const p = ease(t / (sc.moveDur || d)); z = lerp(sc.from.zoom, sc.to.zoom, p); cx = lerp(sc.from.cx, sc.to.cx, p); cy = lerp(sc.from.cy, sc.to.cy, p); }
  else { z = (sc.zoom || 1) * (1 + 0.04 * clamp(t / d)); cx = sc.cx || 540; cy = sc.cy || PH / 2; }
  cx = clamp(cx, 540 / z, W - 540 / z); cy = clamp(cy, (PH / 2) / z, PH - (PH / 2) / z);
  ctx.translate(540, PH / 2); ctx.scale(z, z); ctx.translate(-cx, -cy);
  sc.draw(t, T);
  ctx.restore();
  if (!sc.noTags) for (const tg of sc.tags) tag(tg.text, T - tg.t);
  ctx = main;
}

// ---------- captions ----------
function norm(w) { return w.toLowerCase().replace(/[^a-z0-9']/g, ''); }
function wrapWords(cur, font, maxW, m = main) {
  m.font = font; const sp = m.measureText(' ').width;
  const words = cur.text.split(' '); const lines = []; let ln = [], lw = 0, acc = 0;
  words.forEach(w => { const ww = m.measureText(w).width; if (lw + ww > maxW && ln.length) { lines.push(ln); ln = []; lw = 0; } ln.push({ w, ww, c0: acc }); lw += ww + sp; acc += w.length + 1; });
  lines.push(ln); return { lines, sp };
}
function drawWords(cur, T, { y, size = 58, color = '#1A1A2E', dim = '#e2dacd', hlColor = BRAND.goldText, negColor = '#5d7fa3', maxW = 880, alpha = 1, m = main }) {
  const font = `700 ${size}px "DM Sans"`; const { lines, sp } = wrapWords(cur, font, maxW, m);
  const tot = cur.text.length, hl = (cur.hl || []).map(norm), neg = (STORY.neg || []).map(norm);
  const lh = size * 1.36, y0 = y - (lines.length - 1) * lh / 2;
  m.font = font; m.textBaseline = 'middle';
  lines.forEach((l, li) => {
    const total = l.reduce((a, b) => a + b.ww, 0) + sp * (l.length - 1); let x = 540 - total / 2;
    l.forEach(o => {
      const rt = cur.start + cur.dur * 0.92 * (o.c0 / tot); const a = clamp((T - rt) / 0.22);
      const nw = norm(o.w); const col = hl.includes(nw) ? (neg.includes(nw) ? negColor : hlColor) : color;
      m.globalAlpha = alpha; m.fillStyle = mixc(dim, col, a);
      if (a > 0 && a < 1) { m.save(); m.filter = `blur(${(1 - a) * 4}px)`; m.fillText(o.w, x, y0 + li * lh); m.restore(); }
      else m.fillText(o.w, x, y0 + li * lh);
      x += o.ww + sp;
    });
  });
  m.globalAlpha = 1;
}
function currentSeg(T) { let cur = null; for (const s of TL.segs) if (T >= s.start - 0.05) cur = s; return cur; }
function caption(T) {
  const cur = currentSeg(T); if (!cur) return;
  const next = TL.segs[TL.segs.indexOf(cur) + 1];
  let fade = 1; if (next) fade = clamp((next.start - 0.05 - T) / 0.18); else fade = clamp((END - 0.6 - T) / 0.5);
  drawWords(cur, T, { y: 1360, alpha: fade });
}
function watermark() {
  if (!LOGO) return; main.save(); main.globalAlpha = 0.85;
  main.drawImage(LOGO, 806, 52, 52, 52);
  main.font = '700 30px "DM Sans"'; main.fillStyle = 'rgba(255,255,255,.95)'; main.textBaseline = 'middle'; main.textAlign = 'left';
  main.shadowColor = 'rgba(0,0,0,.35)'; main.shadowBlur = 8; main.fillText('PrayerSeed', 864, 79); main.restore();
}

// ---------- built-in end card (full screen). Use as the last scene: { ids:['cta'], endcard:true } ----------
function endcard(sc, T, m = main) {
  const t = T - sc.t0; ctx = m; LW = 5;
  const g = m.createLinearGradient(0, 0, 0, H); g.addColorStop(0, BRAND.navyDark); g.addColorStop(0.55, BRAND.navy); g.addColorStop(1, BRAND.navy2); m.fillStyle = g; m.fillRect(0, 0, W, H);
  for (const s of STARS) { m.globalAlpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(T * s.f + s.p)); circle(s.x, s.y * 1.6, s.r, '#fff8e0', 0); } m.globalAlpha = 1;
  const a = easeOut(t / 0.8), sc2 = lerp(0.7, 1, back(t / 0.9));
  for (let i = 0; i < 3; i++) { const p = ((t * 0.35 + i / 3) % 1); m.save(); m.globalAlpha = (1 - p) * 0.4 * a; m.beginPath(); m.arc(540, 640, 220 + p * 220, 0, 7); m.lineWidth = 2.5; m.strokeStyle = BRAND.gold; m.stroke(); m.restore(); }
  glow(540, 640, 420, BRAND.gold, 0.35 * a);
  if (LOGO) { m.save(); m.globalAlpha = a; m.translate(540, 640); m.scale(sc2, sc2); m.drawImage(LOGO, -210, -210, 420, 420); m.restore(); }
  text('PrayerSeed', 540, 960, { size: 112, weight: 700, family: 'Playfair Display', color: '#F0EDE8', alpha: clamp((t - 0.4) / 0.5) });
  text('Covering Your Children in Prayer', 540, 1060, { size: 50, weight: 400, family: 'Lora', italic: true, color: BRAND.goldLight, alpha: clamp((t - 0.8) / 0.5) });
  const pa = clamp((t - 1.2) / 0.5);
  if (pa > 0) { m.save(); m.globalAlpha = pa; m.beginPath(); m.roundRect(170, 1160, 740, 92, 46); const gg = m.createLinearGradient(170, 0, 910, 0); gg.addColorStop(0, BRAND.gold); gg.addColorStop(1, BRAND.goldLight); m.fillStyle = gg; m.fill(); m.restore(); text('Free on the App Store & Google Play', 540, 1207, { size: 36, weight: 700, color: BRAND.navyDark, alpha: pa }); }
  const cur = currentSeg(T); if (cur && sc.ids.includes(cur.id)) drawWords(cur, T, { y: 1460, size: 50, color: '#F0EDE8', dim: '#3c587a', hlColor: BRAND.goldLight, maxW: 860, m });
  ctx = main;
}

const _end = document.createElement('canvas'); _end.width = W; _end.height = H;
function renderFrame(T) {
  _T = T;
  main.fillStyle = CAPTION_BG; main.fillRect(0, 0, W, H);
  let i = SCENES.findIndex(s => T >= s.t0 && T < s.t1); if (i < 0) i = SCENES.length - 1;
  const sc = SCENES[i], prev = SCENES[i - 1], xf = 0.45, inXf = prev && T - sc.t0 < xf;
  if (sc.endcard) {
    if (inXf) { renderNormal(prev, T); const c2 = _end.getContext('2d'); c2.clearRect(0, 0, W, H); endcard(sc, T, c2); main.globalAlpha = ease((T - sc.t0) / xf); main.drawImage(_end, 0, 0); main.globalAlpha = 1; }
    else endcard(sc, T);
  } else {
    drawScene(sc, T, offA); main.drawImage(offA, 0, 0);
    if (inXf && !prev.endcard) { drawScene(prev, T, offB); main.globalAlpha = 1 - ease((T - sc.t0) / xf); main.drawImage(offB, 0, 0); main.globalAlpha = 1; }
    finishNormal(T);
  }
  coverTitle(T);
  const fi = 1 - clamp(T / 0.5), fo = clamp((T - (END - 0.7)) / 0.7), f = Math.max(fi, fo);
  if (f > 0) { main.fillStyle = `rgba(10,16,28,${f})`; main.fillRect(0, 0, W, H); }
}
// Cover title (story.cover = {kicker, lines[]}): bold title over the opening ~2.6 s, so TikTok's cover frame
// (thumbnailOffset 1.2 s in buffer_post.py) shows what the video is. Fades out before the story takes over.
function coverTitle(T) {
  const c = STORY && STORY.cover; if (!c) return;
  const a = T < 2.0 ? 1 : 1 - clamp((T - 2.0) / 0.6); if (a <= 0) return;
  const lines = c.lines || [], size = lines.some(l => l.length > 20) ? 74 : 86, lh = size * 1.14;
  const h = 120 + lines.length * lh + 40, y = 250, x = 90, w = 900;
  main.save(); main.globalAlpha = a; main.translate(540, y + h / 2); const sc = lerp(0.96, 1, easeOut(T / 0.6)); main.scale(sc, sc); main.translate(-540, -(y + h / 2));
  main.shadowColor = 'rgba(13,27,42,.35)'; main.shadowBlur = 40; main.shadowOffsetY = 12;
  main.beginPath(); main.roundRect(x, y, w, h, 36); main.fillStyle = 'rgba(255,250,241,.96)'; main.fill(); main.shadowColor = 'transparent';
  main.lineWidth = 4; main.strokeStyle = rgba(BRAND.gold, .8); main.stroke();
  main.textAlign = 'center'; main.textBaseline = 'middle';
  if (c.kicker) { main.font = '700 34px "DM Sans"'; main.letterSpacing = '5px'; main.fillStyle = BRAND.goldText; main.fillText(c.kicker.toUpperCase(), 540, y + 72); main.letterSpacing = '0px'; }
  main.font = `700 ${size}px "Playfair Display"`; main.fillStyle = BRAND.navy;
  lines.forEach((l, i) => main.fillText(l, 540, y + 130 + lh * (i + 0.5)));
  main.restore();
}
function renderNormal(sc, T) { drawScene(sc, T, offA); main.drawImage(offA, 0, 0); finishNormal(T); }
function finishNormal(T) {
  const g = main.createLinearGradient(0, PH - 140, 0, PH + 30); g.addColorStop(0, rgba(CAPTION_BG, 0)); g.addColorStop(1, rgba(CAPTION_BG, 1)); main.fillStyle = g; main.fillRect(0, PH - 140, W, 172);
  caption(T); watermark();
  const v = main.createRadialGradient(540, 960, 600, 540, 960, 1250); v.addColorStop(0, 'rgba(40,40,60,0)'); v.addColorStop(1, 'rgba(40,40,60,.18)'); main.fillStyle = v; main.fillRect(0, 0, W, H);
}
window.renderFrame = renderFrame; window.setup = setup; window.sceneMeta = sceneMeta;
