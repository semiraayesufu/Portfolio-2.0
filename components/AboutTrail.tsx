'use client';
/* About: a dotted pen line draws down the left edge as you scroll and lights each chapter dot */
import { useEffect } from 'react';

export default function AboutTrail() {
  useEffect(() => {
    const inner = document.querySelector<HTMLElement>('.about .in');
    const chaps = [...document.querySelectorAll<HTMLElement>('.chap')];
    if (!inner || chaps.length < 2) return;
    const trail = document.createElement('div'); trail.className = 'ab-trail'; trail.setAttribute('aria-hidden', 'true');
    trail.innerHTML = '<div class="mask"><svg><path/></svg></div><svg class="tip" viewBox="0 0 16 12"><path d="M3 2 L8 9 L13 2"/></svg>';
    inner.appendChild(trail);
    const mask = trail.querySelector<HTMLElement>('.mask')!, tsvg = trail.querySelector<SVGSVGElement>('.mask svg')!, tpath = tsvg.querySelector('path')!, tip = trail.querySelector<SVGSVGElement>('.tip')!;
    const dotY = (c: HTMLElement) => c.offsetTop + parseFloat(getComputedStyle(c, '::before').top) + 6;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let H = 0;
    const layout = () => {
      const y0 = dotY(chaps[0]), y1 = dotY(chaps[chaps.length - 1]); H = y1 - y0;
      trail.style.top = y0 + 'px'; trail.style.height = H + 'px';
      tsvg.setAttribute('height', String(H)); tsvg.setAttribute('viewBox', `0 0 16 ${H}`);
      let d = 'M8 0'; for (let y = 0; y < H; y += 70) d += ` Q ${(y / 70) % 2 ? 2 : 14} ${Math.min(y + 35, H)} 8 ${Math.min(y + 70, H)}`;
      tpath.setAttribute('d', d);
    };
    const onScroll = () => {
      if (!H) layout();
      const rect = inner.getBoundingClientRect(), y0 = parseFloat(trail.style.top);
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const p = reduce || atEnd ? H : Math.max(0, Math.min(H, innerHeight * 0.62 - (rect.top + y0)));
      mask.style.height = p + 'px'; tip.style.top = p + 'px'; tip.style.opacity = p > 4 && p < H - 4 ? '1' : '0';
      chaps.forEach(c => c.classList.toggle('lit', dotY(c) - y0 <= p + 2));
    };
    const onResize = () => { layout(); onScroll(); };
    layout(); onScroll();
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(onResize);
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onResize);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); trail.remove(); };
  }, []);
  return null;
}
