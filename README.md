# Siyar

Life stories of the men and women who were Companions of the Prophet ﷺ, in Urdu and English.

One story each, short enough to read or hear in 10 to 20 minutes. Every story follows the same path: life before Islam, the call to Islam, life beside the Prophet ﷺ, what he said about them, and what they gave to Islam. Every claim leads to a reference.

> "Siyar" is a working name. It is set in `apps/web/src/site.ts`.

## Two promises

1. **Only what is widely accepted.** If a famous story has a weak source, the text says so or leaves it out.
2. **No person is ever drawn.** Pictures show places, objects, light and weather. No people, no faces, no silhouettes, no animals.

## Start

You need [Node.js 24](https://nodejs.org).

```sh
npm install
npm run dev
```

Open the address it prints. Saving a file in `contents/` reloads the page.

| Command             | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Development server                                     |
| `npm run build`     | Finished site in `dist/web`                            |
| `npm run preview`   | Builds, then serves the finished site                  |
| `npm run check`     | Everything CI runs: stories, lint, types, tests, build |
| `npm run narration` | Plain text scripts for recording, in `dist/narration`  |
| `npm run format`    | Formats the code                                       |

## What is where

```text
contents/
  en/<slug>.md              English story. The source of facts and references
  ur/<slug>.md              Urdu name, tagline, introduction and translation
  <lang>/audio/<slug>/      Recordings: intro.mp3 and story.mp3
packages/
  content/                  Node scripts that turn contents/ into data for the site
  scenes/                   The covers and the pictures inside the stories
apps/
  web/                      The React 19 site
docs/
  review-guide.md           What was checked, what was left out, and what still needs checking
```

The repository is an [Nx](https://nx.dev) workspace. A build runs in this order:

```text
contents/*.md  ->  nx build content  ->  JSON  ->  nx build web  ->  dist/web (one HTML file per page)
```

If a story has a broken reference, a missing field or a link to a story that does not exist, the build stops and says which file to fix.

## Report a problem

[Open an issue](https://github.com/usman-jamil/siyar/issues/new?template=story-issue.yml) if a fact, a reference, the wording, a translation, a recording or the site itself is wrong. The link at the bottom of every page opens the same form, and fills in the address if you are reading a story.

## Correct a fact

This is the most useful help you can give.

1. Open the story in `contents/en/`.
2. Find the reference mark beside the sentence, such as `[^bukhari-3661]`. Its entry is under `## References` in the same file.
3. Change the text, the reference, or both, and open a pull request. Say which edition you used, with volume and page or hadith number.

Many entries for classical works still say _Volume and page to be added at proofreading_. Filling those in is a very good first contribution.

Please do not add stories from memory, from social media or from a page that names no source.

## Write a story

Create two files with the same name, `contents/en/<slug>.md` and `contents/ur/<slug>.md`. Copying an existing pair is the easiest start. The new story also needs a cover and pictures. See [CLAUDE.md](CLAUDE.md#add-a-story) for the steps.

### Fields in the English file

| Field                                 | Needed | Meaning                                                                     |
| ------------------------------------- | ------ | --------------------------------------------------------------------------- |
| `slug`                                | yes    | Same as the file name. Becomes the web address                              |
| `language`                            | yes    | `en`                                                                        |
| `order`                               | yes    | Place on the shelf                                                          |
| `published`                           | yes    | `2027-01-31`, or `null`. The five newest are in the banner                  |
| `banner_priority`                     | no     | Decides the banner when dates are equal. 1 comes first                      |
| `category`                            | yes    | `prophet`, `sahabi`, `sahabia`, `scholar` or `foundation`                   |
| `name.short`, `name.full`             | yes    | Title, and full name                                                        |
| `tagline`                             | yes    | One line under the title                                                    |
| `intro`                               | yes    | The spoken introduction, one breath per line                                |
| `tribe`, `clan`                       | tribe  | Facts beside the story. Not for a scholar                                   |
| `known_for`                           | yes    | For a scholar, in place of `tribe` and `accepted_islam`. Also for a prophet |
| `about`, `main_sources`               | yes    | Only for a foundation, in place of all the life facts                       |
| `people`, `known_for`, `main_sources` | yes    | Only for a prophet, in place of all the life facts                          |
| `born`, `accepted_islam`, `died`      | yes    | Each has `when`. `born` and `died` also have `where`                        |
| `key_events`                          | yes    | Timeline, a list of `{year, event}`. Optional for a foundation or a prophet |

The other fields (`status`, `praise_by_the_prophet`, `quran_links`, `illustration_notes`, `review_notes` and so on) are for editors. The site does not show them, but anyone can read them here.

### Text

Use `##` and `###` headings, paragraphs, `*italics*`, links and reference marks. Link to another story by its file name: `[Umar](umar-ibn-al-khattab.md)`. HTML is not allowed.

## Translate into Urdu

Write the translation below the comment in `contents/ur/<slug>.md`. Until there is text, the Urdu page shows the English story with a notice.

- Keep every reference mark. The list itself comes from the English file.
- Take Quran and hadith lines from an established Urdu translation.
- To translate the facts and the timeline as well, copy `tribe`, `clan`, `born`, `accepted_islam`, `died` and `key_events` (for a scholar `known_for`, `born`, `died` and `key_events`, for a foundation `about` and `main_sources`, for a prophet `people`, `known_for` and `main_sources`) into the Urdu file and translate their values.

## Add recordings

1. Run `npm run narration`. Each story gets `<slug>.intro.txt` and `<slug>.story.txt`, with no reference marks and with ﷺ written in full.
2. Record them. The site uses one male voice, and no music.
3. Save them as `contents/<lang>/audio/<slug>/intro.mp3` and `story.mp3`. OGG and WAV also work.

Nothing else is needed. Until a recording exists, the site reads with the browser's own voice. Many devices have no Urdu voice, and there the captions simply play in silence.

## Put it online

Pushing a tag named `prod-*` publishes the site to Azure. The one-time setup is in [deploy/README.md](deploy/README.md).

`dist/web` is a plain static site. Only the like button needs a server, and the site works without it. Any static host works if it:

- serves `index.html` for folder addresses such as `/stories/al-khansa/`
- serves `404.html` for addresses that do not exist, not the home page
- may cache `/assets/` for a year, since those file names change with their contents. HTML should not be cached for long

Set the public address when building. It is used for search engines and link previews:

```sh
VITE_SITE_URL=https://siyar.logfn.io npm run build
```

Shared links show the cover of the story. Those pictures are kept in `apps/web/src/share`. After adding a story or changing a cover, name or tagline, draw them again. This needs Chrome:

```sh
npx nx share-images web
```

## Likes

Each story has a like button, with the number of likes beside it and on its card. A second press takes the like back. The number is hidden while it is 0. The counts are kept in a Cloudflare D1 database behind a small Cloudflare Worker, `apps/api`. The site works without it: then there is no button.

To try it on your computer, start the counter in one terminal and the site in another. It needs no Cloudflare account and has its own local database:

```sh
npx nx dev api
```

```sh
npm run dev
```

The setup of the real one is in [deploy/cloudflare-setup.md](deploy/cloudflare-setup.md#b-the-like-button).

## Privacy

No sign-in, cookies, tracking or requests to other sites. Fonts are served with the site.

The one exception is the site's own like counter, at `siyar-api.logfn.io`. It stores a number per story and nothing about the visitor. Which stories you liked is remembered in your own browser, so that you can take a like back.

## Licence

Not chosen yet. The code and the stories may need different licences, so please ask before reusing either.
