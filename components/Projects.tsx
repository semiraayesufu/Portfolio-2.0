'use client';
/* Selected projects: a heading, a pill filter bar with search, then a two-column grid.
   Cards follow rachelchen.tech: a wide thumbnail, one quiet caption line, and a cursor tag on hover. */
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { projects, type Area } from '@/lib/content';

/* three colours per card feed a soft, grainy gradient like rachelchen.tech */
const bgVars = (bg?: string) => {
  const [a, b, c] = (bg ?? '#26262B,#3A3A42,#1A1A1E').split(',');
  return { ['--g1' as string]: a, ['--g2' as string]: b, ['--g3' as string]: c };
};

const AREAS: ('All' | Area)[] = ['All', 'Applied AI', 'Products', 'Strategy'];

export default function Projects() {
  const [area, setArea] = useState<'All' | Area>('All');
  const [q, setQ] = useState('');
  const [searching, setSearching] = useState(false);
  const [all, setAll] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => { const m = matchMedia('(max-width: 700px)'); const f = () => setMobile(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  /* phones show four, larger screens six */
  const LIMIT = mobile ? 4 : 6;
  const input = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);

  const needle = q.trim().toLowerCase();
  const matches = projects
    .filter(p => area === 'All' || p.area === area)
    .filter(p => !needle || `${p.org} ${p.title} ${p.kind} ${p.area}`.toLowerCase().includes(needle));
  /* the full list shows only a few until "View more"; filters and search always show every match */
  const capped = area === 'All' && !needle && !all && matches.length > LIMIT;
  const list = capped ? matches.slice(0, LIMIT) : matches;

  useEffect(() => { if (searching) input.current?.focus(); }, [searching]);

  /* cards rise in as they enter, again whenever the filter changes */
  useEffect(() => {
    const cards = grid.current?.querySelectorAll<HTMLElement>('.card') ?? [];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cards.forEach(c => c.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    cards.forEach(c => io.observe(c));
    return () => io.disconnect();
  }, [area, needle, all]);

  /* a small tag follows the pointer over a card */
  useEffect(() => {
    const g = grid.current, t = tag.current; if (!g || !t || !matchMedia('(hover: hover)').matches) return;
    const move = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.card');
      if (!card || !card.dataset.tag) { t.classList.remove('on'); return; }
      t.textContent = card.dataset.tag || '';
      t.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
      t.classList.add('on');
    };
    const leave = () => t.classList.remove('on');
    g.addEventListener('pointermove', move); g.addEventListener('pointerleave', leave);
    return () => { g.removeEventListener('pointermove', move); g.removeEventListener('pointerleave', leave); };
  }, []);

  const closeSearch = () => { setQ(''); setSearching(false); };

  return (
    <div className="projects">
      <h2 className="proj-heading">Selected projects</h2>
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

      <div className="proj-grid" ref={grid} key={area + needle + all}>
        {[0, 1].map(col => (
          <div className="proj-col" key={col}>
            {list.map((p, i) => {
              if (i % 2 !== col) return null;
              const body = (
                <>
                  <div className={`card-art c-${p.hue}${p.image ? ' has-img' : ''}${p.bleed ? ' is-bleed' : ''}${p.mesh ? ' is-mesh' : ''}`} style={{ aspectRatio: p.ar ?? '16 / 10', ...bgVars(p.bg) }}>
                    {p.image ? <img src={p.image} alt={`${p.org} project cover`} loading="lazy" /> : <span className="card-mark" aria-hidden="true">{p.org.replace(/^The /, '')}</span>}
                    {p.locked && <span className="art-lock" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /></svg>Locked</span>}
                  </div>
                  <p className="card-cap">
                    <span className="cap-org">{p.org}</span><span className="cap-sep" aria-hidden="true">/</span>
                    <span className="cap-meta">{`${p.kind}${p.year ? ', ' + p.year : ''}`}</span>
                    {p.locked && <span className="cap-lock" aria-label="Locked under NDA" title="Locked"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /></svg></span>}
                  </p>
                  <p className="card-line">{p.title}</p>
                </>
              );
              return p.href
                ? <Link key={p.org} className="card" href={p.href} data-tag={p.locked ? 'Enter password to view' : 'View case study'} style={{ ['--i' as string]: col, order: i }}>{body}</Link>
                : <article key={p.org} className="card is-static" {...(p.locked ? { 'data-tag': 'Locked under NDA' } : {})} style={{ ['--i' as string]: col, order: i }}>{body}</article>;
            })}
          </div>
        ))}
        {list.length === 0 && <p className="proj-empty">No projects match “{q}”.</p>}
      </div>
      {capped && (
        <div className="proj-more">
          <button type="button" className="fun-btn ghost" onClick={() => setAll(true)}>View all {matches.length} projects</button>
        </div>
      )}
      <div className="card-tag" ref={tag} aria-hidden="true" />
    </div>
  );
}
