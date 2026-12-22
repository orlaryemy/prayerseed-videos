"""Soundtrack + SFX + mix: python3 engine/audio.py STORY_DIR
Needs out/segs.json (tts.py) and out/scenes.json (render.js meta).
Writes out/timeline.json, out/mix.wav (voice+music+sfx) and out/music.wav."""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
S = sys.argv[1]; OUT = os.path.join(S, 'out'); SR = 24000
story = json.load(open(os.path.join(S, 'story.json')))
segs = json.load(open(os.path.join(OUT, 'segs.json')))
scenes = json.load(open(os.path.join(OUT, 'scenes.json')))
# ---- timeline: each segment may set "gap" (pause after it, seconds) ----
t = 0.8; tl = []
for s in segs:
    tl.append({**s, 'start': round(t, 3)}); t += s['dur'] + s.get('gap', 0.42)
END = t + 2.2
json.dump({'segs': tl, 'end': END}, open(os.path.join(OUT, 'timeline.json'), 'w'), indent=1)
SEG = {s['id']: s for s in tl}
N = int(END * SR) + 1
vo = np.zeros(N)
for s in tl:
    a, _ = sf.read(os.path.join(OUT, f"vo_{s['id']}.wav")); i = int(s['start'] * SR); vo[i:i + len(a)] += a[:N - i]
# ---- music: gentle piano + pad, seeded so each video differs a little ----
mcfg = story.get('music', {}); seed = mcfg.get('seed', 1); rng = np.random.default_rng(seed)
# mood 'lullaby' (default for bedtime-story videos, format 'story'): slower, quieter, no busy arpeggio, warmer tone.
MOOD = mcfg.get('mood', 'lullaby' if story.get('format') == 'story' else 'default'); LUL = MOOD == 'lullaby'
def note(f, dur, amp=0.2):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 2.2) * (1 - np.exp(-tt * 200))
    w = sum((0.6 ** k) * np.sin(2 * np.pi * f * (k + 1) * tt * (1 + 0.0004 * k)) for k in range(5)) + 0.3 * np.sin(2 * np.pi * f * 1.002 * tt)
    return amp * w * env
def pad(fs, dur, amp=0.05):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.minimum(1, tt / 1.5) * np.minimum(1, (dur - tt) / 1.5)
    return amp * env * sum(np.sin(2 * np.pi * f * tt + 0.5 * np.sin(2 * np.pi * 0.2 * tt)) + 0.4 * np.sin(2 * np.pi * 2 * f * 1.003 * tt) for f in fs)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def add(buf, sec, a, g=1.0):
    i = int(sec * SR)
    if i >= len(buf) or i < 0: return
    buf[i:i + len(a)] += g * a[:len(buf) - i]
key = int(rng.integers(-3, 3)); bpm = mcfg.get('bpm', int(rng.integers(54, 59)) if LUL else int(rng.integers(66, 73))); beat = 60 / bpm; bar = 4 * beat
PROGS_DARK = [[[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], [[57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 55, 59]], [[50, 53, 57], [53, 57, 60], [48, 52, 55], [55, 59, 62]]]
PROGS_BRIGHT = [[[53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60], [48, 52, 55], [50, 53, 57], [55, 59, 62]], [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]]]
dark = PROGS_DARK[int(rng.integers(len(PROGS_DARK)))]; bright = PROGS_BRIGHT[int(rng.integers(len(PROGS_BRIGHT)))]
tb = SEG[mcfg['brightAt']]['start'] if mcfg.get('brightAt') in SEG else END * 0.55
mus = np.zeros(N + SR * 8); pos = 0.0; bi = 0
while pos < END:
    br = pos >= tb - 0.2; ch = [m + key for m in (bright[bi % len(bright)] if br else dark[bi % len(dark)])]
    add(mus, pos, pad([hz(m - 12) for m in ch], bar * 1.2, 0.045 if br else 0.035))
    add(mus, pos, note(hz(ch[0] - 12), bar * 1.1, 0.10 if LUL else 0.16))
    patt = ([0, 2, 1, 2] if LUL else [0, 1, 2, 3, 2, 1, 2, 3]) if br else ([0, 1, 2, 1] if LUL else [0, 1, 2, 1, 2, 1, 0, 2])
    step = beat if LUL else beat / 2
    for k, p in enumerate(patt):
        m = (ch + [ch[0] + 12])[p] + 12
        add(mus, pos + k * step + rng.normal(0, 0.006), note(hz(m), 3.0 if LUL else 2.5, (0.055 if LUL else 0.09) * (1.0 if k % 2 == 0 else 0.75)))
    if br and bi % 2 == 0 and not LUL:
        for j, m in enumerate([ch[2] + 24, ch[1] + 24]): add(mus, pos + j * beat * 2, note(hz(m), 3, 0.05))
    pos += bar; bi += 1
mus = mus[:N]
ir_t = np.arange(int(2.2 * SR)) / SR; ir = rng.normal(0, 1, len(ir_t)) * np.exp(-ir_t * 2.8); ir /= np.sqrt((ir ** 2).sum())
mus = 0.75 * mus + 0.45 * fftconvolve(mus, ir)[:N]; mus = sosfilt(butter(2, 2800 if LUL else 5000, fs=SR, output='sos'), mus)
tt = np.arange(N) / SR; mus *= np.minimum(1, tt / 2.0) * np.clip((END - tt) / 2.5, 0, 1)
# ---- sfx ----
sfx = np.zeros(N); srng = np.random.default_rng(seed + 100)
def band(dur, lo, hi, decay):
    n = int(dur * SR); x = sosfilt(butter(2, [lo, hi], btype='band', fs=SR, output='sos'), srng.normal(0, 1, n)); t2 = np.arange(n) / SR
    return x * np.exp(-t2 * decay) * np.minimum(1, t2 * 80)
def drip():
    n = int(0.12 * SR); t2 = np.arange(n) / SR; f = 900 + 2500 * t2 / 0.12
    return 0.25 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t2 * 35)
def chime(f0): return sum(note(f0 * r, 2.5, 0.06) for r in [1, 2.0, 3.01])
def whoosh():
    n = int(0.6 * SR); t2 = np.arange(n) / SR
    return sosfilt(butter(2, [300, 2500], btype='band', fs=SR, output='sos'), srng.normal(0, 1, n)) * np.sin(np.pi * t2 / 0.6) ** 2 * 0.12
def pop():
    n = int(0.15 * SR); t2 = np.arange(n) / SR; return 0.3 * np.sin(2 * np.pi * (500 + 900 * np.exp(-t2 * 30)) * t2) * np.exp(-t2 * 30)
def heartbeat():
    out = np.zeros(int(0.9 * SR)); t2 = np.arange(int(0.12 * SR)) / SR; th = 0.5 * np.sin(2 * np.pi * 55 * t2) * np.exp(-t2 * 30)
    out[:len(th)] += th; out[int(0.22 * SR):int(0.22 * SR) + len(th)] += 0.7 * th; return out
def stagger(gen, times):
    parts = [(int(tt * SR), gen(i)) for i, tt in enumerate(times)]; out = np.zeros(max(o + len(a) for o, a in parts))
    for o, a in parts: out[o:o + len(a)] += a
    return out
SFX = {
    'chime': lambda: chime(hz(84)), 'sparkle': lambda: stagger(lambda i: chime(hz([84, 88, 91, 96][i])), [0, 0.25, 0.5, 0.75]),
    'drip': drip, 'drips': lambda: stagger(lambda i: drip(), [k * 0.33 for k in range(10)]),
    'page': lambda: 0.12 * band(0.35, 1500, 6000, 9), 'splash': lambda: 0.18 * band(1.2, 300, 3000, 3), 'whoosh': whoosh, 'pop': pop,
    'wind': lambda: 0.08 * band(3.0, 200, 1200, 0.6), 'heartbeat': heartbeat, 'knock': lambda: stagger(lambda i: 0.4 * band(0.08, 100, 900, 40), [0, 0.22, 0.44]),
}
for sc in scenes[1:]:
    add(sfx, SEG[sc['ids'][0]]['start'] - 0.35, whoosh())
    if sc.get('endcard'): add(sfx, SEG[sc['ids'][0]]['start'] + 0.2, SFX['sparkle'](), 0.8)
for c in story.get('sfx', []):
    add(sfx, SEG[c['at']]['start'] + c.get('offset', 0), SFX[c['type']](), c.get('gain', 1.0))
# ---- mix: duck the music under the voice ----
env = np.convolve(np.abs(vo), np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same'); duck = 1 - 0.45 * np.clip(env / 0.02, 0, 1)
bed = mus * (0.38 if LUL else 0.55) * duck; fx = sfx * (0.6 if LUL else 1.0)
def _db(x): return 20 * np.log10(max(float(np.sqrt(np.mean(x ** 2))), 1e-9))
def _win(x, sec=0.4): k = int(sec * SR); return np.sqrt(np.convolve(x ** 2, np.ones(k) / k, 'same'))
speech = env > 0.004
# ---- level rules (owner: soundtrack never too loud; sound effects never overshadow the soundtrack) ----
# 1) music under the voice at least 15 dB below the voice (the lullaby mood already sits at about -16 dB: unchanged)
v_db = _db(vo[speech]); over = _db(bed[speech]) - (v_db - 15.0)
if over > 0: bed *= 10 ** (-over / 20)
# 2) any sound effect, over a 0.4 s window, at most 3 dB above the music's average level and 12 dB below the voice
cap = 10 ** (min(_db(bed) + 3.0, v_db - 12.0) / 20)
fw = _win(fx); g = np.minimum(1.0, cap / np.maximum(fw, 1e-9)); k = int(0.08 * SR); g = np.convolve(g, np.ones(k) / k, 'same'); fx = fx * g
fw = _win(fx)
print(f"levels: voice {v_db:.1f} dB | music under voice {_db(bed[speech]):.1f} | music in gaps {_db(bed[~speech]):.1f} | loudest sfx {20*np.log10(fw.max()+1e-9):.1f}")
mix = vo + bed + fx; mix /= np.max(np.abs(mix)) * 1.12
sf.write(os.path.join(OUT, 'mix.wav'), mix, SR); sf.write(os.path.join(OUT, 'music.wav'), mus / np.max(np.abs(mus)) * 0.8, SR)
print(f'timeline {END:.1f}s, {len(tl)} segments, {len(scenes)} scenes')
