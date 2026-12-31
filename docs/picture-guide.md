# Picture guide

Every cover and every picture inside the stories is a realistic picture made with an image model, in place of the earlier drawings. The owner chose this on 31 December 2026, after a trial with Khalid. The drawings are still in Git, before that change.

The files are in `packages/scenes/src/pictures/<slug>/`:

| File | Size | Where it is shown |
|---|---|---|
| `cover.webp` | 2048 px wide | banner, story page, link previews |
| `cover-small.webp` | 640 px wide | cards of the home page |
| `3.5.webp` | 1600 px wide | section 3, paragraph 5. Paragraph 0 opens the section |

`home/cover.webp` is the picture of the site itself, used only for link previews.

## What must never be in a picture

1. No person in any form: no face, body, hand, silhouette, shadow, covered figure or statue. Nothing that looks like one: a cloth on a hook, a flame, a cloud, a rock, a jar in the dark. Armour and clothes are folded flat. Beds are empty.
2. No animals or birds, not even far away. A rope must not wind like a snake.
3. No prophet, angel, Adam or Iblis, and no hint of one.
4. No writing, real or invented. Image models draw false Arabic. Pages are blank, rolled or tied, books are closed and plain, coins are worn smooth. A copy of the Quran is never on the ground.
5. No Kaaba, no grave of the Prophet ﷺ, no idols, crosses, blood, instruments or wine. No black banners: people take them for the flags of armed groups today.
6. Nothing that is later than the story: no domes, minarets, pointed arches, prayer niches, curved swords, glass lamps, candles, laced shoes or garden tools in the time of the Companions. Makkah is a bare valley without palms. Madinah has palms and dark lava stone.
7. Nothing that adds a fact. If the story says nine swords, there are nine.

## How a picture is framed

- 16:9, with the subject right of the middle, at about 72% of the width. The left third is quiet and darker, because the title stands there. The Urdu page mirrors the picture.
- Scenes: the subject sits between 40% and 92% of the height. A wide screen cuts off the top.
- Covers: the subject sits between 22% and 85%, and the left third is really dark.

## How they were made

- ElevenLabs connector, model `gpt-image-2.5-sunburst`, `{"aspect_ratio":"16:9","resolution":"2K","quality":"medium"}`: 85 credits a picture in December 2026. Quality `high` cost 138 and then 275, and looked no better. Changing a finished picture costs more than making a new one. Ask for an estimate first: prices change without notice.
- The prompt begins with "Cinematic photorealistic film still", then names the place and time, the objects and where they lie, the light, the mood and the framing, and ends with everything that must not appear.
- Look at every picture enlarged and brightened before it goes in. The faults are small and dark: a peg that looks like an animal, a head in a lit window, a stray mark in a corner.

## What was not checked

Swords, helmets, shields, saddles, ships, sandals, book bindings and city walls look right for the time, but were not compared with a source.
