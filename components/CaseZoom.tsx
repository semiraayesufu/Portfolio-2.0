'use client';
/* Click any case study image, or focus it and press Enter, to see it full size. Esc, a click or the close button dismisses it. */
import { useEffect, useRef, useState } from 'react';

export default function CaseZoom() {
  const [src, setSrc] = useState<{ src: string; alt: string } | null>(null);
  const back = useRef<HTMLElement | null>(null);
  const shut = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const show = (img: HTMLImageElement) => { back.current = img; setSrc({ src: img.currentSrc || img.src, alt: img.alt }); };
    const click = (e: MouseEvent) => {
      const img = (e.target as HTMLElement).closest('.cs-fig img') as HTMLImageElement | null;
      if (img) show(img);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSrc(null);
      const img = (e.target as HTMLElement).closest?.('.cs-fig img') as HTMLImageElement | null;
      if (img && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(img); }
    };
    document.addEventListener('click', click);
    addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); removeEventListener('keydown', key); };
  }, []);
  useEffect(() => {
    if (src) shut.current?.focus();
    else back.current?.focus();
  }, [src]);
  if (!src) return null;
  return (
    <div className="pl-box cs-zoom" role="dialog" aria-modal="true" aria-label={src.alt || 'Image'} onClick={() => setSrc(null)}>
      <button ref={shut} type="button" className="pl-close" aria-label="Close image" onClick={() => setSrc(null)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
      <img src={src.src} alt={src.alt} />
      {src.alt && <p>{src.alt}</p>}
    </div>
  );
}
