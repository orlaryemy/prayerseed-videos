# PrayerSeed daily video — runbook

This repo makes one short vertical video (1080x1920, 60-90 s) a day for PrayerSeed's TikTok
(later Instagram Reels and Facebook): an animated parable or Bible story for Christian parents,
with word-by-word captions, a voiceover, an original soundtrack, and a PrayerSeed end card.

**Read `memory.md` first**: the owner's decisions and everything learned so far. Then read `content/formats.md` (the five formats and which one runs on which weekday), `content/style.md` (how to write one)
and `content/captions.md` (caption + hashtags) before writing. Videos go out Monday to Saturday; there is no Sunday run.

## Daily run (do all of it, in order, without asking questions)

0. Post EVERY day (owner, 2026-12-23: "we need to be posting everyday"). The scheduled evening run always makes and
   posts one video, Monday to Saturday. Skip it only if `content/plan.json` already has an item done with today's UK date
   and `"slot": "evening"`. A video made earlier the same day at the owner's request (`"slot": "extra"`) does NOT replace
   the evening post: make the next topic anyway, in folder `stories/YYYY-MM-DD-2-<slug>/`. When marking an item done
   (step 6), set `"slot"`: `"evening"` for the scheduled run, `"extra"` for any other run.
1. `bash setup.sh` (installs Python deps and downloads the voice model; ~1-2 min).
2. Find today's format (UK weekday, `content/formats.md`), then pick the topic from `content/plan.json` (rules in its
   `_note`). Use the topic as a starting point; you write the video in that format's shape. Keep the plan topped up per its `_note`.
   **Mondays only, first (you are also the social media manager):** run `python3 engine/stats.py`
   (writes `content/performance.md`), read it, and add a dated entry to `content/review.md`: which formats and
   hooks got the most views, average watch time and shares, and what you'll change. Then act on it in
   `content/plan.json`: reorder the `todo` items, add ideas like the winners, and drop or rework ideas like the
   weakest. Keep the weekday rotation in `content/formats.md` unless one format has clearly under-performed for
   3+ weeks; then you may give its slot to the best format, and note why in `review.md`. With little data
   (first weeks, under ~200 views a post), change nothing big; just note it. Commit these files with the day's video.
3. Create `stories/YYYY-MM-DD-<slug>/` with:
   - `story.json` — segments, tags, highlights, gaps, music seed (use the date as a number), sfx cues.
     Always set `"format"` (scripture|prayer|tip|story|app); `story` gets the soft lullaby music automatically
     (owner's request). Always set `"cover": {"kicker": "Bedtime prayer", "lines": ["A prayer for your child", "scared of the dark"]}`:
     2 short lines (max ~24 characters each) with the search phrase; it shows over the first 2.6 s and becomes the TikTok cover.
     Copy the shape of the newest story in `stories/`.
   - `scenes.js` — `window.SCENES = [...]`, one entry per scene; the last is `{ ids:['cta'], endcard:true, draw(){} }`.
   - `caption.txt` — per `content/captions.md`.
   Verify the verse: `python3 engine/verse.py "Book C:V"` and quote it exactly (WEB).
4. Preview: `bash engine/make.sh stories/<dir> stills`, then **look at** `stories/<dir>/out/sheet.jpg`
   with the Read tool. Fix anything wrong: characters cut off by the camera, overlapping props,
   text running off screen, tags covering faces, wrong-looking poses, caption typos. Re-run until clean.
5. Render: `bash engine/make.sh stories/<dir> video`, then look at `out/sheet_final.jpg`.
6. Mark the plan item `done` (date + story path). Commit (`story.json`, `scenes.js`, `caption.txt`,
   `content/plan.json`; `out/` is git-ignored) to `main` and push.
7. Publish: `bash engine/publish.sh stories/<dir>` (stores the MP4 + caption on the `videos` branch and
   prints its link; GitHub Releases are not available to these sessions).
8. Post to TikTok: `python3 engine/buffer_post.py stories/<dir>` (uploads to Buffer and publishes now, with
   TikTok's AI-generated label on). The Buffer key is injected by the network proxy of the PrayerSeed cloud
   environment; never ask for it or write it anywhere. If posting fails, retry once; if it still fails,
   deliver anyway and say clearly that it was NOT posted and why, so the owner can post by hand.
8b. Website page (only `prayer` and `story` videos): add the companion page to www.prayerseed.app/prayers.
   Attach the site repo if it isn't (add_repo orlaryemy/prayerseed-web, push access), then write
   `~/prayerseed-web/content/prayers/<slug>.html`, copying the newest file there: JSON header (title, seo_title <= 60 chars,
   description <= 155, published = today, tag, `tiktok` = the live link from step 8, keywords = the search phrases parents
   type), then 350-600 words: short lead, the prayer (or the story retold) in `<blockquote class="prayer">`, the verse
   (WEB), 3-4 practical tips, and a 2-question `faq-block`. Slug = the main search phrase, e.g.
   `prayer-for-child-starting-exams`, `noahs-ark-bedtime-story-for-kids`. Then
   `bash engine/web_page.sh stories/<dir> <slug> <seconds>` (seconds = a frame that shows the prayer card or the best
   illustration). Never invent facts; no medical claims beyond "talk to your GP". If this step fails, say so in delivery
   but don't block the video.
9. Deliver: send the mp4 with SendUserFile (status proactive), and end with: whether it was posted to TikTok, the website page link (if any),
   the caption text in a code block, the video link from step 7, and (only if not posted) a reminder to post it
   by hand with the AI-generated label on.

10. Learn and improve (every run, before delivering): update `memory.md` with what you learned today (anything
   that went wrong and how you fixed it, what looked good, owner feedback, performance findings) and log ONE
   small improvement you made this run in its "Improvement log": e.g. move a good scene helper into lib.js, fix a
   recurring layout issue, add a character preset, improve a caption pattern, or try one item from its "Ideas
   backlog". Keep improvements small and safe (re-render stills to check nothing broke). Never change the owner's
   decisions listed at the top of memory.md. When the owner gives feedback in this session, record it there too.
   Commit `memory.md` with the day's files.

If something breaks, fix it and keep going; a late video beats no video. If the render truly fails,
deliver the stills sheet and say what failed.

## Scenes: how to draw

Panel = 1080 x 1180 px (captions live below it). `draw(t, T)`: `t` = seconds since the scene
started, `T` = absolute seconds. Timing helpers: `st(id)`, `se(id)`, `since(id)` (seconds since
segment `id` started; negative before). Easing: `ease`, `easeOut`, `easeIn`, `back`, `clamp`, `lerp`.

Camera per scene: `zoom`, `cx`, `cy` (slow push-in is automatic), or `from:{zoom,cx,cy}, to:{...}, moveDur`.
At zoom z, the visible area is about 1080/z wide and 1180/z tall around (cx, cy): keep the action inside it.

Everything is in `engine/lib.js`. Most useful:
- People: `person({...MOM|DAD|GIRL|BOY|TODDLER|TEEN|TEEN_GIRL|GRANDMA|GRANDPA, x, y, dir, pose, ...})`
  poses `stand|walk|run|sit|kneel|pray|standPray`; `phase: T*6` (walk) / `T*11` (run); `armF`, `armB`
  (radians, + = forward, ~1.3 = holding out, ~2.6 = raised); `tilt`, `lean`, `sitH`, `hold(){...}`
  (draw in hand), `chestGlow`, `closedEyes`, `alpha`, and any preset field (`body`, `hair`, `skin`, `s`).
  Feet are at (x, y). Floor is usually y = 960-1000.
- `bedWithChild(x, floorY, w, {child, glowA})`, `zzz(x, y, T)`
- Sets: `wall(col, floorY, floorCol)`, `windowFrame(x,y,w,h,'day|night|dawn|dusk|rain',T,arch)`, `shelf`, `frame`,
  `hangingLamp`, `floorLamp`, `table`, `chair`, `sofa`, `mug`, `clock`, `calendar`, `backpack`, `toyBlocks`
- Outdoors: `daySky`, `dawnSky`, `duskSky`, `nightSky(T)`, `sun`, `moon`, `cloud`, `birds`, `rain`, `ground`,
  `hill`, `mountains`, `pine`, `roundTree`, `fence`, `flowers`, `house`, `church`, `school`, `river`
- Faith/brand: `bibleOpen(x, y, w, flip, glowA)`, `bibleClosed`, `lightRays`, `seedling(x, y, s, growth 0..1, T)`
  (the PrayerSeed sprout), `leaf`, `soilSection(y, growth)` (roots cross-section), `heart`
- UI/text: `tag(label, t)` (auto from story `tag`), `verseCard(lines, ref, t)`, `messageCard`, `speechBubble`,
  `thoughtBubble`, `floatingChip`, `questionMark`, `worryScribble`, `inset(x, y, r, fn)`, `text(...)`
- Primitives: `circle`, `ellipse`, `rect`, `rr`+`shape`, `poly`, `line`, `glow`, `sparkle`, `sparkles`, `at(x, y, s, fn)`, `withAlpha`
- Colours: `BRAND.navy|navy2|gold|goldText|coral|cream|green|leaf`, `INK`, `SKIN[0..4]` (vary skin tones across videos).

Story `sfx` types: `chime sparkle drip drips page splash whoosh pop wind heartbeat knock`
(`{at, offset, type, gain}`). Scene-change whooshes and the end-card chime are automatic.

## Don'ts
- Don't change the voice (`am_michael`, speed 0.92): the owner picked it.
- Don't recreate other creators' videos or characters; don't invent true-story claims or statistics.
- Don't commit `out/`, models or videos to `main` (videos go to the `videos` branch via publish.sh).
