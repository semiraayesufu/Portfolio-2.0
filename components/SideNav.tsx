'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const items = [
  { id: 'work', label: 'Projects' },
  { id: 'builds', label: 'Builds' },
  { id: 'writing', label: 'Writing & Talks' },
  { id: 'words', label: 'Testimonials' },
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
      <Link href="/about/">About</Link>
      {items.map(i => <a key={i.id} href={`#${i.id}`} className={active === i.id ? 'on' : ''}>{i.label}</a>)}
    </nav>
  );
}
