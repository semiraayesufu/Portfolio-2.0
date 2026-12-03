'use client';
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import Logo from './Logo';

const links: { href: string; label: string; external?: boolean }[] = [
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/resources/', label: 'Resources' },
  { href: 'https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/edit?usp=sharing', label: 'CV', external: true },
  { href: '/fun/', label: 'Fun' },
];

/* Phone tab bar, after Instagram: a floating pill that slides away on scroll down and returns on scroll up */
const tabs: { href: string; label: string; external?: boolean; icon: ReactNode }[] = [
  { href: '/', label: 'Home', icon: <path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z" /> },
  { href: '/projects/', label: 'Projects', icon: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></> },
  { href: '/about/', label: 'About', icon: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></> },
  { href: '/resources/', label: 'Resources', icon: <><path d="M4 5.5c2.7-1 5.4-.8 8 1 2.6-1.8 5.3-2 8-1V19c-2.7-1-5.4-.8-8 1-2.6-1.8-5.3-2-8-1z" /><path d="M12 6.5V20" /></> },
  { href: links[3].href, label: 'CV', external: true, icon: <><path d="M6.5 3.5h7.5l4 4v13h-11.5z" /><path d="M13.5 3.5v4.5h4.5M9.5 12.5h5M9.5 16h5" /></> },
  { href: '/fun/', label: 'Fun', icon: <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9zM18.5 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" /> },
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
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const f = () => {
      const y = scrollY;
      setScrolled(y > 8);
      const atEnd = innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (y < 80 || atEnd) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      if (Math.abs(y - last) > 6) last = y;
    };
    addEventListener('scroll', f, { passive: true }); f();
    return () => removeEventListener('scroll', f);
  }, []);
  const here = home ? 'Home' : (current ?? 'About');
  return (
    <>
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
      <nav className={`tabbar${hidden ? ' is-hidden' : ''}`} aria-label="Primary, mobile">
        {tabs.map(l => {
          const inner = <><svg viewBox="0 0 24 24" aria-hidden="true">{l.icon}</svg><span>{l.label}</span></>;
          return l.external
            ? <a key={l.label} href={l.href} target="_blank" rel="noopener">{inner}</a>
            : <Link key={l.label} href={l.href} aria-current={l.label === here ? 'page' : undefined}>{inner}</Link>;
        })}
      </nav>
    </>
  );
}
