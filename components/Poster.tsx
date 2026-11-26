'use client';
/* Pinned Portfolio index, after dnbls.com: the panel stays put while you scroll,
   and each role lights up in turn. Hover picks a role directly on desktop. */
import { useEffect, useRef, useState } from 'react';
import { experience } from '@/lib/content';

export default function Poster() {
  const wrap = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const hover = useRef<number | null>(null);
  const n = experience.length;

  useEffect(() => {
    const el = wrap.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    io.observe(el);
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      if (hover.current === null) setActive(Math.min(n - 1, Math.floor(p * n)));
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); };
  }, [n]);

  const cur = experience[active];
  return (
    <section ref={wrap} className={`poster${inView ? ' in' : ''}`} id="portfolio" aria-labelledby="poster-h" style={{ ['--n' as string]: n }}>
      <div className="poster-pin">
        <div className="poster-bg" aria-hidden="true">
          {experience.map((x, i) => (
            <span key={x.org} className={`poster-field c-${x.hue}${i === active ? ' on' : ''}`}><b>{x.org.charAt(0)}</b></span>
          ))}
        </div>
        <div className="poster-top">
          <h2 id="poster-h" className="poster-kick">Portfolio <span aria-hidden="true">›</span> Experience</h2>
          <p className="poster-count" aria-live="polite">{active + 1} / {n}</p>
        </div>
        <ul className="poster-list" onMouseLeave={() => { hover.current = null; }}>
          {experience.map((x, i) => (
            <li key={x.org} style={{ ['--i' as string]: i }}>
              <a href={x.href} className={`poster-link${i === active ? ' on' : ''}`}
                 onMouseEnter={() => { hover.current = i; setActive(i); }}
                 onFocus={() => setActive(i)}>
                <span className="poster-org">{x.org}</span>
                <span className="poster-role">{x.role}</span>
                <span className="poster-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="poster-foot">
          <p key={cur.org} className="poster-line">{cur.line}</p>
          <span className="poster-bar" aria-hidden="true"><i /></span>
        </div>
      </div>
    </section>
  );
}
