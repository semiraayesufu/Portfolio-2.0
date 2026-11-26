'use client';
/* Click any case study image to see it full size. Esc, a click or the close button dismisses it. */
import { useEffect, useState } from 'react';

export default function CaseZoom() {
  const [src, setSrc] = useState<{ src: string; alt: string } | null>(null);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const img = (e.target as HTMLElement).closest('.cs-fig img') as HTMLImageElement | null;
      if (img) setSrc({ src: img.currentSrc || img.src, alt: img.alt });
    };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setSrc(null); };
    document.addEventListener('click', click);
    addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); removeEventListener('keydown', key); };
  }, []);
  if (!src) return null;
  return (
    <div className="pl-box cs-zoom" role="dialog" aria-modal="true" aria-label={src.alt || 'Image'} onClick={() => setSrc(null)}>
      <img src={src.src} alt={src.alt} />
      {src.alt && <p>{src.alt}</p>}
    </div>
  );
}
