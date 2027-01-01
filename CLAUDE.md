# CLAUDE.md

Guidance for Claude Code in this repository. The README explains the project to people. This file covers how to work on it.

## What this is

A static website of life stories of the prophets, of the Companions of the Prophet ﷺ, and of later scholars, with articles on core ideas, in Urdu (default) and English. It is written for young readers and to be listened to. Netflix-like home page: a rotating banner of six chosen stories, then every story as a tile, with pills under the banner to show one category. Each story has a spoken introduction, a full read-aloud, and its own references.

- React 19, TypeScript, Vite, React Router
- Nx workspace with npm workspaces
- Node 24, which runs the `.ts` scripts directly
- No accounts, cookies, analytics or requests to other sites. The only backend, and the only other address the site may call, is its own like counter: see [Likes](#likes)

## Rules that are never broken

These matter more than any technical choice. If a task conflicts with one, stop and ask.

1. **Never draw a person.** No faces, bodies, hands, silhouettes, shadows, covered figures or figures seen from behind, for anyone. This covers covers, icons, videos, social images and loading states. Show places, objects, light and weather.
2. **Only widely accepted content.** Never add a fact, quotation, date, number or hadith from your own memory. A new claim needs a source that you have opened in this session or that the owner gave you. If you cannot check it, leave it out and say so.
3. **Never invent or guess a reference.** That includes hadith numbers, gradings, volumes, pages and URLs. "Volume and page to be added at proofreading" is honest. A guessed page is not.
4. **Do not strengthen a hedge.** Phrases such as "it is reported" and "the historians say" were chosen because of the source. Do not turn them into plain facts while editing for style.
5. **Do not soften or remove what is sensitive without being asked.** The owner has decided to keep Khalid and the Banu Jadhimah in the text. In Ali's story, wording on succession and on "mawla" stays neutral between Sunni and Shia readers.
6. **Do not write Urdu translations of the Quran or hadith yourself.** The owner supplies the Urdu. You may fix markup and reference marks in it.
7. **Respect in wording.** Write ﷺ after the Prophet's name or title. In Urdu use respectful plural forms (وہ آئے، انہوں نے) and رضی اللہ عنہ / عنہا after full names.

### Defaults until the owner decides

The owner has not ruled on these two. Follow them for now, and do not change them without asking.

- **No animals** in the drawings, as many scholars treat them like people.
- **No music or instruments**, in recordings or generated sound. Natural background sounds in recordings are approved: see `docs/audio-guide.md`. On the site itself, the wind in `audio/wind.ts` is the only generated sound.

## Commands

Use the Nx targets. They run what they depend on first.

```sh
npm install
npm run dev                  # nx dev web. Converts contents/ first and again on every change
npm run check                # validate, lint, typecheck, test, build. Run before saying a task is done
npm run build                # dist/web
npm run preview              # builds, then serves dist/web

npx nx validate content      # check stories only. Fast. Run after every edit in contents/
npx nx test content          # tests for the content scripts
npx nx build content         # contents/ -> packages/content/dist
npx nx dev api               # the like counter on this computer. Needs no account
npx nx test api              # runs the real Worker with a throwaway database
npx nx narration content     # recording scripts -> dist/narration
npx nx typecheck web
npx nx lint scenes
npx nx build-standalone web  # bundle that works from any folder, used for previews
npx nx share-images web      # link preview pictures and PNG icons. Needs Chrome. Commit the files
npx nx graph                 # project graph

node --test --test-name-pattern="banner" "packages/content/test/**/*.test.ts"   # one test
```

If a result looks out of date, add `--skip-nx-cache`. If that changes the result, an `inputs` list in `project.json` or `nx.json` is missing something. Fix the list.

## Layout

```text
contents/en/<slug>.md          source of facts, references, order and banner
contents/ur/<slug>.md          Urdu name, tagline, intro, and the translation when it exists
contents/<lang>/<slug>.cover.md  marked-up recording script of the intro. <slug>.story.md: the same for the story
contents/sounds.yaml           background sounds the scripts may use
contents/<lang>/audio/<slug>/  intro.mp3, story.mp3 (optional; ogg and wav also work), and their times

packages/content/              project "content". Runs in Node only
  src/types.ts                 the contract between the scripts and the site. Start here
  src/markdown.ts              Markdown -> Block[] and Inline[]
  src/load.ts                  reads, checks and combines both languages
  src/sentences.ts             divides paragraphs into sentences, with their links and reference marks
  src/build.ts                 writes packages/content/dist, copies audio
  src/narration.ts             text for recording
  src/script.ts                reads and checks the recording scripts
  src/cli.ts                   build | validate | narration
  dist/                        generated. Never edit, never commit

packages/scenes/               project "scenes". Cover drawings
  src/index.tsx                <Scene slug>, and the map from slug to drawing
  src/primitives.tsx           Sky, Ridge, Dunes, Palm, Tent, Jar, Sword, Ship ...
  src/gradients.tsx            useLinearGradient, useGlow
  src/helpers.tsx              random(seed), repeat, each, round
  src/scenes/<slug>.tsx        one cover per story: a picture, with light and dust that move
  src/pictures/<slug>/         the picture files. cover, cover-small, and one per section and paragraph
  src/chapters/<slug>.tsx      pictures inside a story, by section and paragraph. index.ts lists and loads them
  src/stage.tsx, src/props.tsx settings and objects of the earlier drawings. No picture uses them now
  src/scenes.css               mirroring for Urdu, and all movement

apps/web/                      project "web"
  src/app.tsx                  routes, language, page errors
  src/entry-client.tsx         browser entry and CSS imports
  src/entry-server.tsx         renders one page to HTML at build time
  scripts/prerender.ts         writes every page, 404.html, sitemap.xml, robots.txt
  src/content.ts               the only file that knows where the generated JSON is
  src/routes.ts                every path. Never write a path by hand elsewhere
  src/i18n.ts                  all interface text, in both languages
  src/site.ts                  site name and address
  scripts/share-images.ts      draws src/share/<lang>/<slug>.jpg and the PNG icons from share-cards.tsx
  src/share-image.ts           address of the picture for a shared link
  src/audio/                   narrate.ts (recording or browser voice), wind.ts
  src/components/, src/pages/, src/styles/

  src/likes/                   counts through react-query, and which stories this browser liked
apps/api/                      project "api". The like counter, a Cloudflare Worker
  src/index.ts                 its three requests
  migrations/                  its one table
  wrangler.toml                address, database and limit. Holds a placeholder for the database ID

deploy/README.md               one-time setup: Azure, Cloudflare (DNS, and the Worker for likes), GitHub, releases
deploy/names.env               real Azure names. Ignored by Git: never commit or quote them in tracked files
.github/ISSUE_TEMPLATE/story-issue.yml  the form behind "Report a problem". The footer fills in its field `page`
.github/workflows/ci.yml       checks on pull requests and main
.github/workflows/deploy-api.yml   publishes the Worker on the same tag, when DEPLOY_API_ENABLED is true
.github/workflows/deploy-site.yml  publishes to $web/siyar/ on a prod-* tag. Shared container: never write outside siyar/

docs/review-guide.md           what was checked in the stories and what is still open
docs/content-structure.md      structure of each category, and the sequence of the prophets and surahs, as the owner decided. Ask before changing it
docs/picture-guide.md          rules, framing and making of the pictures
docs/audio-guide.md            narrators, sounds, mixing, credits and where the recordings stand
docs/audio-mix-example.py      the mix of the approved trial, as an example
docs/audio-mix-story.py        mixes a full story from its script and writes its caption times
```

Dependencies go one way: `web` uses `scenes` and `content`. `api` uses only the list of slugs that `content` writes. `scenes` and `content` use nothing else here. The browser code may import **types only** from `@siyar/content/types`, plus the small `LANGS` constant. Never import `@siyar/content` itself in the browser: it reads files.

## How a story reaches the page

1. `load.ts` reads both language folders and collects every problem before failing, so one run shows them all.
2. `markdown.ts` turns the text into data (`Block[]`), never into an HTML string. `rich-text.tsx` draws it. Do not use `dangerouslySetInnerHTML`. To support new Markdown, add a node to `Inline` or `Block` in `types.ts`, then handle it in `markdown.ts` and `rich-text.tsx`.
3. The build writes `catalogue/<lang>.json` for the home page and one `stories/<lang>/<slug>.json` per story, loaded only when the story is opened.
4. `vite build` makes the browser bundle. `vite build --ssr` makes a renderer. `prerender.ts` uses the renderer to write one HTML file per page. The browser then takes over with `hydrateRoot`.

### Rules of the content scripts

- English is the source. An Urdu file must have an English file, and every English file needs an Urdu file with at least a name, tagline and intro.
- An Urdu file with no paragraph shows the English body and a notice (`bodyLang` is `en`).
- Markdown only sees `[^id]` as a reference when the same file defines it. The Urdu file does not repeat the list, so `parseBody` adds the English list to the end. Keep that when changing the parser.
- References are numbered by first use in the text, not by their order in the list.
- An Urdu file shows its own facts only when it has both `tribe` and `key_events`. For a scholar it is `known_for` and `key_events`, for a foundation `about` and `main_sources`, and for a prophet `people`, `known_for` and `main_sources`. Otherwise the English facts are shown, marked with `lang="en"`.
- The banner has six places, filled by `banner_priority`. Places left over go to the newest by `published`, then by `order`. The owner chose the prophets first, then the four rightly guided caliphs.
- Editor fields such as `review_notes` must never reach the JSON.
- These files run in Node without a build. Only erasable TypeScript works: no `enum`, no `namespace`, no constructor parameter properties. Imports end in `.ts`.

## Common tasks

### Edit a story

1. Change `contents/en/<slug>.md`. Keep each reference mark beside the fact it supports.
2. If the Urdu translation exists, tell the owner which paragraph changed. Do not translate it yourself.
3. Run `npx nx validate content`. If it notes that a recording script no longer matches, change the same words in `<slug>.cover.md` or `<slug>.story.md`, and say that the recording is out of date.
4. In your summary, list every factual change with its source, so that it can be proofread.

### Add a story

1. Copy an existing pair in `contents/en` and `contents/ur`. File name, `slug` and web address are the same: lower case with hyphens.
2. Follow the section order: Before Islam, The call to Islam, Beside the Prophet ﷺ, What the Prophet ﷺ said, What he or she gave to Islam. Aim for 1,300 to 2,200 words, which is 10 to 17 minutes.
3. Write for the ear: short sentences, plain words, no brackets, no abbreviations a voice would stumble on.
4. Write `intro` as 7 to 10 lines, about 40 seconds. The second to last line is the name, and the last is the closing line.
5. Record doubts, omissions and weak reports in `review_notes`.
6. Make the cover and the pictures: see below. Add `packages/scenes/src/scenes/<slug>.tsx` and register it in `src/index.tsx`. Without it the tile is empty.
7. Run `npx nx share-images web`, so that shared links show the cover.
8. Run `npm run check`, then look at the home page and the story page in both languages.

A later scholar has `category: scholar` and his own shelf, so that nobody takes him for a Companion. He needs `known_for` in place of `tribe` and `accepted_islam`, and the section order above does not apply. Say in the text what he wrote himself, what others report and where Muslims differ. Do not rule on those differences.

An article about an idea has `category: foundation` and stands on the Foundations shelf. It needs `about` and `main_sources` in place of life dates, and `key_events` only if it has dates. The section order above does not apply. No prophet, angel, Adam or Iblis is ever drawn or hinted at, not even as a light in the shape of a figure. Say plainly what the Quran says, what is a report and what is the writer's own reflection.

A story of a prophet has `category: prophet` and stands on the Prophets shelf. It needs `people`, `known_for` and `main_sources` in place of life dates. Tell it from the Quran first, then from sound hadith. Name a commentator when a detail comes only from him. The usual sections are his people, the call, the test, how Allah helped him, his prayer, what the Prophet ﷺ said about him, what we do not know, and what stays with us. Popular details without a sound source go into "what we do not know" or are left out. The rule on drawing is the same as for a foundation, and covers the family of a prophet too.

### Make or change a picture

Read `docs/picture-guide.md` first. Pictures are made with an image model and cost credits, so tell the owner the price before making them.

- Rule 1 covers every generated picture too. Image models add people, animals and false writing unasked, so look at each one enlarged and brightened, also in the dark corners.
- The box is 1600 x 900. The subject stands on the right, around x = 1180, and the left third is quiet, because the title sits there. In Urdu the whole picture is mirrored by CSS, so there is never lettering in it.
- Covers: `cover.webp` at 2048 px, and `cover-small.webp` at 640 px for the cards of the home page. Phones show only the right part. Check at 390 px wide. A cover that reaches high into the sky goes into `tall` in `src/index.tsx`.
- Inside a story: `pictures/<slug>/3.5.webp` is section 3, paragraph 5. Name it in `src/chapters/<slug>.tsx` and list the same keys in `chapters/index.ts`, in order. That file loads the pictures only with their story, so never import a chapter file from anywhere else.
- Paragraph 0 is the picture of a section, and every section needs one. It stands above the heading. Every other picture stands above its own paragraph, so check the keys when paragraphs are added or removed. Each picture is fetched shortly before it comes into view. Do not show the same picture twice close together.
- Inside a story the picture is cut to 2:1 and loses the top, so keep the subject below y = 350.
- Movement on a cover: `Halo` with the class `pulse` on the light in the picture, and `Dust`. It runs only inside an element with the class `live`, in 5-second loops. Give `Halo` a new place when the cover changes. Use `random(seed)`, never `Math.random()`, and take gradient ids from `gradients.tsx`.

### Change interface text

Edit both languages in `src/i18n.ts`. The type of `en` is taken from `ur`, so a missing key is a type error.

### Add a page or route

Add the path to `routes.ts`, the route to `app.tsx` for both languages, and the address to `pages` in `entry-server.tsx`. A page that is not in `pages` is not written to `dist/web`.

### Add a recording

Read `docs/audio-guide.md` first. The owner has chosen the narrators, the sounds and the script format, and each recording costs credits.

Put the file in `contents/<lang>/audio/<slug>/`. The build finds it. No code changes. Git LFS stores it, so `git lfs install` must have been run on the computer.

## React and TypeScript conventions

- React 19 only. Use `use()` for promises and context, `<Context value>` without `.Provider`, `ref` as a normal prop, `useEffectEvent` for the newest values inside effects, and `<title>` or `<meta>` straight in the page component. No `forwardRef`, no react-helmet.
- A promise given to `use()` must be the same on every render. Get stories through `loadStory`, which remembers them.
- The first render in the browser must match the prerendered HTML. No `window`, `Date`, `Math.random()` or storage while rendering. For browser facts use `useSyncExternalStore` with a server value, as in `use-media.ts`.
- Do not use an effect to copy props into state, or for something a click handler can do.
- Named exports. File names in kebab-case. Imports include the extension.
- Strict TypeScript with `noUncheckedIndexedAccess`. No `any`, and no `!` outside tests.
- Comments say why, not what.
- Prettier does the formatting. It leaves `contents/` and `docs/` alone on purpose.
- Ask before adding a dependency. The site has very few, and nothing may load from another domain.

## Styling

- Plain CSS, one file per area in `src/styles`, imported in `entry-client.tsx`. Colours are variables in `base.css`. There is a dark and a light look. `theme.ts` follows the system until the visitor presses the switch beside the languages, and the small script in `index.html` sets the look before the page is drawn: keep the two in step. Never write a colour for text, lines or surfaces outside the two lists at the top of `base.css`. Whatever lies on a picture stays dark in both looks.
- Everything works in both directions. Use logical properties (`margin-inline-start`, `inset-inline`), never `left` and `right`, unless it is about the picture itself.
- Urdu is set in Noto Nastaliq Urdu, which needs a line height of about 2. Set line height for both languages when adding text. Check that nothing is cut off above or below.
- Set `lang` and `dir` on any element whose language differs from the page.
- Touch targets are at least 44 px. Focus must be visible. `prefers-reduced-motion` stops all movement and the banner.

## Audio

- `narrate()` plays the recording if there is one. If it is missing or fails, the browser voice reads the lines. If there is no voice, captions move on by themselves. All three must keep working.
- Sound must start from a click, or browsers block it.
- Only one voice at a time. Playing an introduction stops the story.
- Captions follow `intro.times.json` or `story.times.json` beside the recording: the second each line starts, one per intro line or story block. Without that file they are matched by word count, which drifts by seconds when there are pauses. A new recording or mix needs new times.

- There is one way to listen: "Listen to the story" on the reading page. The owner removed the separate listening mode on 2 January 2027. Languages are never mixed.
- `use-story-reader.ts` follows the voice by sentence. While it reads, a click on a sentence or heading moves the voice there. Before that a click does nothing, so that nobody starts sound by accident. Links, reference marks and marked text keep working.
- The page scrolls only when the sentence nears the edge of the screen. If the reader scrolls away, it stops following until they come back or press "Back to the voice".
- The bar at the bottom (`story-player.tsx`) does everything the clicks do, so the keyboard reaches it too.
- `story.words.json` gives each sentence its time. After a new mix, make it again together with `story.times.json`.
- The paragraph where a listener stopped is kept in `localStorage` on their device. The stories they liked are kept there too, and the look if it differs from the system. Nothing else is stored, and only a like is sent.

## Likes

The owner has decided:

- A like button on the story page with the count beside it, and the count on the cards of the home page. **A count of 0 is never shown**, not even as text for screen readers.
- A like can be taken back with a second press. The browser remembers in `localStorage` which stories were liked.
- One Cloudflare Worker in `apps/api` at `siyar-api.logfn.io`, with one D1 database that has a single table. Setup: `deploy/cloudflare-setup.md`, section B.
- The site talks to it with `@tanstack/react-query`. This dependency is approved, and so is `wrangler`.

Keep it this way:

- The site must work without the Worker. If the counts cannot be read, there is no button, no count and no error. If a like fails, the button goes back.
- Counts are never in the prerendered HTML, so the first render shows none.
- The Worker accepts only slugs in `packages/content/dist/slugs.json`, which the content build writes. A new story can be liked once the Worker is released too.
- It counts only requests from the site's own address. If the address of the site changes, change `SITE_ORIGIN` in `apps/api/src/index.ts`.
- Store a slug and a number, nothing about the visitor. Urdu and English share one count.
- An unlike must never fail or go below 0: lower the number only `WHERE likes > 0`. The table refuses a negative number.
- Never change a migration that has been released. Add a new numbered file.
- Never commit the account ID, the database ID or the token. The configuration holds a placeholder.
- The 100,000 free requests a day are shared with the other Workers of the account. Ask for all counts in one request, and do not repeat it on every page or when the window gets focus.

## Easy to get wrong

- Pictures of shared links are files, not drawn by the build. After a change to a cover, a name, a tagline or `favicon.svg`, run `npx nx share-images web`. The build only warns when a picture is missing, not when it is old.
- The banner time is in two places: `SLIDE_MS` in `banner.tsx` and `banner-fill` in `banner.css`.
- In right-to-left pages `scrollLeft` is negative. The banner compares it with `offsetLeft`, which is negative too. Keep `position: relative` on the track.
- `StrictMode` runs effects twice in development. Anything that starts sound must stop it in the cleanup.
- TypeScript stays on 6.x until Nx and typescript-eslint support 7. Check their peer ranges before upgrading.
- `vite preview` answers unknown addresses with the home page. A real host must serve `404.html`.
- The footer link to the issue form uses the file name `story-issue.yml` and the field id `page`. Renaming either breaks it without an error. GitHub reads the form from `main` only.
- `overrides` in `package.json` lifts `minimatch` inside Nx because of a security notice. Remove it when Nx updates.

## Before you say it is done

1. `npm run check` passes.
2. You looked at the page in Urdu and in English, wide and at 390 px, if anything visible changed.
3. No person or animal appears in any new drawing.
4. Every new fact has a reference that you opened.
5. Your summary says what you did not check.

Do not commit, push or deploy unless the owner asks.

## Still open

Ask the owner. Do not decide these alone.

- The final name and subdomain. "Siyar" and `siyar.logfn.io` are placeholders.
- Whether animals may be drawn, and whether introductions may have music.
- The licence for the code and for the stories.
- Publication dates. All stories have `published: null`.
- Five-second cover videos. The covers already move, so a separate video may not be needed.
- A section for peer-reviewed articles.
