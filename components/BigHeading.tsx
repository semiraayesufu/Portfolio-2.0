'use client';
/* Large staggered heading, after the "Side + Projects" title on dnbls.com.
   Each word rises out of its own mask when the heading scrolls into view. */
import { useEffect, useRef } from 'react';

export default function BigHeading({ words, mark = '+', id }: { words: { t: string; indent?: number; em?: boolean }[]; mark?: string; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <h2 ref={ref} id={id} className="big-head" aria-label={words.map(w => w.t).join(' ')}>
      <span className="big-mark" aria-hidden="true"><span>{mark}</span></span>
      <span className="big-words" aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="big-row" style={{ ['--indent' as string]: `${w.indent ?? 0}em`, ['--i' as string]: i }}>
            <span className="big-mask"><span className={`big-w${w.em ? ' em' : ''}`}>{w.t}</span></span>
          </span>
        ))}
      </span>
    </h2>
  );
}
