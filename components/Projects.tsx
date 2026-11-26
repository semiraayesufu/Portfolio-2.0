'use client';
/* Projects: a sticky intro with filters on the left, cards on the right.
   After ajanwachuku.work (layout, filters, "still writing" label) and ebiowei.com (card anatomy). */
import { useEffect, useRef, useState } from 'react';
import { projects, type Area } from '@/lib/content';

const AREAS: ('All' | Area)[] = ['All', 'Product', 'Strategy', 'Venture'];

export default function Projects() {
  const [area, setArea] = useState<'All' | Area>('All');
  const grid = useRef<HTMLDivElement>(null);
  const list = area === 'All' ? projects : projects.filter(p => p.area === area);

  /* cards wipe up as they enter, again whenever the filter changes */
  useEffect(() => {
    const cards = grid.current?.querySelectorAll<HTMLElement>('.card') ?? [];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cards.forEach(c => c.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    cards.forEach(c => io.observe(c));
    return () => io.disconnect();
  }, [area]);

  return (
    <div className="projects">
      <aside className="proj-aside">
        <div className="proj-sticky">
          <h2 className="proj-title"><span className="proj-dot" aria-hidden="true" />Selected projects</h2>
          <p className="proj-blurb">Product, strategy and venture work across fintech, media, health and early-stage companies. Case studies are on the way.</p>
          <p className="proj-tags-label">Filter</p>
          <div className="proj-tags" role="group" aria-label="Filter projects">
            {AREAS.map(a => (
              <button key={a} type="button" className={`proj-tag${area === a ? ' on' : ''}`} aria-pressed={area === a} onClick={() => setArea(a)}>
                {a}<span>{a === 'All' ? projects.length : projects.filter(p => p.area === a).length}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
      <div className="proj-grid" ref={grid} key={area}>
        {list.map((p, i) => {
          const body = (
            <>
              <div className={`card-art c-${p.hue}`}>
                {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span className="card-mark" aria-hidden="true">{p.big ?? p.org.charAt(0)}</span>}
                {!p.href && <span className="card-soon">Case study coming soon</span>}
              </div>
              <p className="card-org">{p.org}</p>
              <h3 className="card-title">{p.title}</h3>
              <p className="card-meta"><span>{p.kind}</span><span>{p.area}</span></p>
            </>
          );
          const cls = `card${i % 3 === 0 ? ' tall' : ''}`;
          return p.href
            ? <a key={p.org + p.title} className={cls} href={p.href} target="_blank" rel="noopener" style={{ ['--i' as string]: i % 2 }}>{body}</a>
            : <article key={p.org + p.title} className={cls} style={{ ['--i' as string]: i % 2 }}>{body}</article>;
        })}
      </div>
    </div>
  );
}
