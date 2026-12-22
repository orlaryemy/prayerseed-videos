# PrayerSeed videos: memory

Read this at the start of every run, and update it at the end (step 10 in CLAUDE.md). It is how this project
keeps learning from one day to the next. Keep it short and useful: replace or merge stale notes, don't
just pile them up. Newest learnings at the top of each section. Date every entry (UK date).

## Owner's decisions (never change these without the owner asking)
- Voice: Kokoro `am_michael`, speed 0.92. The owner rejected slower/deeper versions (onyx) as "too slow, worse".
- Post Monday to Saturday at about 18:20 UK time, automatically, with no review step. No Sunday post.
- Five formats in a weekly rotation (content/formats.md): scripture, prayer, tip, story, prayer, app/story.
- Hashtags: always #PrayerSeed plus the owner's list (content/captions.md).
- The owner wants everything automated and the project to keep improving day after day.
- TikTok @prayerseed is a new account (first posts 22 Dec 2026). Growth is expected to be slow at first; be patient.
- Instagram and Facebook will come later; the owner will say when (connect in Buffer, then add to the daily run).
- UK audience: say "Mum", British spelling.

## What works (creative)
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
- 2026-12-22: `bedWithChild(..., {sleeping:false})` draws NO eyes. Add them yourself (see awakeEyes() in
  stories/2026-12-22-scared-of-the-dark/scenes.js).
- 2026-12-22: Mum sitting at x=380 next to a bed at x=430 covers the child's face; use x around 345.
- 2026-12-22: Buffer: upload the file (tus) to uploads.buffer.com, then createPost with mode shareNow; the post
  shows "sending" for 1-3 minutes before "sent". engine/buffer_post.py waits and prints the TikTok link.
- 2026-12-22: Website companion pages: engine/web_page.sh (needs the prayerseed-web repo attached with push access).
- 2026-12-21: GitHub Releases are blocked in these sessions (403); videos live on the `videos` branch instead.
- 2026-12-20: Contact sheets with ffmpeg need `-frames:v 1`.

## Performance notes (from the Monday reviews; see content/review.md for detail)
- (none yet: first real review Monday 4 January 2027)

## Improvement log (one small improvement per run)
- 2026-12-22: Added illustrated app screens to lib.js (phone, appPrayerScreen, appHomeScreen, appStoryScreen,
  verseWidget) for app-demo videos.

## Ideas backlog (improvements to try when there's time)
- A reusable `prayerCard()` in lib.js (the one in the 2026-12-22 story works well; move it into the library).
- Robed Bible-character presets in lib.js (shepherd, king, fisherman, prophet) for bedtime stories.
- More varied music moods per format (lighter for tips, softer lullaby for bedtime stories).
- Test a 45-second cut for prayer videos if watch time shows people dropping off.
