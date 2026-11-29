'use client';
/* Lenis smooth scrolling, with in-page anchor links routed through it.
   Every new page, and every reload, starts at the top unless the link points to a section. */
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const path = usePathname();

  useEffect(() => {
    try { history.scrollRestoration = 'manual'; } catch {}
    if (!location.hash) window.scrollTo(0, 0);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;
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
    return () => { cancelAnimationFrame(id); document.removeEventListener('click', click); lenis.destroy(); lenisRef.current = null; };
  }, []);

  /* a new page starts fresh at the top */
  useEffect(() => {
    if (location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [path]);

  return null;
}
