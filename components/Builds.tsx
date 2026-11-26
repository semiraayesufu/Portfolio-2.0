'use client';
/* Things I've built: a running archive. Each row opens to show the story,
   and Path4Her opens into its own branded panel. */
import { useState } from 'react';
import { builds } from '@/lib/content';
import Arrow from '@/components/Arrow';

export default function Builds() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="arch">
      <div className="arch-intro">
        <h2 className="arch-title"><span className="arch-mark" aria-hidden="true" />Things I’ve built</h2>
        <p className="arch-blurb">Beyond my day job, I build things that help others do more and be more. A nonprofit championing access to tech for young women and girls, toolkits and a book I’ve shared along the way.</p>
      </div>
      <ul className="arch-list">
        {builds.map((b, i) => {
          const isOpen = open === i;
          return (
            <li key={b.name} className={`arch-row${isOpen ? ' open' : ''}`}>
              <button type="button" className="arch-head" aria-expanded={isOpen} aria-controls={`arch-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="arch-name">{b.name}</span>
                <span className="arch-what">{b.what}</span>
                <span className="arch-tag">{b.tag}</span>
                <svg className="arch-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="arch-body" id={`arch-${i}`} role="region" hidden={!isOpen}>
                {b.brand === 'path4her' ? (
                  <div className="p4h">
                    <p className="p4h-kick">Championing access to tech</p>
                    <p className="p4h-head">Empowering young women and girls with <span>tech and AI skills</span></p>
                    {b.body.map(t => <p key={t} className="p4h-p">{t}</p>)}
                    {b.stats && <dl className="p4h-stats">{b.stats.map(s => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}</dl>}
                    {b.href && <a className="p4h-btn" href={b.href} target="_blank" rel="noopener">{b.cta}</a>}
                  </div>
                ) : (
                  <div className="arch-text">
                    {b.body.map(t => <p key={t}>{t}</p>)}
                    {b.href && <a className="arch-link" href={b.href} target="_blank" rel="noopener">{b.cta} <Arrow /></a>}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
