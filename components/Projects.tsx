'use client';
/* Projects: a pill filter bar with search, then the cards. */
import { useEffect, useRef, useState } from 'react';
import { projects, type Area } from '@/lib/content';

const AREAS: ('All' | Area)[] = ['All', 'Applied AI', 'Products', 'Strategy'];

export default function Projects() {
  const [area, setArea] = useState<'All' | Area>('All');
  const [q, setQ] = useState('');
  const [searching, setSearching] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  const needle = q.trim().toLowerCase();
  const list = projects
    .filter(p => area === 'All' || p.area === area)
    .filter(p => !needle || `${p.org} ${p.title} ${p.kind} ${p.area}`.toLowerCase().includes(needle));

  useEffect(() => { if (searching) input.current?.focus(); }, [searching]);

  /* cards wipe up as they enter, again whenever the filter changes */
  useEffect(() => {
    const cards = grid.current?.querySelectorAll<HTMLElement>('.card') ?? [];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cards.forEach(c => c.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    cards.forEach(c => io.observe(c));
    return () => io.disconnect();
  }, [area, needle]);

  const closeSearch = () => { setQ(''); setSearching(false); };

  return (
    <div className="projects">
      <div className={`pbar${searching ? ' is-search' : ''}`}>
        <div className="pbar-tabs" role="group" aria-label="Filter projects">
          {AREAS.map(a => (
            <button key={a} type="button" className={`pbar-tab${area === a ? ' on' : ''}`} aria-pressed={area === a} onClick={() => setArea(a)}>{a}</button>
          ))}
        </div>
        <div className="pbar-search">
          <input ref={input} type="search" placeholder="Search projects" aria-label="Search projects" value={q}
            onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') closeSearch(); }} tabIndex={searching ? 0 : -1} />
          <button type="button" className="pbar-icon" aria-label={searching ? 'Close search' : 'Search projects'} aria-expanded={searching}
            onClick={() => (searching ? closeSearch() : setSearching(true))}>
            {searching
              ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>}
          </button>
        </div>
      </div>

      <div className="proj-grid" ref={grid} key={area + needle}>
        {list.map((p, i) => {
          const body = (
            <>
              <div className={`card-art c-${p.hue}${p.image ? ' has-img' : ''}`}>
                {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span className="card-mark" aria-hidden="true">{p.org.replace(/^The /, '').charAt(0)}</span>}
                {!p.href && <span className="card-soon">Case study coming soon</span>}
              </div>
              <p className="card-org">{p.org}</p>
              <h3 className="card-title">{p.title}</h3>
              <p className="card-meta"><span>{p.kind}</span><span>{p.area}</span></p>
            </>
          );
          return p.href
            ? <a key={p.org} className="card" href={p.href} target="_blank" rel="noopener" style={{ ['--i' as string]: i % 2 }}>{body}</a>
            : <article key={p.org} className="card" style={{ ['--i' as string]: i % 2 }}>{body}</article>;
        })}
        {list.length === 0 && <p className="proj-empty">No projects match “{q}”.</p>}
      </div>
    </div>
  );
}
