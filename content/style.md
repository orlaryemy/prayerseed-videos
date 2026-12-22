# Writing a PrayerSeed video

Audience: Christian parents (mostly 22-45), grandparents and guardians; UK first (say "Mum"), welcoming to everyone. Non-denominational. The app's promise: "Covering Your Children in Prayer".

Each format (content/formats.md) has its own shape and length; this is the default `scripture`/parable shape.

Shape (60-90 seconds, 14-20 segments, about 170-230 words):
1. Hook (segment 1, under 4 seconds): a question parents actually ask, or a tension. e.g. "Does praying over your child actually change anything?"
2. "There's an old story..." / a short parable or Bible story told simply, with one strong visual metaphor (seed, lighthouse, blanket, basket...). Concrete actions, small details, dialogue.
3. A turn: the image explains the truth.
4. Apply it to the parent watching: "That's what your prayers are doing."
5. One Bible verse, quoted exactly from the WEB (World English Bible, public domain): check with `python3 engine/verse.py "Book C:V"`. You may trim the verse at a natural clause boundary and use "..." but never change words. Keep it to 4 card lines.
6. Encouragement + small action ("Tonight, pray one sentence over them.").
7. Final segment `cta` on the end card: one line mentioning PrayerSeed, e.g. "Pray over your children every day, with PrayerSeed." Vary it.

Rules
- Original stories, public-domain parables, or Bible stories only. Never recreate another creator's video, characters or script.
- Don't invent facts, statistics, quotes from real people, or testimonies presented as true.
- Theologically mainstream and gentle: no prosperity promises ("pray and your child will never get sick"), no guilt-tripping parents.
- Short sentences. Each segment is one caption screen (max about 16 words). Dialogue in double quotes.
- `hl` words get gold; words listed in `neg` (e.g. "nothing", "useless") get muted blue. 1-3 highlights per segment, match the word as written incl. punctuation is fine.
- `tag` = the pill at the top of the scene (2-4 words, CAPS). Use 3-6 per video.
- `gap` = pause after a segment (default 0.42s). 0.6-1.0 after the hook, punchlines and the verse.
- Voice: am_michael at speed 0.92 (the owner chose this; do not change it).
