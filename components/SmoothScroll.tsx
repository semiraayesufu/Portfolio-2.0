'use client';
/* Lenis smooth scrolling, with in-page anchor links routed through it */
import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null; if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || url.hash.length < 2) return;
      const t = document.querySelector(url.hash); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t as HTMLElement, { offset: -72 });
    };
    document.addEventListener('click', click);
    return () => { cancelAnimationFrame(id); document.removeEventListener('click', click); lenis.destroy(); };
  }, []);
  return null;
}
