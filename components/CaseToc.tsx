'use client';
/* Section list beside a case study. The section you're reading lights up as you scroll. */
import { useEffect, useState } from 'react';

export default function CaseToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const els = items.map(i => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      /* at the very bottom, the last section wins even if it is short */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = els[els.length - 1].id;
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [items]);

  return (
    <aside className="cs-toc" aria-label="Sections">
      <ol>
        {items.map(i => (
          <li key={i.id}>
            <a href={`#${i.id}`} className={active === i.id ? 'on' : undefined} aria-current={active === i.id ? 'true' : undefined}>{i.label}</a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
