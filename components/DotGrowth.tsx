'use client';
/* Blue Fintech's growth as a field of dots, after The Pudding's democracy story.
   Each dot is 50 users. Scrolling grows the field from 500 users to 50,000,
   while short cards explain what drove it. Reduced motion shows the finished field. */
import { useEffect, useRef, useState } from 'react';

const PER_DOT = 50;
const START = 500;
const END = 50000;
const MAX = END / PER_DOT; // 1,000 dots
const MIN = START / PER_DOT; // 10 dots

const cards = [
  { at: 0, text: <>Blue started with <b>500 users</b>. Each dot is 50 of them.</> },
  { at: 0.25, text: <>Paying by phone number meant anyone could receive money, even without Blue. That <b>broadened our reach</b>.</> },
  { at: 0.5, text: <>User testing put <b>Scan, Pay, Receive and Wallet</b> on the home screen, bringing our QR and barcode payments to the front.</> },
  { at: 0.75, text: <>The turning point was pitch decks that onboarded <b>retail businesses</b> onto BlueBusiness.</> },
];

/* the same scatter on every load: a small seeded random */
function seeded(n: number) {
  let s = 20240501;
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const pts: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < n; i++) {
    /* early dots gather near the middle, later ones spread out */
    const spread = 0.12 + 0.88 * Math.sqrt(i / n);
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * spread;
    pts.push({ x: 0.5 + Math.cos(a) * d * 0.5, y: 0.5 + Math.sin(a) * d * 0.46, r: 0.7 + r() * 0.9 });
  }
  return pts;
}

export default function DotGrowth() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pts = seeded(MAX);
    const born = new Float32Array(MAX).fill(-1);
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, prog = reduce ? 1 : 0, raf = 0, shown = 0, last = -1;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const read = () => {
      if (reduce) return 1;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      return Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
    };
    const draw = (now: number) => {
      prog = read();
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      const target = Math.round(MIN + (MAX - MIN) * Math.pow(prog, 1.6));
      for (let i = shown; i < target; i++) born[i] = reduce ? -1e9 : now;
      for (let i = target; i < shown; i++) born[i] = -1;
      shown = target;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < shown; i++) {
        const age = (now - born[i]) / 1400; // new dots glow pink, then settle to violet
        const x = w / 2 + (pts[i].x - 0.5) * w * 0.94, y = h / 2 + 20 + ((pts[i].y - 0.5) / 0.46) * h * 0.7;
        const rad = pts[i].r * (w < 600 ? 1.15 : 1.5);
        if (age < 1) {
          const k = 1 - age;
          ctx.fillStyle = `rgba(255,126,166,${0.25 * k})`;
          ctx.beginPath(); ctx.arc(x, y, rad * (2.4 + 2 * k), 0, 7); ctx.fill();
          ctx.fillStyle = `rgba(255,${126 + 40 * age | 0},${166 + 89 * age | 0},${0.95 - 0.4 * age})`;
        } else ctx.fillStyle = 'rgba(174,151,255,.55)';
        ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    size(); addEventListener('resize', size);
    /* only animate while the section is near the screen */
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  const users = Math.round((START + (END - START) * Math.pow(p, 1.6)) / 50) * 50;
  const active = cards.reduce((a, c, i) => (p + 0.12 >= c.at ? i : a), 0);

  return (
    <div className="dg" ref={wrap}>
      <p className="sr-only">Blue grew from 500 users to more than 50,000 within six months of launch. Paying by phone number broadened its reach, user testing brought QR and barcode payments to the home screen, and pitch decks onboarded retail businesses onto BlueBusiness.</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count">
          <b>{p >= 0.999 ? '50,000+' : users.toLocaleString('en-GB')}</b>
          <span>users</span>
        </div>
        <ul className="dg-key">
          <li><i className="k-old" />50 users</li>
          <li><i className="k-new" />Just joined</li>
        </ul>
        <div className="dg-axis">
          <span>Start</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>Six months</span>
        </div>
        <p className="dg-note">The start and end are real. The path between is illustrative.</p>
      </div>
      <div className="dg-steps" aria-hidden="true">
        {cards.map((c, i) => (
          <div key={i} className="dg-step">
            <p className={`dg-card${i === active ? ' on' : ''}`}>{c.text}</p>
          </div>
        ))}
        <div className="dg-step dg-end">
          <p className={`dg-card dg-final${p > 0.97 ? ' on' : ''}`}>Within six months, Blue reached <b>more than 50,000 users</b>. That’s 100 times where it started.</p>
        </div>
      </div>
    </div>
  );
}
