'use client';
/* Travel, after dnbls.com: big stacked place names on the left, a compact photo grid on the right.
   A photo can carry a focal point after a bar, as in '/x.webp|50% 60%'.
   The grid layout changes with the number of photos, every photo shares one colour grade, and a click opens it larger. */
import { useEffect, useState } from 'react';
import { places, placeAlts } from '@/lib/content';

export default function Places() {
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const p = places[at];
  const tiles: (string | null)[] = p.photos.length ? p.photos : [null, null, null, null];
  const n = Math.min(Math.max(tiles.length, 3), 5);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen(i => (i === null ? i : (i + 1) % p.photos.length));
      if (e.key === 'ArrowLeft') setOpen(i => (i === null ? i : (i - 1 + p.photos.length) % p.photos.length));
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, p.photos.length]);

  return (
    <div className="pl">
      <p className="pl-k">Explore by city</p>
      <div className="pl-grid">
        <ul className="pl-names">
          {places.map((x, i) => (
            <li key={x.city}>
              <button type="button" className={i === at ? 'on' : undefined} aria-pressed={i === at} onClick={() => { setAt(i); setOpen(null); }}>
                {x.city}<sup>{x.country}</sup>
              </button>
            </li>
          ))}
        </ul>
        <figure className={`pl-photos n${n}${p.tall ? ' tall' : ''}`} key={p.city} aria-live="polite">
          {tiles.map((src, i) => src
            ? <button key={src} type="button" className={`pl-tile t${i}`} aria-label={`View ${p.city} photo ${i + 1}`} onClick={() => setOpen(i)}>
                <img src={src.split('|')[0]} alt={placeAlts[src.split('|')[0].split('/').pop()!.replace('.webp', '')] ?? `${p.city}, ${p.country}`} loading="lazy" style={src.includes('|') ? { objectPosition: src.split('|')[1] } : undefined} />
              </button>
            : <div key={i} className={`pl-tile pl-ph t${i}`} aria-hidden="true"><span>{p.city}</span></div>)}
        </figure>
      </div>
      {open !== null && p.photos[open] && (
        <div className="pl-box" role="dialog" aria-modal="true" aria-label={`${p.city} photo ${open + 1}`} onClick={() => setOpen(null)}>
          <img src={p.photos[open].split('|')[0]} alt={placeAlts[p.photos[open].split('|')[0].split('/').pop()!.replace('.webp', '')] ?? `${p.city}, ${p.country}`} />
          <p>{p.city} <span>{open + 1} / {p.photos.length}</span></p>
        </div>
      )}
    </div>
  );
}
