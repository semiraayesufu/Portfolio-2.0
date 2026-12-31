'use client';
/* Testimonials: one large card at a time with the next one peeking in, like trushaneogi.com.
   Words in [brackets] in the quote are lifted to full brightness. */
import { useEffect, useRef, useState } from 'react';
import { voices } from '@/lib/content';

const lit = (q: string) => q.split(/(\[[^\]]+\])/).map((part, k) =>
  part.startsWith('[') ? <b key={k}>{part.slice(1, -1)}</b> : <span key={k}>{part}</span>);

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const n = voices.length;

  useEffect(() => {
    const t = track.current; if (!t) return;
    const onScroll = () => {
      const cards = [...t.children] as HTMLElement[];
      let best = 0, d = Infinity;
      cards.forEach((c, k) => { const dd = Math.abs(c.offsetLeft - t.offsetLeft - t.scrollLeft); if (dd < d) { d = dd; best = k; } });
      setAt(best);
    };
    t.addEventListener('scroll', onScroll, { passive: true });
    return () => t.removeEventListener('scroll', onScroll);
  }, []);

  const go = (k: number) => {
    const t = track.current; if (!t) return;
    const c = t.children[(k + n) % n] as HTMLElement;
    t.scrollTo({ left: c.offsetLeft - t.offsetLeft, behavior: 'smooth' });
  };

  return (
    <div className="tm">
      <h2 className="tm-head">Testimonials</h2>
      <div className="tm-stage">
        <div className="tm-track" ref={track} tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Testimonials" data-lenis-prevent>
          {voices.map((v, k) => (
            <figure key={v.name} className="tm-card" aria-label={`${k + 1} of ${n}`}>
              <blockquote>“{lit(v.quote)}”</blockquote>
              <figcaption className="tm-who">{v.photo && <img className="tm-face" src={v.photo} alt="" aria-hidden="true" loading="lazy" width={80} height={80} />}<span className="tm-id"><b>{v.name}</b><span>{v.role}</span></span></figcaption>
            </figure>
          ))}
        </div>
        {at > 0 && (
          <button type="button" className="tm-nav prev" aria-label="Previous testimonial" onClick={() => go(at - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
        )}
        {at < n - 1 && (
          <button type="button" className="tm-nav next" aria-label="Next testimonial" onClick={() => go(at + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        )}
      </div>
      <div className="tm-dots">
        {voices.map((v, k) => (
          <button key={v.name} type="button" className={k === at ? 'on' : undefined} aria-label={`Show testimonial ${k + 1}`} aria-current={k === at} onClick={() => go(k)} />
        ))}
      </div>
    </div>
  );
}
