'use client';
/* Home: Beyond the 9 to 5. Intro on the left like Speaking, and on the right a card carousel
   that scrolls like the testimonials. Each card opens its section on the Resources page. */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { beyond } from '@/lib/content';
import ResCover from '@/components/ResCover';

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;
const hl = (s: string, tone: string) => s.split(/(\[[^\]]+\])/).map((x, i) => x.startsWith('[') ? <span key={i} className={`hl hl-${tone}`}>{x.slice(1, -1)}</span> : x);

export default function Beyond() {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const n = beyond.length;
  useEffect(() => {
    const t = track.current; if (!t) return;
    const f = () => {
      const cards = [...t.children] as HTMLElement[];
      let best = 0, d = Infinity;
      cards.forEach((c, k) => { const dd = Math.abs(c.offsetLeft - t.offsetLeft - t.scrollLeft); if (dd < d) { d = dd; best = k; } });
      setAt(best);
    };
    t.addEventListener('scroll', f, { passive: true });
    return () => t.removeEventListener('scroll', f);
  }, []);
  const go = (k: number) => {
    const t = track.current; if (!t) return;
    const c = t.children[Math.max(0, Math.min(n - 1, k))] as HTMLElement;
    t.scrollTo({ left: c.offsetLeft - t.offsetLeft, behavior: 'smooth' });
  };
  return (
    <section className="ab3-sec ab5-ruled" aria-labelledby="by-h">
    <div className="arch">
      <div className="arch-intro">
        <p className="ab3-k"><span className="hl">Resources</span></p>
        <h2 id="by-h" className="arch-title sp-h">Beyond the<br />9 to 5</h2>
        <p className="arch-blurb">Beyond building products and processes, I want to be a beacon of hope for others to do more and be more. These are the little ways I live out that belief.</p>
        <Link className="arch-link wr-more by-all" href="/resources/">See all resources <Go /></Link>
      </div>
      <div className="by-car">
        <div className="tm-stage">
          <ul className="by-track" ref={track} tabIndex={0} aria-label="Ways I share what I know" data-lenis-prevent>
            {beyond.map(b => (
              <li key={b.id} className="by-card">
                <Link className="by-tile" href={`/resources/#${b.id}`}>
                  <span className={`by-media by-m-${b.id}`}>{b.image ? <img src={b.image} alt={'alt' in b ? b.alt : ''} loading="lazy" /> : <ResCover kind={b.cover as 'writing' | 'workflows'} />}{b.id === 'path4her' && <img className="by-sticker" src="/assets/builds/sticker-p.webp" alt="Path4Her sticker" aria-hidden="true" loading="lazy" />}</span>
                  <b className="by-name">{b.name}</b>
                  <span className="by-line">{hl(b.line, b.tone)}</span>
                  <span className="by-go">Explore <Go /></span>
                </Link>
              </li>
            ))}
          </ul>
          {at > 0 && <button type="button" className="tm-nav prev" aria-label="Previous" onClick={() => go(at - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>}
          {at < n - 1 && <button type="button" className="tm-nav next" aria-label="Next" onClick={() => go(at + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>}
        </div>
        <div className="tm-dots">
          {beyond.map((b, k) => <button key={b.id} type="button" className={k === at ? 'on' : undefined} aria-label={`Show ${b.name}`} aria-current={k === at} onClick={() => go(k)} />)}
        </div>
      </div>
    </div>
    </section>
  );
}
