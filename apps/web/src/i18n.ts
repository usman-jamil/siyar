import type { Category, Lang, Story } from '@siyar/content/types';
import { createContext, use } from 'react';

const ur = {
  dir: 'rtl',
  description:
    'انبیائے کرام، صحابہ کرام، صحابیات اور بعد کے اہلِ علم کی زندگی کی کہانیاں، اور بنیادی تصورات پر مضامین، اردو اور انگریزی میں، مکمل حوالوں کے ساتھ۔',
  featured: 'نمایاں کہانیاں',
  filter: 'کہانیوں کی قسم',
  all: 'تمام',
  categories: {
    prophet: 'انبیائے کرام',
    sahabi: 'صحابہ کرام',
    sahabia: 'صحابیات',
    scholar: 'اہلِ علم',
    foundation: 'بنیادی تصورات',
  } as Record<Category, string>,
  minutes: (n: number) => `${n} منٹ`,
  playIntro: 'تعارف سنیں',
  intro: 'تعارف',
  readStory: 'کہانی پڑھیں',
  listen: 'پوری کہانی سنیں',
  stop: 'روکیں',
  like: 'پسند کریں',
  likes: (n: number) => `پسند کرنے والے: ${n}`,
  goOnListening: 'سننا جاری رکھیں',
  player: 'کہانی کا پلیئر',
  backToVoice: 'آواز کی جگہ پر واپس',
  themes: { light: 'روشن انداز', dark: 'گہرا انداز' },
  play: 'چلائیں',
  pause: 'وقفہ',
  previousLine: 'پچھلا جملہ',
  nextLine: 'اگلا جملہ',
  sections: 'کہانی کے حصے',
  speed: 'رفتار',
  close: 'بند کریں',
  pauseBanner: 'بینر روکیں',
  playBanner: 'بینر چلائیں',
  noRecording: 'اصل آواز ابھی ریکارڈ ہونی ہے',
  untranslated: 'اردو ترجمہ جلد آ رہا ہے۔ فی الحال کہانی انگریزی میں ہے۔',
  timeline: 'اہم واقعات',
  references: 'حوالہ جات',
  referencesNote:
    'کہانی کا ہر حوالہ یہاں درج ہے۔ یہ فہرست ایک عوامی ریپازٹری میں ہے، جہاں کوئی بھی اسے پرکھ سکتا ہے اور تصحیح تجویز کر سکتا ہے۔',
  reference: (n: number) => `حوالہ ${n}`,
  noPeople: 'اس سائٹ پر کسی انسان کی تصویر نہیں بنائی جاتی۔ صرف جگہیں، اشیا، روشنی اور موسم دکھائے جاتے ہیں۔',
  contribute: 'یہ ایک عوامی منصوبہ ہے۔ کوئی غلطی یا مسئلہ نظر آئے تو ہمیں ضرور بتائیے۔',
  reportProblem: 'مسئلہ بتائیں',
  viewSource: 'GitHub پر دیکھیں',
  notFound: 'یہ صفحہ موجود نہیں',
  goHome: 'تمام کہانیاں دیکھیں',
  loading: 'کہانی کھل رہی ہے',
  failed: 'کہانی نہیں کھل سکی۔ صفحہ دوبارہ کھولیں۔',
  facts: {
    tribe: 'قبیلہ',
    knownFor: 'وجہِ شہرت',
    born: 'پیدائش',
    acceptedIslam: 'قبولِ اسلام',
    died: 'وفات',
    about: 'موضوع',
    people: 'قوم',
    mainSources: 'بنیادی مآخذ',
  } as Record<Story['facts'][number]['key'], string>,
};

const en: typeof ur = {
  dir: 'ltr',
  description:
    'Life stories of the prophets, of the men and women who were Companions of the Prophet, and of later scholars, and articles on the ideas behind them, in Urdu and English, with full references.',
  featured: 'Featured stories',
  filter: 'Kind of story',
  all: 'All',
  categories: {
    prophet: 'The prophets',
    sahabi: 'The men',
    sahabia: 'The women',
    scholar: 'Scholars',
    foundation: 'Foundations',
  },
  minutes: (n) => `${n} minutes`,
  playIntro: 'Play introduction',
  intro: 'Introduction',
  readStory: 'Read the story',
  listen: 'Listen to the story',
  stop: 'Stop',
  like: 'Like',
  likes: (n: number) => (n === 1 ? '1 like' : `${n} likes`),
  goOnListening: 'Continue listening',
  player: 'Story player',
  backToVoice: 'Back to the voice',
  themes: { light: 'Light look', dark: 'Dark look' },
  play: 'Play',
  pause: 'Pause',
  previousLine: 'Previous sentence',
  nextLine: 'Next sentence',
  sections: 'Parts of the story',
  speed: 'Speed',
  close: 'Close',
  pauseBanner: 'Pause banner',
  playBanner: 'Play banner',
  noRecording: 'The final voice has not been recorded yet',
  untranslated: '',
  timeline: 'Timeline',
  references: 'References',
  referencesNote:
    'Every reference mark in the story leads here. This list is kept in a public repository, where anyone can check it and suggest a correction.',
  reference: (n) => `Reference ${n}`,
  noPeople:
    'No person is ever drawn on this site. The pictures show only places, objects, light and weather.',
  contribute: 'This is a public project. If you find a mistake or a problem, please help by reporting it.',
  reportProblem: 'Report a problem',
  viewSource: 'View on GitHub',
  notFound: 'This page does not exist',
  goHome: 'See all stories',
  loading: 'Opening the story',
  failed: 'The story could not be opened. Please reload the page.',
  facts: {
    tribe: 'Tribe',
    knownFor: 'Known for',
    born: 'Born',
    acceptedIslam: 'Accepted Islam',
    died: 'Died',
    about: 'What it is about',
    people: 'His people',
    mainSources: 'Main sources',
  },
};

export const strings = { ur, en };

export const LangContext = createContext<Lang>('ur');

/** The current language and its texts. */
export const useLang = () => {
  const lang = use(LangContext);
  return { lang, t: strings[lang] };
};

export const dirOf = (lang: Lang) => strings[lang].dir as 'rtl' | 'ltr';
