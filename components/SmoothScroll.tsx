'use client';
/* Lenis smooth scrolling, with in-page anchor links routed through it.
   A page opened from a link starts at the top. Going back, going forward or reloading
   returns to where the reader left that page. */
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

const KEY = 'scroll:';

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const returning = useRef(false);
  const path = usePathname();

  useEffect(() => {
    try { history.scrollRestoration = 'manual'; } catch {}
    const nav = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
    returning.current = nav === 'back_forward' || nav === 'reload';
    const pop = () => { returning.current = true; };
    window.addEventListener('popstate', pop);
    let t = 0;
    const save = () => { clearTimeout(t); t = window.setTimeout(() => { try { sessionStorage.setItem(KEY + location.pathname, String(Math.round(window.scrollY))); } catch {} }, 120); };
    window.addEventListener('scroll', save, { passive: true });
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
    return () => { cancelAnimationFrame(id); document.removeEventListener('click', click); lenis.destroy(); lenisRef.current = null; window.removeEventListener('popstate', pop); window.removeEventListener('scroll', save); };
  }, []);

  /* a page opened from a link starts at the top; a page returned to picks up where it was */
  useEffect(() => {
    if (location.hash) return;
    const go = (y: number) => { lenisRef.current?.scrollTo(y, { immediate: true, force: true }); window.scrollTo(0, y); };
    let saved = 0;
    if (returning.current) { try { saved = Number(sessionStorage.getItem(KEY + location.pathname)) || 0; } catch {} }
    returning.current = false;
    go(saved);
    if (!saved) return;
    /* content such as an unlocked case can still be laying out, so try again as it grows */
    const ids = [150, 450, 900, 1600].map(ms => window.setTimeout(() => { if (Math.abs(window.scrollY - saved) > 4) go(saved); }, ms));
    return () => ids.forEach(clearTimeout);
  }, [path]);

  return null;
}
