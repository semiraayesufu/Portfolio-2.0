'use client';
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import Logo from './Logo';
import { site } from '@/lib/content';

const links: { href: string; label: string; external?: boolean }[] = [
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/resources/', label: 'Resources' },
  { href: 'https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/edit?usp=sharing', label: 'CV', external: true },
  { href: '/fun/', label: 'Fun' },
];

/* Phone dock, after the floating dock on ajanwachuku.work: three pages, a More menu and a contact button.
   It slides away on scroll down and returns on scroll up. */
const I = {
  home: <path d="M4.5 10.2 12 4l7.5 6.2V19a1.5 1.5 0 0 1-1.5 1.5h-3.5v-5.5h-5v5.5H6A1.5 1.5 0 0 1 4.5 19z" />,
  work: <><rect x="3.5" y="7.5" width="17" height="12" rx="2.5" /><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17" /></>,
  about: <><circle cx="12" cy="8" r="3.5" /><ellipse cx="12" cy="17.5" rx="6" ry="3" /></>,
  more: <><circle cx="6" cy="12" r=".9" /><circle cx="12" cy="12" r=".9" /><circle cx="18" cy="12" r=".9" /></>,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="3" /><path d="m7 9.5 5 3.5 5-3.5" /></>,
  book: <><path d="M4 5.5c2.7-1 5.4-.8 8 1 2.6-1.8 5.3-2 8-1V19c-2.7-1-5.4-.8-8 1-2.6-1.8-5.3-2-8-1z" /><path d="M12 6.5V20" /></>,
  play: <><rect x="3" y="7.5" width="18" height="10" rx="5" /><path d="M7.5 11v3M6 12.5h3" /><circle cx="15.5" cy="11.5" r=".8" /><circle cx="17.5" cy="13.8" r=".8" /></>,
  doc: <><path d="M6.5 3.5h7.5l4 4v13h-11.5z" /><path d="M13.5 3.5v4.5h4.5M9.5 12.5h5M9.5 16h5" /></>,
  link: <><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2c0-1.4 1-2.3 2.2-2.3s2.1.9 2.1 2.3V16M11.5 10.5V16" /></>,
};
const dock = [
  { href: '/', label: 'Home', icon: I.home },
  { href: '/projects/', label: 'Projects', icon: I.work },
  { href: '/about/', label: 'About', icon: I.about },
];
const more: { href: string; label: string; sub: string; icon: ReactNode; external?: boolean }[] = [
  { href: '/resources/', label: 'Resources', sub: 'Communities, skills and notes', icon: I.book },
  { href: '/fun/', label: 'Fun', sub: 'Noughts and crosses, and riddles', icon: I.play },
  { href: links[3].href, label: 'CV', sub: 'My full experience', icon: I.doc, external: true },
  { href: site.linkedin, label: 'LinkedIn', sub: 'Say hello', icon: I.link, external: true },
];
const Svg = ({ d }: { d: ReactNode }) => <svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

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
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const f = () => {
      const y = scrollY;
      setScrolled(y > 8);
      const atEnd = innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (y < 80 || atEnd) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      if (Math.abs(y - last) > 6) { last = y; setMenu(false); }
    };
    addEventListener('scroll', f, { passive: true }); f();
    return () => removeEventListener('scroll', f);
  }, []);
  const here = home ? 'Home' : (current ?? 'About');
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    const out = (e: PointerEvent) => { if (!(e.target as Element).closest('.dock')) setMenu(false); };
    addEventListener('keydown', esc); addEventListener('pointerdown', out);
    return () => { removeEventListener('keydown', esc); removeEventListener('pointerdown', out); };
  }, [menu]);
  const inMore = more.some(m => m.label === here);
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
      <nav className={`dock${hidden && !menu ? ' is-hidden' : ''}${menu ? ' is-open' : ''}`} aria-label="Primary, mobile">
        <div className="dock-menu" id="dock-menu" hidden={!menu}>
          {more.map(m => {
            const inner = <><span className="dm-ico"><Svg d={m.icon} /></span><span className="dm-t"><b>{m.label}</b><small>{m.sub}</small></span>{m.external && <span className="dm-go" aria-hidden="true">↗</span>}</>;
            return m.external
              ? <a key={m.label} href={m.href} target="_blank" rel="noopener" onClick={() => setMenu(false)}>{inner}</a>
              : <Link key={m.label} href={m.href} onClick={() => setMenu(false)} aria-current={m.label === here ? 'page' : undefined}>{inner}</Link>;
          })}
        </div>
        <div className="dock-bar">
          {dock.map(l => (
            <Link key={l.label} className="dk" href={l.href} aria-current={l.label === here ? 'page' : undefined}><Svg d={l.icon} /><span className="dk-tip">{l.label}</span></Link>
          ))}
          <button type="button" className={`dk${inMore ? ' is-here' : ''}`} aria-expanded={menu} aria-controls="dock-menu" onClick={() => setMenu(v => !v)}><Svg d={I.more} /><span className="dk-tip">More</span></button>
          <span className="dk-rule" aria-hidden="true" />
          <a className="dk-cta" href="#contact" onClick={() => setMenu(false)}><Svg d={I.mail} />Let’s talk</a>
        </div>
      </nav>
    </>
  );
}
