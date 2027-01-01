import type { Story } from '@siyar/content/types';
import { useId, useRef } from 'react';
import { dirOf, useLang } from '../i18n.ts';
import { BackIcon, CloseIcon, ForwardIcon, ListIcon, PauseIcon, PlayIcon } from './icons.tsx';
import { toPlainText } from './rich-text.tsx';
import type { StoryReader } from './use-story-reader.ts';

/** The bar at the foot of the screen while a story is read aloud. `sections` holds the block numbers of the headings. */
export const StoryPlayer = ({
  story,
  sections,
  reader,
}: {
  story: Story;
  sections: number[];
  reader: StoryReader;
}) => {
  const { t } = useLang();
  const listId = useId();
  const list = useRef<HTMLElement>(null);
  const block = reader.lines[reader.line]?.block ?? 0;
  const section = Math.max(
    0,
    sections.findLastIndex((start) => start <= block),
  );
  const titleOf = (start: number | undefined) => toPlainText(story.blocks[start ?? 0]?.c ?? []);
  const text = { lang: story.bodyLang, dir: dirOf(story.bodyLang) };

  return (
    <section className="player" aria-label={t.player}>
      <div className="player-progress" aria-hidden="true">
        <i style={{ inlineSize: `${((reader.line + 1) / reader.lines.length) * 100}%` }} />
      </div>
      {!reader.following && (
        <button type="button" className="button player-return" onClick={reader.follow}>
          {t.backToVoice}
        </button>
      )}
      <div className="player-controls pad">
        <button
          type="button"
          className="player-section"
          popoverTarget={listId}
          aria-label={`${t.sections}: ${titleOf(sections[section])}`}
        >
          <ListIcon />
          <span {...text}>{titleOf(sections[section])}</span>
        </button>
        <button
          type="button"
          className="player-step"
          aria-label={t.previousLine}
          onClick={() => reader.step(-1)}
        >
          <BackIcon />
        </button>
        <button
          type="button"
          className="round-button"
          aria-label={reader.paused ? t.play : t.pause}
          onClick={reader.togglePause}
        >
          {reader.paused ? <PlayIcon /> : <PauseIcon />}
        </button>
        <button type="button" className="player-step" aria-label={t.nextLine} onClick={() => reader.step(1)}>
          <ForwardIcon />
        </button>
        <div className="player-end">
          <button type="button" aria-label={`${t.speed}: ${reader.speed}`} onClick={reader.changeSpeed}>
            <bdi dir="ltr">{reader.speed}×</bdi>
          </button>
          <button type="button" aria-label={t.stop} onClick={reader.toggle}>
            <CloseIcon />
          </button>
        </div>
      </div>
      <nav className="player-list" id={listId} ref={list} popover="auto" aria-label={t.sections}>
        {sections.map((start, i) => (
          <button
            key={start}
            type="button"
            aria-current={i === section ? 'true' : undefined}
            onClick={() => {
              list.current?.hidePopover();
              reader.playFrom(reader.firstLine(start));
            }}
            {...text}
          >
            {titleOf(start)}
          </button>
        ))}
      </nav>
    </section>
  );
};
