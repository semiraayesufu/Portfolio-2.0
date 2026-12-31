'use client';
/* A quiet rail of dots down the left edge. Each dot is a section; hover shows its name. */
import { useEffect, useState } from 'react';

const homeItems = [
  { id: 'work', label: 'Projects' },
  { id: 'builds', label: 'Beyond the 9 to 5' },
  { id: 'words', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export default function SideNav({ items = homeItems }: { items?: { id: string; label: string }[] }) {
  const [active, setActive] = useState('');
  useEffect(() => {
    /* the active dot is the last section whose top has passed the middle of the screen */
    const pick = () => {
      if (scrollY < innerHeight * .6) { setActive(''); return; }
      let cur = '';
      items.forEach(i => { const s = document.getElementById(i.id); if (s && s.getBoundingClientRect().top < innerHeight * .5) cur = i.id; });
      setActive(cur);
    };
    pick();
    addEventListener('scroll', pick, { passive: true });
    addEventListener('resize', pick);
    return () => { removeEventListener('scroll', pick); removeEventListener('resize', pick); };
  }, [items]);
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
