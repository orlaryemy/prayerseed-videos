#!/usr/bin/env bash
# Publish a finished video to the 'videos' branch:  engine/publish.sh stories/<dir>
# Stores videos/<dir>.mp4 and videos/<dir>.txt (caption). The main branch never holds videos.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; S="$(cd "$1" && pwd)"; NAME="$(basename "$S")"
URL="$(git -C "$ROOT" remote get-url origin)"; TMP="$(mktemp -d)"
if git ls-remote --exit-code --heads "$URL" videos >/dev/null 2>&1; then
  git clone -q --depth 1 --branch videos --single-branch "$URL" "$TMP/v"
else
  git init -q -b videos "$TMP/v"; git -C "$TMP/v" remote add origin "$URL"
  printf "# PrayerSeed videos (finished files)\n\nOne MP4 + caption per day. Newest first in index.md.\n" > "$TMP/v/README.md"
fi
mkdir -p "$TMP/v/videos"; cp "$S/out/final.mp4" "$TMP/v/videos/$NAME.mp4"; cp "$S/caption.txt" "$TMP/v/videos/$NAME.txt"
TITLE="$(python3 -c "import json;print(json.load(open('$S/story.json'))['title'])")"
echo "- [$NAME.mp4](videos/$NAME.mp4) · $TITLE · [caption](videos/$NAME.txt)" > "$TMP/v/index.new"
if [ -f "$TMP/v/index.md" ]; then grep -v "](videos/$NAME.mp4)" "$TMP/v/index.md" >> "$TMP/v/index.new" || true; fi
mv "$TMP/v/index.new" "$TMP/v/index.md"
cd "$TMP/v" && git add -A && git -c user.name="PrayerSeed Bot" -c user.email="noreply@anthropic.com" commit -qm "Video: $NAME" && git -c push.negotiate=true push -q -u origin videos
echo "published: https://github.com/orlaryemy/prayerseed-videos/blob/videos/videos/$NAME.mp4"
rm -rf "$TMP"
