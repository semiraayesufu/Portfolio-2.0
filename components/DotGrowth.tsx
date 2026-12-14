'use client';
import { noMotion } from '@/lib/motion';
/* Growth as a crowd of small people, after The Pudding's democracy story.
   Scrolling grows the field from the real starting figure to the real end figure,
   while short cards explain what drove it. Colours come from the site's own palette,
   matched to each project's card. Reduced motion shows the finished field. */
import { useEffect, useRef, useState, type ReactNode } from 'react';

type Story = {
  hue: 'violet' | 'pink' | 'green' | 'blue';
  perDot: number;
  start: number;
  end: number;
  unit: string;
  endLabel: string;
  axis: [string, string];
  cards: ReactNode[];
  final: ReactNode;
  summary: string;
  note?: string;
};

const fmt = (n: number) => n.toLocaleString('en-GB');

export const stories: Record<string, Story> = {
  blue: {
    hue: 'violet', perDot: 50, start: 500, end: 50000, unit: 'active users', endLabel: '50,000+',
    axis: ['Beta launch', 'Six months later'],
    cards: [
      <>Nigeria’s P2P payments were <b>fragmented</b>, and small businesses had few easy ways to collect money digitally.</>,
      <>Blue bet on one idea. <b>QR and barcode payments</b> would let anyone pay, and any business collect, in seconds.</>,
      <>We launched the beta with <b>500 active users</b>. Each figure is 50 of them.</>,
      <>Early testing showed the home screen buried our core value. I reprioritised it around <b>Scan, Pay, Receive and Wallet</b>.</>,
      <>I identified the retail partners best placed to drive adoption. I built a business case that <b>benefited both sides</b> and pitched it to each one. That became our turning point.</>,
    ],
    final: <>Six months after launch, Blue had grown <b>100 times</b>, to more than 50,000 active users.</>,
    summary: 'Nigeria’s P2P payments were fragmented, and small businesses had few easy ways to collect money digitally. Blue bet on QR and barcode payments that let anyone pay and any business collect in seconds. The beta launched with 500 active users. Early testing led me to reprioritise the home screen around Scan, Pay, Receive and Wallet. I identified the retail partners best placed to drive adoption, built a business case that benefited both sides and pitched it to each one. That became the turning point. Six months after launch, Blue had grown 100 times, to more than 50,000 active users.',
  },
  selar: {
    hue: 'pink', perDot: 1000, start: 0, end: 1000000, unit: 'users', endLabel: '1 million',
    axis: ['Start', 'End of 2024'],
    note: 'The end figure is real. The path to it is illustrative.',
    cards: [
      <>Selar serves <b>three segments</b> with very different goals. Creators sell, affiliates promote and customers buy. Each dot is a new user arriving.</>,
      <>Yet onboarding was one-size-fits-all, and it was driving a <b>high drop-off rate</b> among new users.</>,
      <>The root cause was a segment mismatch. Customers were shown creator tasks like “add bank details” right after signing up.</>,
      <>I redesigned onboarding around <b>user intent</b>. New users state why they’re on Selar, and each segment gets its own path and dashboard.</>,
      <>Journey mapping showed the chat widget served the same self-service content to every segment. I tailored it to each journey, cutting <b>support costs by 50%</b> and the new user <b>drop-off rate by 20%</b>.</>,
    ],
    final: <>By the end of 2024, Selar had <b>1 million users</b> and processed <b>over $7 million</b> in sales.</>,
    summary: 'Selar serves three segments with very different goals. Creators sell, affiliates promote and customers buy. Yet onboarding was one-size-fits-all, and it drove a high drop-off rate among new users. The root cause was a segment mismatch, with customers shown creator tasks like adding bank details right after signing up. I redesigned onboarding around user intent, giving each segment its own path and dashboard, and tailored the chat widget’s self-service content to each journey. Support costs fell by 50% and the new user drop-off rate by 20%. Selar had 1 million users by the end of 2024 and processed over $7 million in sales.',
  },
};

const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function DotGrowth({ story = 'blue' }: { story?: string }) {
  const s = stories[story] ?? stories.blue;
  const MAX = Math.round(s.end / s.perDot), MIN = Math.round(s.start / s.perDot);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = noMotion();
    /* a grid of seats that fills from the middle outward, a little unevenly */
    let cells: { x: number; y: number }[] = [], order: number[] = [], cell = 10;
    const layout = () => {
      const top = w < 700 ? 150 : Math.max(260, h * 0.28), bottom = w < 700 ? 120 : 140;
      const aw = w * 0.92, ah = Math.max(120, h - top - bottom);
      const cols = Math.max(10, Math.round(Math.sqrt(MAX * aw / ah))), rows = Math.ceil(MAX / cols);
      cell = Math.min(aw / cols, ah / rows);
      const ox = (w - cols * cell) / 2 + cell / 2, oy = top + (ah - rows * cell) / 2 + cell / 2;
      cells = []; for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) cells.push({ x: ox + q * cell, y: oy + r * cell });
      let sd = 7; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
      const cx = w / 2, cy = oy + (rows * cell) / 2;
      order = cells.map((c, k) => [k, Math.hypot((c.x - cx) / aw, (c.y - cy) / ah) + rnd() * 0.18] as [number, number]).sort((a, b) => a[1] - b[1]).map(a => a[0]).slice(0, MAX);
    };
    /* a tiny person: a round head over rounded shoulders */
    const person = (x: number, y: number, s: number) => {
      ctx.beginPath(); ctx.arc(x, y - s * 0.2, s * 0.17, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x, y + s * 0.3, s * 0.29, s * 0.3, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    };
    const born = new Float32Array(MAX).fill(-1);
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, shown = 0, last = -1, col = [119, 129, 204], fresh = [46, 185, 172], seen = 0;

    /* the palette colour follows the light or dark theme */
    /* brand colours come from the section's own CSS: a main colour and a colour for new arrivals */
    const tone = () => { const cs = getComputedStyle(el); col = rgb(cs.getPropertyValue('--dot') || '#7781CC'); fresh = rgb(cs.getPropertyValue('--dot-new') || cs.getPropertyValue('--dot') || '#2EB9AC'); };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
    };
    const read = () => {
      if (reduce) return 1;
      const r = el.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    };
    const draw = (now: number) => {
      if (now - seen > 500) { tone(); seen = now; }
      const prog = read();
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      const target = Math.round(MIN + (MAX - MIN) * Math.pow(prog, 1.6));
      for (let i = shown; i < target; i++) born[i] = reduce ? -1e9 : now;
      for (let i = target; i < shown; i++) born[i] = -1;
      shown = target;
      ctx.clearRect(0, 0, w, h);
      const [cr, cg, cb] = col;
      for (let i = 0; i < shown; i++) {
        const age = (now - born[i]) / 1400; // new people glow and pop in, then settle
        const c = cells[order[i]]; if (!c) continue;
        const pop = age < 1 ? 0.7 + 0.3 * Math.min(1, age * 3) : 1;
        if (age < 1) {
          const k = 1 - age;
          const [nr, ng, nb] = fresh.map((v, j) => Math.round(v + (col[j] - v) * age));
          ctx.fillStyle = `rgba(${nr},${ng},${nb},${0.25 * k})`;
          ctx.beginPath(); ctx.arc(c.x, c.y, cell * 0.62, 0, 7); ctx.fill();
          ctx.fillStyle = `rgba(${nr},${ng},${nb},1)`;
        } else ctx.fillStyle = `rgba(${cr},${cg},${cb},.8)`;
        person(c.x, c.y, cell * 0.86 * pop);
      }
      raf = requestAnimationFrame(draw);
    };
    tone(); size(); addEventListener('resize', size);
    /* only animate while the section is near the screen */
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, [MAX, MIN, s.hue]);

  const step = s.perDot;
  const count = Math.round((s.start + (s.end - s.start) * Math.pow(p, 1.6)) / step) * step;
  const at = (i: number) => i / s.cards.length;
  const active = s.cards.reduce<number>((a, _c, i) => (p + 0.12 >= at(i) ? i : a), 0);

  return (
    <div className={`dg dg-${s.hue} dg-brand-${story}`} ref={wrap}>
      <p className="sr-only">{s.summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count">
          <b>{p >= 0.999 ? s.endLabel : fmt(count)}</b>
          <span>{s.unit}</span>
        </div>
        <ul className="dg-key">
          <li><svg viewBox="0 0 10 10" className="k-old k-person"><circle cx="5" cy="3" r="1.8" /><path d="M1.9 10a3.1 3.1 0 0 1 6.2 0z" /></svg>{fmt(s.perDot)} {s.unit}</li>
          <li><svg viewBox="0 0 10 10" className="k-new k-person"><circle cx="5" cy="3" r="1.8" /><path d="M1.9 10a3.1 3.1 0 0 1 6.2 0z" /></svg>Just joined</li>
        </ul>
        <div className="dg-axis">
          <span>{s.axis[0]}</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>{s.axis[1]}</span>
        </div>
        <p className="dg-note">{s.note ?? 'The start and end are real. The path between is illustrative.'}</p>
      </div>
      <div className="dg-steps" aria-hidden="true">
        {s.cards.map((c, i) => (
          <div key={i} className="dg-step">
            <p className={`dg-card${i === active ? ' on' : ''}`}>{c}</p>
          </div>
        ))}
        <div className="dg-step dg-end">
          <p className={`dg-card dg-final${p > 0.97 ? ' on' : ''}`}>{s.final}</p>
        </div>
      </div>
    </div>
  );
}
