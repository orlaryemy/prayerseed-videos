#!/usr/bin/env bash
# One-time setup per machine/session (about 1-2 minutes). Safe to re-run.
set -euo pipefail
pip install -q kokoro-onnx soundfile scipy pillow 2>&1 | grep -v -i "warning" || true
M="${PS_MODELS:-$HOME/.cache/prayerseed/models}"; mkdir -p "$M"
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$M/$f" ] || curl -sSL --retry 4 -o "$M/$f" "$base/$f"; done
node -e "require('playwright')" 2>/dev/null || { echo "playwright missing: npm i -g playwright (do not run 'playwright install')"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg missing"; exit 1; }
echo "setup ok (models in $M)"
