"""Voiceover: python3 engine/tts.py STORY_DIR  -> out/vo_<id>.wav + out/segs.json"""
import json, os, sys, re
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
S = sys.argv[1]; OUT = os.path.join(S, 'out'); os.makedirs(OUT, exist_ok=True)
M = os.environ.get('PS_MODELS', os.path.expanduser('~/.cache/prayerseed/models'))
story = json.load(open(os.path.join(S, 'story.json')))
voice = story.get('voice', 'am_michael'); speed = story.get('speed', 0.92)
k = Kokoro(os.path.join(M, 'kokoro-v1.0.onnx'), os.path.join(M, 'voices-v1.0.bin'))
out = []
for s in story['segments']:
    say = s.get('say', s['text'])
    say = re.sub(r'["“”]', '', say).replace('PrayerSeed', 'Prayer Seed')
    a, sr = k.create(say, voice=voice, speed=s.get('speed', speed), lang='en-gb' if voice.startswith('b') else 'en-us')
    nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - 800):nz[-1] + 1600]
    sf.write(os.path.join(OUT, f"vo_{s['id']}.wav"), a, sr)
    out.append({**s, 'dur': round(len(a) / sr, 3)})
    print(f"{s['id']:>10} {len(a)/sr:5.2f}s  {say}")
json.dump(out, open(os.path.join(OUT, 'segs.json'), 'w'), indent=1)
