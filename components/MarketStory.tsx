'use client';
/* Market sizing as nested squares drawn to scale, revealed as you scroll.
   All figures and words come in through props from the case content, so a locked
   case keeps them inside its encrypted payload. Text marked **like this** is highlighted.
   Reduced motion shows the finished picture. */
import { useEffect, useRef, useState, type ReactNode } from 'react';

export type MarketData = {
  brand: string;
  tiers: { value: string; label: string; share: number }[]; // share of the largest tier, 0 to 1
  cards: string[];
  final: string;
  summary: string;
  note: string;
};

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const rich = (s: string): ReactNode => s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
  part.startsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : part);

export default function MarketStory({ data }: { data: MarketData }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return; }
    let raf = 0, last = -1;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const prog = clamp(-r.top / Math.max(1, r.height - innerHeight));
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const n = data.cards.length;
  const active = data.cards.reduce<number>((a, _c, i) => (p + 0.12 >= i / n ? i : a), 0);
  /* each tier appears with its card; the last one stays lit to the end */
  const shown = (i: number) => clamp((p - i / n + 0.08) / 0.1);
  const current = Math.min(data.tiers.length - 1, active);

  return (
    <div className={`dg dg-market dg-brand-${data.brand}`} ref={wrap}>
      <p className="sr-only">{data.summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <div className="dg-count">
          <b>{data.tiers[current].value}</b>
          <span>{data.tiers[current].label}</span>
        </div>
        <div className="mk-board">
          {data.tiers.map((t, i) => {
            const side = Math.sqrt(t.share) * 100;
            const on = shown(i);
            return (
              <div key={t.value} className={`mk-sq mk-${i}${i === current ? ' cur' : ''}`}
                style={{ width: `${side}%`, height: `${side}%`, opacity: on, transform: `scale(${0.92 + 0.08 * on})` }}>
                <span className={`mk-tag${side < 18 ? ' out' : ''}`}><b>{t.value}</b>{t.label}</span>
              </div>
            );
          })}
        </div>
        <p className="dg-note">{data.note}</p>
      </div>
      <div className="dg-steps" aria-hidden="true">
        {data.cards.map((c, i) => (
          <div key={i} className="dg-step"><p className={`dg-card${i === active ? ' on' : ''}`}>{rich(c)}</p></div>
        ))}
        <div className="dg-step dg-end"><p className={`dg-card dg-final${p > 0.97 ? ' on' : ''}`}>{rich(data.final)}</p></div>
      </div>
    </div>
  );
}
