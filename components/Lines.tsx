'use client';
/* Splits text into lines so each line rises out of its own mask. Re-splits when the width changes. */
import { createElement, useEffect, useRef } from 'react';

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));

function tokens(el: HTMLElement) {
  const out: string[] = [];
  el.childNodes.forEach(n => {
    if (n.nodeType === 3) (n.textContent || '').split(/\s+/).filter(Boolean).forEach(w => out.push(esc(w)));
    else if (n.nodeType === 1) {
      const e = n as HTMLElement, tag = e.tagName.toLowerCase(), cls = e.className ? ` class="${e.className}"` : '';
      (e.textContent || '').split(/\s+/).filter(Boolean).forEach(w => out.push(`<${tag}${cls}>${esc(w)}</${tag}>`));
    }
  });
  return out;
}

export default function Lines({ as = 'p', className, instant = false, children }: { as?: string; className?: string; instant?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const src = el.innerHTML; let width = -1;
    const split = () => {
      if (el.clientWidth === width) return;
      const probe = document.createElement('div'); probe.innerHTML = src;
      el.innerHTML = tokens(probe).map(t => `<span class="tok" style="display:inline-block">${t}</span>`).join(' ');
      const lines: string[][] = []; let top: number | null = null;
      el.querySelectorAll<HTMLElement>('.tok').forEach(s => {
        if (top === null || Math.abs(s.offsetTop - top) > 4) { lines.push([]); top = s.offsetTop; }
        lines[lines.length - 1].push(s.innerHTML);
      });
      el.innerHTML = lines.map((l, i) => `<span class="rv-mask"><span class="rv-line" style="--i:${i}">${l.join(' ')}</span></span>`).join('');
      width = el.clientWidth; el.dataset.split = '';
    };
    let alive = true;
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      if (!alive) return; split();
      if (instant) requestAnimationFrame(() => el.classList.add('in'));
    });
    let t: ReturnType<typeof setTimeout>;
    const rs = () => { clearTimeout(t); t = setTimeout(split, 150); };
    addEventListener('resize', rs);
    return () => { alive = false; removeEventListener('resize', rs); clearTimeout(t); };
  }, [instant]);
  return createElement(as, { ref, className, 'data-lines': '', 'data-instant': instant ? '' : undefined, suppressHydrationWarning: true }, children);
}
