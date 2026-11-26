'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const items = [
  { id: 'work', label: 'Work' },
  { id: 'builds', label: 'Builds' },
  { id: 'words', label: 'Kind words' },
  { id: 'contact', label: 'Contact' },
];

export default function SideNav() {
  const [active, setActive] = useState('work');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-35% 0px -60% 0px' });
    items.forEach(i => { const s = document.getElementById(i.id); if (s) io.observe(s); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="side" aria-label="Sections">
      <a href="#work" className={active === 'work' ? 'on' : ''}>Work</a>
      <a href="#builds" className={active === 'builds' ? 'on' : ''}>Builds</a>
      <a href="#words" className={active === 'words' ? 'on' : ''}>Kind words</a>
      <Link href="/about/">About</Link>
      <a href="#contact" className={active === 'contact' ? 'on' : ''}>Contact</a>
    </nav>
  );
}
