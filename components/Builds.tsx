'use client';
/* Things I've built: a running archive. Each row opens to show the story and a small
   image carousel, like ajanwachuku.work. Path4Her keeps its own brand colours. */
import { useState } from 'react';
import { builds, type Shot } from '@/lib/content';
import Arrow from '@/components/Arrow';

function Carousel({ shots, name }: { shots: Shot[]; name: string }) {
  const [i, setI] = useState(0);
  const n = shots.length;
  const go = (d: number) => setI(v => (v + d + n) % n);
  return (
    <div className="arch-car" role="group" aria-roledescription="carousel" aria-label={`${name} images`}>
      <div className="arch-frame">
        {shots.map((s, k) => (
          <figure key={s.src} className={`arch-shot${k === i ? ' on' : ''}${s.fit === 'cover' ? ' is-cover' : ''}${s.tone ? ' tone-' + s.tone : ''}`} aria-hidden={k !== i}
            style={{ ['--shot' as string]: `url(${s.src})` }}>
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      {n > 1 && (
        <div className="arch-ctrl">
          <span className="arch-count" aria-live="polite">{i + 1}/{n}</span>
          <button type="button" aria-label="Previous image" onClick={() => go(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
          <button type="button" aria-label="Next image" onClick={() => go(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
      )}
    </div>
  );
}

export default function Builds() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="arch">
      <div className="arch-intro">
        <h2 className="arch-title"><span className="arch-mark" aria-hidden="true" />Things I’ve built</h2>
        <p className="arch-blurb">Beyond building products and processes, I want to be a beacon of hope for others to do more and be more. Today, that looks like a nonprofit for young women and girls in tech, toolkits for job seekers and a book for new designers.</p>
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
                  <div className="arch-text">
                    {b.shots && <Carousel shots={b.shots} name={b.name} />}
                    {b.body.map(t => <p key={t}>{t}</p>)}
                    {b.href && <a className="arch-link" href={b.href} target="_blank" rel="noopener">{b.cta} <Arrow /></a>}
                  </div>
                ) : (
                  <div className="arch-text">
                    {b.body.map(t => <p key={t}>{t}</p>)}
                    {b.shots && <Carousel shots={b.shots} name={b.name} />}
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
