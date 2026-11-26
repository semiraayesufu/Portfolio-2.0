'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSound } from './Sound';
import Logo from './Logo';

const links = [
  { href: '/about/', label: 'About' },
  { href: '/#work', label: 'Projects' },
  { href: '/#builds', label: 'Builds' },
  { href: '/#writing', label: 'Writing & Talks' },
  { href: '/#contact', label: 'Contact' },
];

export default function SiteHeader({ home = false, current }: { home?: boolean; current?: string }) {
  const { on, toggle } = useSound();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 8);
    addEventListener('scroll', f, { passive: true }); f();
    return () => removeEventListener('scroll', f);
  }, []);
  return (
    <header className={`top${home ? ' home-top' : ''}${scrolled || open ? ' scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Semira Yesufu, home"><Logo className="logo" /></Link>
        <nav className="nav" aria-label="Primary">
          <span className="nav-links" id="nav-links">
            {links.map(l => (
              <Link key={l.label} href={l.href} onClick={() => setOpen(false)} aria-current={!home && l.label === (current ?? 'About') ? 'page' : undefined}>{l.label}</Link>
            ))}
          </span>
          <span className="tools">
            <button className="icon-btn snd" id="snd" type="button" aria-label="Sounds" aria-pressed={on} onClick={toggle}>
              <svg className="on" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></svg>
              <svg className="off" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 5 5M21 9l-5 5" /></svg>
            </button>
            <button className="icon-btn menu-btn" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(v => !v)}>
              <svg viewBox="0 0 24 24">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
            </button>
          </span>
        </nav>
      </div>
    </header>
  );
}
