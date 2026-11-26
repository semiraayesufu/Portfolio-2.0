'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSound } from './Sound';

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const { on, toggle } = useSound();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 8);
    addEventListener('scroll', f, { passive: true }); f();
    return () => removeEventListener('scroll', f);
  }, []);
  return (
    <header className={`top${home ? ' home-top' : ''}${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap">
        <Link className="brand" href="/">Semira Yesufu</Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/#work">Work</Link>
          <Link href="/about/" aria-current={home ? undefined : 'page'}>About</Link>
          <Link href="/#contact">Contact</Link>
          <span className="tools">
            <button className="icon-btn snd" id="snd" type="button" aria-label="Sounds" aria-pressed={on} onClick={toggle}>
              <svg className="on" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
              <svg className="off" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 5 5M21 9l-5 5" /></svg>
            </button>
          </span>
        </nav>
      </div>
    </header>
  );
}
