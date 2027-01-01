# PrayerSeed videos: memory

Read this at the start of every run, and update it at the end (step 10 in CLAUDE.md). It is how this project
keeps learning from one day to the next. Keep it short and useful: replace or merge stale notes, don't
just pile them up. Newest learnings at the top of each section. Date every entry (UK date).

## Owner's decisions (never change these without the owner asking)
- Voice: Kokoro `am_michael`, speed 0.92. The owner rejected slower/deeper versions (onyx) as "too slow, worse".
- Post Monday to Saturday at about 18:20 UK time, automatically, with no review step. No Sunday post.
- 2026-12-23: Owner: "we need to be posting everyday". The evening post must ALWAYS go out (Mon-Sat). An early or
  extra video never replaces it (CLAUDE.md step 0, plan items carry `slot`: evening|extra). On 23 Dec the owner asked
  for two videos: one made at 01:40 (extra) and the usual evening one.
- Five formats in a weekly rotation (content/formats.md): scripture, prayer, tip, story, prayer, app/story.
- Hashtags: always #PrayerSeed plus the owner's list (content/captions.md).
- The owner wants everything automated and the project to keep improving day after day.
- TikTok @prayerseed is a new account (first posts 22 Dec 2026). Growth is expected to be slow at first; be patient.
- Instagram and Facebook will come later; the owner will say when (connect in Buffer, then add to the daily run).
- UK audience: say "Mum", British spelling.
- 2026-12-22: Bedtime-story videos must have SOFTER music: story.json `"format": "story"` switches audio.py to the
  `lullaby` mood (slower, fewer notes, warmer, about 30% quieter, softer sound effects). Don't make it louder.
  Owner approved it ("softer and better"): DON'T EDIT the lullaby music.
- 2026-12-22: Owner: the soundtrack must never be too loud, and sound effects must never overshadow the soundtrack.
  audio.py now enforces this on every video: music under the voice at least 15 dB below the voice; each sound
  effect (0.4 s window) at most 3 dB above the music's average and 12 dB below the voice. Check the
  `levels:` line printed by audio.py each run. Never loosen these limits.
- 2026-12-22: The owner made Claude the social media manager, with permission to update this memory and to try
  new things on the account. Run experiments one or two at a time, log them below, judge them at Monday reviews.

## What works (creative)
- 2026-12-26: First `app` demo: problem (blank mind at bedtime) -> phone screens (Night prayer by name, home screen
  with Morning/Midday/Night, verse highlighted, three phones for three children) -> child asleep hearing her name.
  Keep the in-app prayer text matched to its slot (no 'as they sleep' on a Morning prayer).
- 2026-12-24: Nativity bedtime story (Luke 2) drew well with new scene helpers: star(), stable(), manger(), sheep(),
  angel(), campfire() in stories/2026-12-24-christmas-eve-nativity/scenes.js. Reuse them for Easter or other Bible stories.
- 2026-12-23: First `tip` video (wriggly toddler): STEP 1-3 tags, inset circles for 'where' (lap/bath/car), numbered line
  cards for the 3-line prayer. Reusable shape for tips.
- 2026-12-22: Prayer format: a short relatable scene (child scared of the dark), then the prayer read slowly on a
  screenshot-friendly card that fills in line by line, then the verse, then "Save this prayer". Full prayer in the
  caption so people can copy it.
- 2026-12-20: Parables with one strong visual metaphor (seed and roots, gift box of prayer notes, two coins) read well.
- Hook = the parent's real question or search phrase in the first sentence, under 4 seconds.

## What to avoid / lessons (creative)
- 2026-12-22: Don't put decorative props (the sprout) where text may grow; the prayer card's last lines collided with it.
- 2026-12-22: The watermark sits at the top right (y 52-80); keep cards and tags below y 120 near the right edge.
- 2026-12-20: Fences and busy props behind characters clutter the frame; keep backgrounds simple.

## Technical lessons
- 2027-01-01: buffer_post.py printed 'NOT POSTED: status sending' after its 10-min wait, but the post went out ~2 min later.
  Before retrying, query the latest Buffer post: if it's 'sending', wait (don't create a duplicate).
- 2027-01-01: `backpack(x, y)` draws upward from y: put it on the floor (y = FLOOR) beside a child; it can't be 'worn'.
  Seasonal items: an 'after' date that equals today counts; make time-sensitive ones before the event (school return ~5 Jan).
- 2026-12-31: Bible-land men in robes: any preset + `dress: true` and legs = body colour. Watch background trees and animals
  (roundTree, pig) landing on top of people; place them away from the person's x.
- 2026-12-30: Only the bundled fonts work (DM Sans, Lora, Playfair Display); 'Caveat' is not loaded. `sparkles(cx, cy, w, h, T, n, seed)`
  needs a box size. `mountains()` in beige reads as pyramids: use green `hill()` for Bible-land scenes unless Egypt is meant.
  People at x 150/940 are cut off at zoom 1.15; at zoom ~1.05 keep them at x 250-840.
- 2026-12-29: Re-running web_page.sh once failed with 'Error opening input file stories/.../final.mp4'; passing the absolute
  story path fixed it. Use the absolute path when re-running.
- 2026-12-29: `thoughtBubble(x, y, w, h, drawFn)` takes a draw function, not text. `chair()` seat is at floor-100: use sitH ~104
  for someone sitting on it (150 makes them float and look taller than a standing adult).
- 2026-12-28: At zoom 1.25 around cy 760 the top ~290 px is off screen: wall props (calendar) need y >= 320.
- 2026-12-26: An app video with 9 short segments came out at 40 s (under the 45 s minimum); aim for 11+ segments / 140+ words.
  JS regex flags must touch the slash (`/x/g`, not `/x/ g`), or the whole scenes.js fails to load (PAGE ERROR).
- 2026-12-25: Four people on one sofa: space them about 110-140 px apart and keep parents' armF <= 1.0, or arms and legs
  pile onto the children. Don't lay a 'blanket' rectangle over sitting children: it hides them.
- 2026-12-24: The site repo is cloned at /home/user/prayerseed-web ($HOME is /root): web_page.sh now finds it there.
- 2026-12-24: Arms above ~1.8 rad (raised) cover the face in side view; use 1.3-1.7 for awe or praise poses.
  verseCard at y 130 sits on the tag pill; use y >= 190 when the scene has a tag.
- 2026-12-23: Keep cards, insets and speech bubbles off the window (wall windows sit around x 700-940, y 170-490 in
  bedroom sets): place them at y 560-620. Three standing kids at zoom 1.0 look tiny; use zoom ~1.3 around the floor.
- 2026-12-23: Missed evening post on 22 Dec: the day's video went out at 01:19 (made early on request), so the 18:09
  run's one-a-day guard skipped. Fixed with the `slot` rule in step 0. Check Buffer's sent posts if unsure what went out.
- 2026-12-23: sofa(x, FLOOR) seat top is FLOOR-180: a person sitting on it needs y: FLOOR, sitH: ~172.
- 2026-12-22: `bedWithChild(..., {sleeping:false})` draws NO eyes. Add them yourself (see awakeEyes() in
  stories/2026-12-22-scared-of-the-dark/scenes.js).
- 2026-12-22: Mum sitting at x=380 next to a bed at x=430 covers the child's face; use x around 345.
- 2026-12-22: Buffer: upload the file (tus) to uploads.buffer.com, then createPost with mode shareNow; the post
  shows "sending" for 1-3 minutes before "sent". engine/buffer_post.py waits and prints the TikTok link.
- 2026-12-22: Website companion pages: engine/web_page.sh (needs the prayerseed-web repo attached with push access).
- 2026-12-21: GitHub Releases are blocked in these sessions (403); videos live on the `videos` branch instead.
- 2026-12-20: Contact sheets with ffmpeg need `-frames:v 1`.

## Experiments (social media manager)
Run 1-2 at a time, for at least 2 weeks each (a new account's numbers are noisy). Record start date, what
changed, how to judge it, and the verdict. Keep what works (move it to "What works"), drop what doesn't.
- E1 (running from 2026-12-23): cover titles. Every video opens with a bold title card (story.json `cover`), and
  Buffer uses the 1.2 s frame as the TikTok cover, so the profile grid reads like a library ("A prayer for your child
  scared of the dark"). Judge: views from search/profile and follows per post vs the first posts; keep unless worse.
- E2 (running from 2026-12-23): comment prompt. End each caption (before the hashtags) with one easy, warm question
  parents can answer in a word, e.g. "What does your little one pray for at bedtime? 🙏" or "Type 'Amen' if you
  prayed this tonight." Never ask for children's names, photos or personal details. Judge: comments per post.
- Next ideas (not started): posting time test (18:20 vs 20:00, needs buffer_post.py to schedule with dueAt);
  a named bedtime series ("Bedtime Bible Stories, part 1, 2, 3..." with matching covers) to encourage follows;
  a weekly "prayer of the week" repeat format; a 30-45 s cut of the best prayer for a second post.

## Performance notes (from the Monday reviews; see content/review.md for detail)
- 2026-12-28: Week 1: 1-4 views per post (new account). Longest watch: nativity bedtime story (90 s avg) and toddler tip
  (75 s). Nothing changed yet; judge from ~200 views/post.

## Improvement log (one small improvement per run)
- 2027-01-01: Moved the prayer card into lib.js as `prayerPanel(kickerLines, [[segId, lines]...], T, {bg})` (used 3x before).
- 2026-12-31: `farm()` (flat-roof house), `road()` (perspective path, day/dusk/night), `pig()`, `lantern()` in the prodigal story; reusable for parables.
- 2026-12-30: `stone()` and glass `jar()` helpers (labelled pebbles that stack in the jar); reusable for gratitude-jar/answered-prayer topics.
- 2026-12-29: New desk/study set (table + revision notes + desk lamp) with a parent's hand on the child's shoulder; reusable for homework/exam topics.
- 2026-12-28: stats.py matches posts to stories by normalised caption prefix (TikTok joins lines) and uses story.json format.
- 2026-12-26: Verse highlight box on the app prayer screen is now positioned from the wrapped prayer length (no misalignment).
- 2026-12-25: Christmas set pieces (xmasTree, present, paperBits, snowfall) in the Christmas-prayer story; reuse next December.
- 2026-12-24: Robed Bible-character looks (Mary, Joseph, shepherds, angel) built from presets, plus sheep and angel helpers
  (ideas backlog item); move into lib.js when a second Bible story needs them.
- 2026-12-23 (evening): reusable `nameCard()` (a handwritten name on a card, can glow) in the pray-by-name story;
  candidate for lib.js if used again.
- 2026-12-23: Posting-gap fix: step 0 now uses plan `slot` (evening|extra) so an early video can't cancel the evening post.
- 2026-12-22: Lullaby music mood for bedtime stories (audio.py) and cover-title overlay (core.js `coverTitle`).
- 2026-12-22: Added illustrated app screens to lib.js (phone, appPrayerScreen, appHomeScreen, appStoryScreen,
  verseWidget) for app-demo videos.

## Ideas backlog (improvements to try when there's time)
- A reusable `prayerCard()` in lib.js (the one in the 2026-12-22 story works well; move it into the library).
- Robed Bible-character presets in lib.js (shepherd, king, fisherman, prophet) for bedtime stories.
- More varied music moods per format (lighter for tips, softer lullaby for bedtime stories).
- Test a 45-second cut for prayer videos if watch time shows people dropping off.
