'use client';
/* Travel, after dnbls.com: big stacked place names on the left, the chosen place's photos on the right. */
import { useState } from 'react';
import { places } from '@/lib/content';

export default function Places() {
  const [at, setAt] = useState(0);
  const p = places[at];
  const tiles = p.photos.length ? p.photos : [null, null, null, null];
  return (
    <div className="pl">
      <p className="pl-k">Explore by place</p>
      <div className="pl-grid">
        <ul className="pl-names">
          {places.map((x, i) => (
            <li key={x.city}>
              <button type="button" className={i === at ? 'on' : undefined} aria-pressed={i === at} onClick={() => setAt(i)}>
                {x.city}<sup>{x.country}</sup>
              </button>
            </li>
          ))}
        </ul>
        <div className="pl-photos" key={p.city} aria-live="polite">
          {tiles.map((src, i) => src
            ? <img key={src} src={src} alt={`${p.city}, ${p.country}`} loading="lazy" className={`t${i}`} />
            : <div key={i} className={`pl-ph t${i}`} aria-hidden="true"><span>{p.city}</span></div>)}
        </div>
      </div>
    </div>
  );
}
