'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from './Logo';

const links: { href: string; label: string; external?: boolean }[] = [
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/resources/', label: 'Resources' },
  { href: 'https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/edit?usp=sharing', label: 'CV', external: true },
  { href: '/fun/', label: 'Fun' },
];

export default function SiteHeader({ home = false, current }: { home?: boolean; current?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  useEffect(() => { setDark(document.documentElement.dataset.theme !== 'light'); }, []);
  const flip = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0C0C0C' : '#FFFFFF');
    try { localStorage.setItem('sy-theme', next); } catch {}
    setDark(!dark);
  };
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
              l.external
                ? <a key={l.label} href={l.href} target="_blank" rel="noopener" onClick={() => setOpen(false)}>{l.label}</a>
                : <Link key={l.label} href={l.href} onClick={() => setOpen(false)} aria-current={!home && l.label === (current ?? 'About') ? 'page' : undefined}>{l.label}</Link>
            ))}
          </span>
          <span className="tools">
            <button className="icon-btn theme-btn" type="button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={flip}>
              {dark
                ? <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
                : <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>}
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
