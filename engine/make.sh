#!/usr/bin/env bash
# Build a story:  engine/make.sh stories/<slug> [all|prep|stills|video]
#   prep   = voiceover + timeline + music/mix
#   stills = prep, then one still per segment and a contact sheet (out/sheet.jpg)
#   video  = render frames (4 workers) and mux -> out/final.mp4 (+ out/sheet_final.jpg)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; S="$(cd "$1" && pwd)"; MODE="${2:-all}"; OUT="$S/out"; mkdir -p "$OUT"
cd "$ROOT"
prep() { python3 engine/tts.py "$S"; node engine/render.js meta "$S"; python3 engine/audio.py "$S"; }
stills() {
  rm -rf "$OUT/stills"; TS=$(python3 -c "import json;d=json.load(open('$OUT/timeline.json'));print(','.join(f\"{s['start']+s['dur']*0.8:.2f}\" for s in d['segs']))")
  node engine/render.js stills "$S" "$TS"
  python3 - "$OUT" <<'PY'
import sys, glob, os
from PIL import Image
o = sys.argv[1]; fs = sorted(glob.glob(os.path.join(o, 'stills', '*.jpg')), key=lambda f: float(os.path.basename(f)[6:-4]))
cols = 6; rows = (len(fs) + cols - 1) // cols; sheet = Image.new('RGB', (cols * 360, rows * 640), 'black')
for i, f in enumerate(fs): sheet.paste(Image.open(f).resize((360, 640)), ((i % cols) * 360, (i // cols) * 640))
sheet.save(os.path.join(o, 'sheet.jpg'), quality=85); print('sheet:', os.path.join(o, 'sheet.jpg'))
PY
}
video() {
  N=$(python3 -c "import json,math;print(math.ceil(json.load(open('$OUT/timeline.json'))['end']*30))"); Q=$(( (N + 3) / 4 )); pids=()
  for i in 0 1 2 3; do a=$((i*Q)); b=$(( (i+1)*Q < N ? (i+1)*Q : N )); node engine/render.js video "$S" $a $b "$OUT/part$i.mp4" & pids+=($!); done
  for p in "${pids[@]}"; do wait "$p"; done
  printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > "$OUT/parts.txt"
  ffmpeg -v error -y -f concat -safe 0 -i "$OUT/parts.txt" -i "$OUT/mix.wav" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT/final.mp4"
  rm -f "$OUT"/part*.mp4
  ffmpeg -v error -y -i "$OUT/final.mp4" -vf "fps=1/4,scale=240:-1,tile=8x4" -frames:v 1 "$OUT/sheet_final.jpg"
  echo "video: $OUT/final.mp4 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/final.mp4")s)"
}
case "$MODE" in prep) prep;; stills) prep; stills;; video) video;; all) prep; stills; video;; *) echo "unknown mode $MODE"; exit 1;; esac
