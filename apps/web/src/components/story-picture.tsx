import { ChapterScene } from '@siyar/scenes';
import { Suspense, useEffect, useRef, useState } from 'react';

/** A picture inside a story. Some stories have twenty, so each is fetched shortly before it comes into view. */
export const StoryPicture = ({ slug, name, opens }: { slug: string; name: string; opens: boolean }) => {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '1200px 0px' },
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={opens ? 'story-picture opens' : 'story-picture'} ref={frame}>
      <Suspense fallback={null}>{near && <ChapterScene slug={slug} name={name} />}</Suspense>
    </div>
  );
};
