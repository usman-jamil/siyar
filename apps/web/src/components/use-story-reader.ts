import type { Story } from '@siyar/content/types';
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react';
import { mediaUrl, narrate, type Narrator } from '../audio/narrate.ts';
import { useIntro } from './intro-player.tsx';
import { toPlainText } from './rich-text.tsx';

const SPEEDS = [1, 1.15, 0.85];

const placeKey = (story: Story) => `siyar:place:${story.lang}/${story.slug}`;

/** The paragraph where listening stopped last time. It stays on this device and is never sent anywhere. */
const savedPlace = (story: Story): number => {
  try {
    const block = Number(localStorage.getItem(placeKey(story)));
    return Number.isInteger(block) && block > 0 && block < story.blocks.length ? block : 0;
  } catch {
    // Some browsers forbid storage in private windows.
    return 0;
  }
};

const savePlace = (story: Story, block: number) => {
  try {
    if (block > 0) localStorage.setItem(placeKey(story), String(block));
    else localStorage.removeItem(placeKey(story));
  } catch {
    // Then the story starts from the beginning next time.
  }
};

const never = () => () => {};

/** The part of the screen where the spoken sentence is comfortable to read: below the top, above the player. */
const TOP = 0.14;
const BOTTOM = 0.74;
/** Where a sentence is put when the page has to move. */
const TARGET = 0.3;

/** Sentences are numbered through the whole story, and carry that number in the page. */
const elementOf = (line: number) => document.querySelector(`[data-line="${line}"]`);
const boxOf = (line: number) => elementOf(line)?.getBoundingClientRect() ?? null;

/** How far to scroll, so that the sentence is easy to read and a picture just above it is seen in full. */
const distanceTo = (line: number, box: DOMRect) => {
  const sentence = elementOf(line);
  const above = sentence?.previousElementSibling ? null : sentence?.parentElement?.previousElementSibling;
  if (above?.classList.contains('story-picture')) {
    const distance = above.getBoundingClientRect().top - innerHeight * 0.06;
    if (box.bottom - distance <= innerHeight * BOTTOM) return distance;
  }
  return box.top - innerHeight * TARGET;
};

/** Reads the story aloud, says which sentence is being read, and keeps that sentence in view. */
export const useStoryReader = (story: Story) => {
  const lines = story.sentences.flatMap((list, block) => list.map((sentence) => ({ ...sentence, block })));
  const firstLine = (block: number) =>
    Math.max(
      0,
      lines.findIndex((l) => l.block === block),
    );

  const [line, setLine] = useState(-1);
  /** Stays true while paused. */
  const [reading, setReading] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  /** False after the reader has scrolled away from the voice. */
  const [following, setFollowing] = useState(true);
  const narrator = useRef<Narrator | null>(null);
  const intro = useIntro();
  // Read again on every render. Nothing else on the page changes it.
  const place = useSyncExternalStore(
    never,
    () => savedPlace(story),
    () => 0,
  );

  const end = () => {
    narrator.current?.stop();
    narrator.current = null;
    setReading(false);
    setPaused(false);
    setLine(-1);
  };

  const start = () => {
    setReading(true);
    setFollowing(true);
    const times = lines.flatMap((l) => (l.at === undefined ? [] : [l.at]));
    narrator.current = narrate({
      lang: story.bodyLang,
      lines: lines.map((l) => toPlainText(l.c)),
      src: mediaUrl(story.audio.story),
      times: times.length === lines.length ? times : undefined,
      rate: 0.92,
      pause: 250,
      from: firstLine(place),
      speed,
      onLine: setLine,
      onEnd: () => {
        savePlace(story, 0);
        end();
      },
    });
  };

  const togglePause = () => {
    if (paused) narrator.current?.resume();
    else narrator.current?.pause();
    setPaused(!paused);
  };

  const block = lines[line]?.block;
  useEffect(() => {
    if (block !== undefined) savePlace(story, block);
  }, [story, block]);

  // Two voices at once would be unreadable, so the introduction takes over from the story.
  const [introWasPlaying, setIntroWasPlaying] = useState(intro.playing);
  if (introWasPlaying !== intro.playing) {
    setIntroWasPlaying(intro.playing);
    if (intro.playing) {
      setReading(false);
      setPaused(false);
      setLine(-1);
    }
  }
  useEffect(() => {
    if (intro.playing) narrator.current?.stop();
  }, [intro.playing]);

  useEffect(() => () => narrator.current?.stop(), []);

  /** Until this moment, scrolling is the page's own and not the reader's. */
  const ownScrollUntil = useRef(0);
  const show = (target: number) => {
    const box = boxOf(target);
    if (!box || (box.top >= innerHeight * TOP && box.bottom <= innerHeight * BOTTOM)) return;
    const distance = distanceTo(target, box);
    // A long jump would fly past half the story, and fetch its pictures on the way.
    const behavior = Math.abs(distance) > 2 * innerHeight ? 'instant' : 'auto';
    ownScrollUntil.current = performance.now() + 3000;
    window.scrollBy({ top: distance, behavior });
  };

  const onNewLine = useEffectEvent(() => {
    if (following && line >= 0) show(line);
  });
  useEffect(() => onNewLine(), [line]);

  const onScroll = useEffectEvent(() => {
    const box = boxOf(line);
    // Scrolling back to the voice is enough to follow it again.
    if (box && performance.now() > ownScrollUntil.current)
      setFollowing(box.bottom > 0 && box.top < innerHeight * 0.9);
  });
  useEffect(() => {
    if (!reading) return;
    const scrolled = () => onScroll();
    const readerScrolls = () => {
      ownScrollUntil.current = 0;
    };
    const ended = () => {
      ownScrollUntil.current = 0;
      onScroll();
    };
    const listeners = { scroll: scrolled, scrollend: ended, wheel: readerScrolls, touchmove: readerScrolls };
    for (const [name, listener] of Object.entries(listeners))
      window.addEventListener(name, listener, { passive: true });
    return () => {
      for (const [name, listener] of Object.entries(listeners)) window.removeEventListener(name, listener);
    };
  }, [reading]);

  const goTo = (target: number) => {
    const to = Math.min(Math.max(target, 0), lines.length - 1);
    setFollowing(true);
    // The effect above does not run for a sentence that is being read already.
    if (to === line) show(to);
    narrator.current?.seek(to);
  };

  return {
    lines,
    firstLine,
    line,
    reading,
    paused,
    speed,
    following,
    /** True when `toggle` would go on from a place in the middle. */
    started: place > 0,
    toggle: () => (reading ? end() : start()),
    togglePause,
    /** One sentence back or forward. A paused voice stays paused. */
    step: (by: number) => goTo(line + by),
    /** Somebody pointed at a sentence or a section, so the voice speaks from there. */
    playFrom: (target: number) => {
      goTo(target);
      if (paused) togglePause();
    },
    follow: () => {
      setFollowing(true);
      show(line);
    },
    changeSpeed: () => {
      const value = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length] ?? 1;
      setSpeed(value);
      narrator.current?.setSpeed(value);
    },
  };
};

export type StoryReader = ReturnType<typeof useStoryReader>;
