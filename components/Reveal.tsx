'use client';
/* Adds .in to headings, blocks, tiles and line-split text as they scroll into view */
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const targets = document.querySelectorAll('[data-lines]:not([data-instant]), .rv-rise, .wipe');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      targets.forEach(t => t.classList.add('in')); return;
    }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, [path]);
  return null;
}
