# The five PrayerSeed video formats (weekly rotation)

Posting: 6 videos a week, Monday to Saturday at about 18:20 UK time. No video on Sunday.

| UK weekday | Format |
|---|---|
| Monday    | `scripture` - Scripture and encouragement |
| Tuesday   | `prayer` - Daily prayer for children |
| Wednesday | `tip` - Christian parenting tip |
| Thursday  | `story` - Bible bedtime story |
| Friday    | `prayer` - Daily prayer for children |
| Saturday  | `app` on ISO-even weeks, `story` on ISO-odd weeks |

Seasonal items (with a `by` date) are made on their day whatever the weekday, in their own format.
Every video keeps the house style (illustrated scenes, word-by-word captions, the voice, soundtrack,
end card) and 45-90 seconds. Parables (the old `parable` items) count as `story` or `scripture`.

## prayer - Daily prayer for children (45-60 s)
A prayer parents can SAVE and pray tonight. Hook names the need ("A prayer for your child who's scared
of the dark"). 2-3 segments of a tiny scene (a parent by the bed, at the school gate...), then the prayer
itself, read slowly, 6-9 short lines, addressed to God, with "[name]" spoken as "my child" or "them".
Draw it as a calm scene with the prayer lines in a card (use `verseCard` or `messageCard`). One WEB verse
the prayer rests on. Close: "Save this and pray it tonight." Caption: write the full prayer in the caption
too (people save it), then hashtags.

## story - Bible bedtime story (60-90 s)
Set `"format": "story"` in story.json: the soundtrack switches to the soft `lullaby` mood (owner's request).
A Bible story retold simply for children, told so a parent could play it at bedtime: Noah, David and
Goliath, Daniel, Jonah, Jesus calms the storm, the lost sheep, Zacchaeus, feeding the 5,000, baby Moses,
Ruth, Samuel hears God... Stay true to the Bible text (no invented miracles or dialogue that changes the
meaning). Warm narration, simple words, ending with one line of what it means for a child and a short
goodnight prayer. Illustrate with lib.js characters in robes (use `body`/`hair` colours; outdoors sets).

## tip - Christian parenting tip (45-75 s)
One practical, specific idea, shown being done by a family: a 2-minute bedtime routine, a gratitude jar,
praying in the car, blessing them at the door, praying with a teen by text, saying sorry after shouting.
Hook = the problem. Then "Try this" with 3 numbered steps (tags "STEP 1" etc.), why it works, one verse.
No claims of studies or statistics.

## app - PrayerSeed app demonstration (45-70 s)
Show a real moment where the app helps a parent, using the illustrated phone in lib.js:
`phone(x, y, s, () => appPrayerScreen(name, 'Night', prayer, verse, ref, t))`, `appHomeScreen(name, streak)`,
`appStoryScreen(title, firstLines, T)`, `verseWidget(x, y, w, h, verse, ref)`.
ONLY show features the app really has: personalised prayers for each child by name and age, for
Morning, Midday and Night, each with a Bible verse; AI bedtime stories (audio narration is PrayerSeed+);
child profiles and sharing a child with a co-parent; family prayer streaks; prayer journal and milestones;
home-screen widget; weekly virtue themes. Never invent features, prices, ratings, download numbers or
reviews. Shape: a relatable problem ("I never know what to pray") -> the app in use (2-3 screens) -> the
moment it makes (child asleep, parent praying) -> end card. The app is free to download; say only that.
Caption may say "PrayerSeed - link in bio".

## scripture - Scripture and encouragement for parents (45-70 s)
One verse for a tired or worried parent, unpacked gently: the situation (Monday morning chaos, a hard
week, a sick child), the verse quoted exactly (WEB), 2-3 lines of what it means today, a short
blessing over the parent. Parables (lighthouse, sculptor, cracked watering can...) fit here too.
