// node engine/render.js meta   STORY_DIR
// node engine/render.js stills STORY_DIR t1,t2,...   -> STORY_DIR/out/stills/still_<t>.jpg
// node engine/render.js video  STORY_DIR startFrame endFrame out.mp4
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
(async () => {
  const [mode, storyDir] = process.argv.slice(2, 4);
  const S = path.resolve(storyDir), OUT = path.join(S, 'out');
  fs.mkdirSync(OUT, { recursive: true });
  const font = (fam, file, weight, style = 'normal') => `@font-face{font-family:"${fam}";src:url(data:font/ttf;base64,${fs.readFileSync(path.join(ROOT, 'assets/fonts', file)).toString('base64')}) format("truetype");font-weight:${weight};font-style:${style}}`;
  const css = [font('DM Sans', 'DMSans-Regular.ttf', 400), font('DM Sans', 'DMSans-Medium.ttf', 500), font('DM Sans', 'DMSans-Bold.ttf', 700),
    font('Lora', 'Lora-Regular.ttf', 400), font('Lora', 'Lora-Italic.ttf', 400, 'italic'),
    font('Playfair Display', 'PlayfairDisplay-Regular.ttf', 400), font('Playfair Display', 'PlayfairDisplay-Bold.ttf', 700)].join('\n');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  let failed = false;
  p.on('pageerror', e => { failed = true; console.error('PAGE ERROR:', e.message); });
  p.on('console', m => { if (m.type() === 'error') console.error('PAGE:', m.text()); });
  await p.setContent(`<!DOCTYPE html><html><head><style>${css} html,body{margin:0;background:#000}</style></head><body><canvas id="c" width="1080" height="1920"></canvas></body></html>`);
  for (const f of [path.join(ROOT, 'engine/lib.js'), path.join(S, 'scenes.js'), path.join(ROOT, 'engine/core.js')]) await p.addScriptTag({ content: fs.readFileSync(f, 'utf8') + '\n//# sourceURL=' + path.basename(f) });
  await p.evaluate(async () => { for (const f of ['400 40px "DM Sans"', '700 40px "DM Sans"', '500 40px "DM Sans"', 'italic 400 40px Lora', '400 40px Lora', '700 40px "Playfair Display"']) await document.fonts.load(f); });
  if (failed) process.exit(1);
  if (mode === 'meta') { fs.writeFileSync(path.join(OUT, 'scenes.json'), JSON.stringify(await p.evaluate(() => sceneMeta()), null, 1)); await b.close(); return; }
  const tl = JSON.parse(fs.readFileSync(path.join(OUT, 'timeline.json'))), story = JSON.parse(fs.readFileSync(path.join(S, 'story.json')));
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets/logo.png')).toString('base64');
  await p.evaluate(async ([tl, story, logo]) => { await setup(tl, story, logo); }, [tl, story, logo]);
  const grab = async T => Buffer.from((await p.evaluate(T => { renderFrame(T); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, T)).split(',')[1], 'base64');
  if (mode === 'stills') {
    fs.mkdirSync(path.join(OUT, 'stills'), { recursive: true });
    for (const T of process.argv[4].split(',').map(Number)) fs.writeFileSync(path.join(OUT, 'stills', `still_${T.toFixed(2)}.jpg`), await grab(T));
  } else {
    const [a, e, out] = [+process.argv[4], +process.argv[5], process.argv[6]];
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out]);
    for (let f = a; f < e; f++) { const buf = await grab(f / 30); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await b.close(); if (failed) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
