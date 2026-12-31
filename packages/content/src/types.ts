/** Everything the site knows about a story. The content build writes these shapes, and the React app reads them. */

export const LANGS = ['ur', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export type Inline =
  | string
  | { t: 'em' | 'strong'; c: Inline[] }
  | { t: 'link'; href: string; c: Inline[] }
  | { t: 'story'; slug: string; c: Inline[] }
  | { t: 'ref'; n: number }
  | { t: 'br' };

export type Block = { t: 'h2' | 'h3' | 'p'; c: Inline[] };

/** Paths of recorded sound, relative to the site root. A missing path means it has not been recorded yet. */
export type StoryAudio = {
  intro?: string;
  story?: string;
  /** When each line starts in the recording, in seconds. Without it the captions are timed by word count. */
  introTimes?: number[];
  storyTimes?: number[];
};

/** One subtitle: about a sentence, in the language that is spoken. */
export type Caption = {
  text: string;
  /** Second in the recording at which it is spoken. Missing without a recording. */
  at?: number;
};

/** The shelf of a story. A scholar is not a Companion, a foundation is an article about an idea, and a prophet stands apart from all of them. Each has its own facts. */
export const CATEGORIES = ['prophet', 'sahabi', 'sahabia', 'scholar', 'foundation'] as const;
export type Category = (typeof CATEGORIES)[number];

/** What the home page needs. */
export type StoryCard = {
  slug: string;
  category: Category;
  name: string;
  tagline: string;
  /** One string per breath. Shown as captions while the introduction plays. */
  intro: string[];
  /** Listening time of the full story in minutes. */
  minutes: number;
  audio: StoryAudio;
};

export type Catalogue = {
  /** Every story, in shelf order. */
  stories: StoryCard[];
  /** Slugs for the banner, newest first. Never more than five. */
  latest: string[];
};

/** What a story page needs. */
export type Story = StoryCard & {
  lang: Lang;
  fullName: string;
  /** Language of `blocks`. It is `en` on an Urdu page until the translation exists. */
  bodyLang: Lang;
  /** Language of the facts, the timeline and the references. */
  factsLang: Lang;
  facts: {
    key: 'tribe' | 'knownFor' | 'born' | 'acceptedIslam' | 'died' | 'about' | 'people' | 'mainSources';
    value: string;
  }[];
  /** Empty for an article that has no dates. */
  timeline: { year: string; event: string }[];
  blocks: Block[];
  /** Subtitles for the listening mode, one list for each block. */
  captions: Caption[][];
  references: Inline[][];
};
