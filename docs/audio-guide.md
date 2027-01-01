# Audio guide

How the narration is made, what the owner has decided, and where the work stands. Last updated 27 December 2026.

## Decided by the owner

| | Voice | ElevenLabs voice ID |
|---|---|---|
| Urdu | Amjid ch - Urdu Documentary Narrator pak | `vH5LP38dcYJ3CIbC2rKX` |
| English | Warm, Grounded Storyteller (Narration / Commercial Voice) | `MFZUKuGQUsGJPQjTS4wC` |

- Model for both: `eleven_v4`, with the voice's default settings.
- Background sounds stay. They keep the listener engaged.
- Approved: palm breeze, desert wind, distant battle, crowd murmur, and the two silences.
- Rejected: the water sound. It was distracting and had no reason to be there.
- Tried and not chosen: Nawaz (Urdu), Talha (English).

Do not change a voice without asking.

## Where the work stands

- One passage is finished in both languages as a trial: "Before Islam" from Asma's story.
- All 11 Urdu translations are in `contents/ur`. Their `status` still says they await proofreading.
- Abu Bakr is first. Both covers and both full stories are recorded and in `contents/`: the English story is 12 min 56 s, the Urdu 16 min 40 s. The owner has listened to them and approved them.
- Umar is next. Both covers are recorded and in `contents/`: 45 s in English, 50 s in Urdu. The owner has approved the covers. Both full stories are recorded and in `contents/` too: the English story is 14 min 11 s, the Urdu 18 min 2 s. The owner has asked for them to be committed and will review them together with the remaining Companions.
- The other nine were recorded together on 27 December 2026, at the owner's request. **Nobody has listened to them yet.** The owner will review them, and Umar's stories, together.

| Companion | English cover | English story | Urdu cover | Urdu story |
|---|---|---|---|---|
| Uthman | 43 s | 9 min 45 s | 49 s | 13 min 5 s |
| Ali | 44 s | 10 min 42 s | 52 s | 13 min 52 s |
| Khalid | 50 s | 11 min 30 s | 57 s | 15 min 0 s |
| Nusaybah | 40 s | 9 min 53 s | 47 s | 12 min 20 s |
| Asma | 41 s | 8 min 39 s | 45 s | 11 min 21 s |
| Al-Khansa | 42 s | 8 min 41 s | 47 s | 11 min 14 s |
| Umm Haram | 41 s | 8 min 30 s | 47 s | 11 min 36 s |
| Rufaydah | 40 s | 9 min 7 s | 48 s | 12 min 13 s |
| Umm Sulaym | 40 s | 10 min 52 s | 49 s | 14 min 8 s |

- Imam al-Ghazali was added on 29 December 2026. Both covers (40 s in English, 45 s in Urdu) are approved. Both full stories are recorded and in `contents/`: 10:11 in English, 13:01 in Urdu, for 10,248 credits. The owner has approved them. No new sounds were needed.
- The Prophets and The Divine Question: both covers are recorded in both languages and are in `contents/`, for 924 credits. The Prophets is 44 s in English and 49 s in Urdu, The Divine Question 41 s and 43 s. All four full stories are recorded and in `contents/`, for 28,469 credits. The Prophets is 12:22 in English and 17:13 in Urdu, The Divine Question 14:52 and 18:19. Released with prod-0.4 on 30 December 2026. No new sounds were needed.
- Yusuf: complete and in `contents/`, in both languages. The covers cost 528 credits, last 48 s in English and 51 s in Urdu, and the owner has approved them. The stories cost 16,895 credits and last 15:58 in English and 20:27 in Urdu. The owner approved them for release prod-0.8. No new sounds were made.
- Adam: complete in both languages. The introductions are 43 s in English and 48 s in Urdu, for 913 credits. The stories are 12:50 in English and 15:50 in Urdu, for about 26,550 credits with the mixing. The English voice left out the title, so "Adam" was recorded alone and joined to the start. The owner approved the introductions and has not heard the full stories yet. No new sounds were made.

What to look at in the texts while listening is in `docs/review-guide.md`, under "Noticed while recording".

## Before recording a story

1. The text is proofread and its Quran and hadith lines are final. Any later edit means recording that section again.
2. `npx nx validate content` passes.
3. `npx nx narration content` writes the plain text to `dist/narration/<lang>/<slug>.intro.txt` and `<slug>.story.txt`. Reference marks are already removed and ﷺ is written out.
4. The owner has approved the marked-up script and the credit cost.

Start with one whole story. Let the owner hear it before doing the rest.

## Marking up a script

Each recording has a script beside its story, in both languages:

| File | Recorded as | Words come from |
|---|---|---|
| `contents/<lang>/<slug>.cover.md` | `intro.mp3`, played from the banner and the tiles | `intro` in `<slug>.md` |
| `contents/<lang>/<slug>.story.md` | `story.mp3`, played on the story page | the story in `<slug>.md` |

Two kinds of marks:

- `[tag]` is a direction to the voice and stays in the text sent to ElevenLabs.
- `{{...}}` on its own line is for the mix. It is removed before sending.

| Mark | Meaning |
|---|---|
| `{{SOUND market start}}` | A background begins and is repeated for as long as needed |
| `{{SOUND market fade}}` | It fades out |
| `{{SOUND market stop}}` | It cuts to silence at once |
| `{{SOUND rumble once}}` | A single sound. It plays under the next words and fades before the next sound or quotation |
| `{{SILENCE 2}}` | Two seconds with no sound at all |

The names are in `contents/sounds.yaml`. A blank line is a new paragraph. `toVoiceText` in `packages/content/src/script.ts` gives the exact text to send.

`npx nx validate content` stops on an unknown sound, a sound that never ends, or a tag that is not approved. It notes when a script no longer has the same words as its story.

Rules:

- Never change, add or drop a word. Only marks and commas may be added. ﷺ is written out.
- Tags in use: `[pause]`, `[long pause]`, `[warmly]`, `[serious]`, `[softly]`, `[calm]`, `[confident]`, `[slowly]`, `[whispers]`. A tone lasts until the next one, so set `[calm]` before a quotation from the Prophet ﷺ or the Quran.
- `[whispers]` is only for the narrator's own sentences, never for words a Companion spoke.
- Never use `[laughs]`, `[crying]`, `[gasps]` or similar. They add emotions that the sources do not report.
- Quran and hadith lines get a pause before and after, no tone tag, and no loud sound under them.
- No AI voice recites the Quran in Arabic.
- Use a sound only if it belongs to what is being said. No screams, crying, music, or voice that could be taken for a Companion.
- Use silence after a heavy moment.

### The approved trial, as an example

It was written before the marks above were fixed, so its sound lines look different.

```text
{{SOUND breeze starts}}
Before Islam.
[long pause]
[warmly] Asma was born in Yathrib, the oasis that would become Madinah.
[pause] She belonged to the tribe of Aws and to its noblest clan, Banu Abd al-Ashhal. Her father was Yazid ibn al-Sakan. Both he and her sister Hawwa would become Companions as well. [pause] No one wrote down the year of her birth.
{{SOUND breeze fades out, desert wind starts}}
[long pause]
[serious] She grew up in a town worn out by war. Aws and Khazraj had been fighting one another for generations.
{{SOUND battle starts}}
Only a few years before the Hijrah they fought the bloodiest of their battles, at Bu'ath, where many leaders on both sides were killed.
{{SOUND wind and battle stop, two seconds of silence}}
[long pause]
[softly] A girl in those days learned early what it is to lose people.
[long pause]
{{SOUND crowd starts}}
[calm] It was also a society in which a woman's voice often went unheard.
{{SOUND crowd cuts to silence}}
[pause]
[confident] Asma would turn out to have a voice that nobody could ignore.
{{SOUND breeze returns and fades out}}
```

## Sounds already made

They are in the ElevenLabs flow "Siyar trial - Asma, before Islam (Urdu)", flow ID `gS16IBZ2YerdKKAaoc44`. Reuse them so that the stories sound like one series. Make a new sound only when a story needs one. The last one made was `sea`, for the crossings in Umm Haram's and Uthman's stories.

`contents/sounds.yaml` is the full list, with prompts and levels. A sound with `node: null` has not been made yet. No bells for caravans, and no animal calls.

| Sound | Node ID | Length | Level in the mix |
|---|---|---|---|
| Palm breeze | `cRDjur47fCqBBMbVZ0Zk` | 30 s, loops | -34 LUFS |
| Desert wind | `7U2bNQEVW7QysymgeEsL` | 20 s, loops | -33 LUFS |
| Distant battle | `1GxJC0VXtUDJhA4mnAww` | 10 s | -27 LUFS |
| Crowd murmur | `gsz8VBrqeBB6OFAHsM5U` | 8 s | -28 LUFS |

The others are in `contents/sounds.yaml`.

New sounds: `eleven_text_to_sound_v3`, one clear sound per prompt, no words about pictures. They cost a few credits each.

## Mixing

`docs/audio-mix-story.py` mixes a full story or a cover from its script, so no times are typed by hand. The notes at the top say how to run it. It also writes the caption times, and reports silences that are not silent and places where the background comes close to the voice. In the ElevenLabs sandbox use `size: large`: the normal size ran out of memory on the Urdu story.

`docs/audio-mix-example.py` is the older script that made the approved Urdu trial. Its times belong to that one passage.

- Voice at -17 LUFS before mixing, finished file at -16 LUFS.
- 2.5 seconds of breeze before the first word, and 4.5 seconds after the last.
- The voice is cut only in the middle of its own silences, to lengthen a pause.
- The battle starts just before its sentence. The crowd starts 1.3 seconds before its sentence and stops at once when it ends.
- After the battle, wait about two seconds in full silence.

Record one section (`##` or `###` heading) at a time, the title together with the first. The mixer joins them.

## Working with the ElevenLabs connector

- `creative_generate_speech` makes **two takes by default**. Pass `generations_count: 1`, or everything costs double.
- Never call it again to retry. It charges again. Wait about 40 seconds and check.
- Record one section (`##` heading) at a time. A mistake then costs one section, not a story.
- `creative_transcribe_audio` on a speech node gives free word timings. It only lines up the script that was sent, so it does **not** prove that the voice said it.
- Start it only after the speech has finished. Before that it is priced at 165 credits.
- **The voice can leave out a one-word title.** It happened in five English stories (Uthman, Ali, Khalid, Asma, Adam), and the word timings did not show it. Measure whether there is sound at the title. The titles were recorded alone, for about 13 credits each (25 for Adam), and joined to the start.
- The account runs five jobs at a time. More than that can fail with "Too many concurrent requests" and no audio. Only then send the section again.
- The same tool on a finished mix is a real check, but costs about 5.5 credits per second, almost as much as the narration. Its estimate was wrong: it said 22 and charged 355. Do not use it on whole stories.
- `creative_execute_sandbox` has `ffmpeg` and the Python libraries above, so mixing can also be done there.
- `creative_get_available_assets` gives download links that expire after a few hours. These copies are mono. The stereo originals stay in the flow.

## Credits

The plan is Creator. Check the balance with `account_get_usage`. They reset around 27 January 2027.

- Speech costs one credit per character, tags included. ElevenLabs doubled it: until 31 December 2026 it was half a credit, and every price in this guide before Adam is from that time. Ask for an estimate before each recording.
- Abu Bakr's two full stories cost about 12,700 credits in one take, sounds included.
- One take of all 11 stories and introductions in both languages needs about 120,000 credits. This assumes that the four missing translations are 14% longer than the English, like the first seven.
- That leaves about 38,000 for retakes, roughly a third of the work.

Check the balance before each story, and tell the owner the cost first.

## Listening

A person listens to every minute against the text. The assistant cannot hear audio. Pay most attention to names, and to Quran and hadith lines.

If a name is wrong, keep the voice and fix the name: on `eleven_v4`, write its IPA between slashes in the script. Keep a list of fixes here and reuse it in every story.

| Name | Status |
|---|---|
| al-Sakan, al-Ashhal, Bu'ath, Aws, Khazraj, Hawwa | Owner approved the trials as they are |

## Files

```text
contents/<lang>/audio/<slug>/intro.mp3
contents/<lang>/audio/<slug>/story.mp3
contents/<lang>/audio/<slug>/intro.times.json
contents/<lang>/audio/<slug>/story.times.json
contents/<lang>/audio/<slug>/story.words.json
```

- A `times.json` file lists the second at which each line starts in the finished mix, such as `[2.5, 5.26]`. Captions follow it. It needs one time per `intro` line, or per heading and paragraph of the story. Make it new after every mix.
- `story.words.json` holds the start of every word, one list per heading or paragraph. The mixer writes it when it is given a fifth file name. The marked sentence on the reading page follows it, and so does the jump to a clicked sentence. If it is missing or no longer fits the text, sentences are timed by length and `validate` says so.
- The build finds them. No code changes.
- Plan for about five hours of audio, or roughly 220 MB at 96 kbps. Git LFS stores the recordings (see `.gitattributes`). Everyone who clones the repository needs it: `brew install git-lfs`, then `git lfs install`.
- Publish only audio made on a paid plan.

## Still open

- Whether introductions may have music.
