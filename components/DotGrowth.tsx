'use client';
/* Growth as a field of dots, after The Pudding's democracy story.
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
};

const fmt = (n: number) => n.toLocaleString('en-GB');

export const stories: Record<string, Story> = {
  blue: {
    hue: 'violet', perDot: 50, start: 500, end: 50000, unit: 'users', endLabel: '50,000+',
    axis: ['Start', 'Six months'],
    cards: [
      <>Blue started with <b>500 users</b>. Each dot is 50 of them.</>,
      <>Paying by phone number meant anyone could receive money, even without Blue. That <b>broadened our reach</b>.</>,
      <>User testing put <b>Scan, Pay, Receive and Wallet</b> on the home screen, bringing our QR and barcode payments to the front.</>,
      <>The turning point was pitch decks that onboarded <b>retail businesses</b> onto BlueBusiness.</>,
    ],
    final: <>Within six months, Blue reached <b>more than 50,000 users</b>. That’s 100 times where it started.</>,
    summary: 'Blue grew from 500 users to more than 50,000 within six months of launch. Paying by phone number broadened its reach, user testing brought QR and barcode payments to the home screen, and pitch decks onboarded retail businesses onto BlueBusiness.',
  },
  selar: {
    hue: 'pink', perDot: 1500, start: 800000, end: 1500000, unit: 'users', endLabel: '1.5 million',
    axis: ['Before', 'End of 2024'],
    cards: [
      <>Before the redesign, Selar had <b>800,000 users</b>. Each dot is 1,500 of them.</>,
      <>New users were shown features that had nothing to do with them, and many <b>dropped off</b>.</>,
      <>I personalised onboarding. Creators, affiliates and customers each got <b>their own path and dashboard</b>.</>,
      <>A chat widget tailored to each journey cut <b>support costs by 50%</b> and new user drop-off by <b>20%</b>.</>,
    ],
    final: <>By the end of 2024, Selar reached <b>1.5 million users</b> and processed <b>over $7 million</b> in sales.</>,
    summary: 'Selar grew from 800,000 users to 1.5 million by the end of 2024. Personalised onboarding gave creators, affiliates and customers their own path and dashboard, and a tailored chat widget cut support costs by 50% and new user drop-off by 20%. The platform processed over $7 million in sales.',
  },
};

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
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pts = seeded(MAX);
    const born = new Float32Array(MAX).fill(-1);
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, shown = 0, last = -1, col = [174, 151, 255], seen = 0;

    /* the palette colour follows the light or dark theme */
    const tone = () => { col = rgb(getComputedStyle(el).getPropertyValue(`--c-${s.hue}`) || '#AE97FF'); };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
        const age = (now - born[i]) / 1400; // new dots glow, then settle
        const x = w / 2 + (pts[i].x - 0.5) * w * 0.94, y = h / 2 + 20 + ((pts[i].y - 0.5) / 0.46) * h * 0.7;
        const rad = pts[i].r * (w < 600 ? 1.15 : 1.5);
        if (age < 1) {
          const k = 1 - age;
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.22 * k})`;
          ctx.beginPath(); ctx.arc(x, y, rad * (2.4 + 2 * k), 0, 7); ctx.fill();
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${1 - 0.45 * age})`;
        } else ctx.fillStyle = `rgba(${cr},${cg},${cb},.55)`;
        ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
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
    <div className={`dg dg-${s.hue}`} ref={wrap}>
      <p className="sr-only">{s.summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count">
          <b>{p >= 0.999 ? s.endLabel : fmt(count)}</b>
          <span>{s.unit}</span>
        </div>
        <ul className="dg-key">
          <li><i className="k-old" />{fmt(s.perDot)} {s.unit}</li>
          <li><i className="k-new" />Just joined</li>
        </ul>
        <div className="dg-axis">
          <span>{s.axis[0]}</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>{s.axis[1]}</span>
        </div>
        <p className="dg-note">The start and end are real. The path between is illustrative.</p>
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
