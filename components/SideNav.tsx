'use client';
/* A quiet rail of dots down the left edge. Each dot is a section; hover shows its name. */
import { useEffect, useState } from 'react';

const items = [
  { id: 'work', label: 'Projects' },
  { id: 'builds', label: 'Beyond the 9 to 5' },
  { id: 'writing', label: 'Writing' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'words', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export default function SideNav() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    items.forEach(i => { const s = document.getElementById(i.id); if (s) io.observe(s); });
    const hero = () => { if (scrollY < innerHeight * .6) setActive(''); };
    addEventListener('scroll', hero, { passive: true });
    return () => { io.disconnect(); removeEventListener('scroll', hero); };
  }, []);
  return (
    <nav className={`dots${active ? ' show' : ''}`} aria-label="Sections">
      {items.map(i => (
        <a key={i.id} href={`#${i.id}`} className={active === i.id ? 'on' : undefined} aria-label={i.label} aria-current={active === i.id ? 'true' : undefined}>
          <span className="dot-tip">{i.label}</span>
        </a>
      ))}
    </nav>
  );
}
