#!/usr/bin/env bash
# Publish the website companion page for a prayer/story video on www.prayerseed.app/prayers.
#   bash engine/web_page.sh stories/<dir> <page-slug> <poster-seconds>
# Before running, write  $WEB/content/prayers/<page-slug>.html  (copy the newest file there for the shape).
# Needs the orlaryemy/prayerseed-web repo attached to the session (add_repo, push access).
set -euo pipefail
STORY=${1%/}; SLUG=$2; AT=${3:-5}
WEB=${WEB:-$( [ -d /home/user/prayerseed-web/.git ] && echo /home/user/prayerseed-web || echo $HOME/prayerseed-web )}
[ -d "$WEB/.git" ] || git clone -q https://github.com/orlaryemy/prayerseed-web "$WEB"
cd "$WEB" && git pull -q --rebase origin main && cd - >/dev/null
[ -f "$WEB/content/prayers/$SLUG.html" ] || { echo "write $WEB/content/prayers/$SLUG.html first"; exit 1; }
mkdir -p "$WEB/prayers/img"
ffmpeg -v error -y -ss "$AT" -i "$STORY/out/final.mp4" -frames:v 1 -vf scale=540:960 -q:v 4 "$WEB/prayers/img/$SLUG.jpg"
cd "$WEB"
python3 scripts/build.py
git add -A
git -c user.name="PrayerSeed Bot" -c user.email="noreply@anthropic.com" commit -qm "Prayer page: $SLUG"
git -c push.negotiate=true push -q origin main
sleep 60
echo "live: $(curl -s -o /dev/null -w '%{http_code}' --max-time 30 https://www.prayerseed.app/prayers/$SLUG) https://www.prayerseed.app/prayers/$SLUG"
bash scripts/indexnow.sh || true
