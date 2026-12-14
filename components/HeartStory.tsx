'use client';
import { noMotion } from '@/lib/motion';
/* Show Love's first year: creators join as small hearts inside one big heart,
   and tips float up from fans to fill them in.
   A companion to the Blue crowd and the Selar flow, in the green of the Show Love card.
   Each heart is 100 creators. Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';

const PER = 100, END = 23000, MAX = END / PER; // 230 creators
const TIPS = 30000;
/* example tip amounts across currencies; illustrative, as the note on screen says */
const TIP_AMOUNTS = [
  '₦500', '₦1,000', '₦2,000', '₦5,000', '$2', '$5', '$10', '$20', '₵10', '₵20', '₵50',
  'R20', 'R50', 'R100', 'KSh 100', 'KSh 200', 'KSh 500', '£2', '£5', '£10', 'CFA 1,000', 'CFA 2,000', 'CFA 5,000',
];

const cards = [
  <>African creators earned only through sales. Fans had <b>no simple way to show appreciation</b> beyond buying a product.</>,
  <>We saw an opportunity. Tipping could deepen the bond between creators and fans and give Selar <b>a new revenue stream</b>.</>,
  <>To stand out, we bet on <b>more than ten African currencies</b>, where competitors offered one.</>,
  <>Research surfaced a barrier. Creators feared tipping would <b>look like begging</b>. I reframed it as appreciation, with prompts and thank-you messages in each creator’s own voice.</>,
  <>Every page also links to the creator’s Selar storefront, turning a tip into <b>a path to a sale</b>.</>,
];
const final = <>Within 12 months, <b>23,000 creators</b> had signed up for Show Love and received <b>$30,000</b> in tips.</>;
const summary = 'African creators earned only through sales, and fans had no simple way to show appreciation. Tipping could deepen creator and fan relationships and give Selar a new revenue stream. Show Love supports more than ten African currencies, where competitors offered one. Research showed creators feared tipping would look like begging. I reframed it as appreciation, with prompts and thank-you messages in each creator’s own voice. Every page links to the creator’s Selar storefront. Within 12 months of launch, 23,000 creators had signed up and received $30,000 in tips.';

const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
type Heart = { sx: number; tx: number; ty: number; t: number; dur: number; sway: number; cur: string | null; to: number };

export default function HeartStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = noMotion();
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, last = -1, seen = 0, prev = 0, carry = 0, col = [79, 211, 160], ink = [237, 237, 236];
    let cells: { x: number; y: number }[] = [], order: number[] = [], cell = 20;
    const glow = new Float32Array(MAX);
    const loved = new Uint8Array(MAX);
    const hearts: Heart[] = [];
    let sd = 5; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);

    const tone = () => { const cs = getComputedStyle(el); col = rgb(cs.getPropertyValue('--dot') || '#FD9B98'); ink = rgb(cs.getPropertyValue('--line') || '#B04A74'); };
    /* seats inside one big heart, so the crowd of creators reads as love */
    const inHeart = (x: number, y: number) => { const q = x * x + y * y - 1; return q * q * q - x * x * y * y * y <= 0; };
    const layout = () => {
      const mobile = w < 700;
      const top = mobile ? h * 0.33 : h * 0.24, bottom = mobile ? 130 : 120;
      const ah = Math.max(140, h - top - bottom), aw = Math.min(w * 0.9, ah * 1.15);
      const cx = w / 2, cy = top + ah * 0.46;
      const seats = (gap: number) => {
        const out: { x: number; y: number }[] = [];
        for (let y = top; y <= top + ah; y += gap * 0.9) for (let x = cx - aw / 2; x <= cx + aw / 2; x += gap) {
          const ux = (x - cx) / (aw / 2.3), uy = -(y - cy) / (ah / 2.4);
          if (inHeart(ux, uy)) out.push({ x, y });
        }
        return out;
      };
      let gap = Math.sqrt(aw * ah / MAX), pts = seats(gap);
      for (let k = 0; k < 30 && pts.length < MAX; k++) { gap *= 0.97; pts = seats(gap); }
      cell = gap;
      cells = pts;
      let s2 = 3; const r2 = () => ((s2 = (s2 * 1664525 + 1013904223) >>> 0) / 4294967296);
      order = cells.map((c, k) => [k, Math.hypot((c.x - cx) / aw, (c.y - cy) / ah) + r2() * 0.22] as [number, number]).sort((a, b) => a[1] - b[1]).map(a => a[0]).slice(0, MAX);
    };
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
    const heartPath = (x: number, y: number, s: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.35);
      ctx.bezierCurveTo(x - s * 0.9, y - s * 0.2, x - s * 0.45, y - s * 0.85, x, y - s * 0.35);
      ctx.bezierCurveTo(x + s * 0.45, y - s * 0.85, x + s * 0.9, y - s * 0.2, x, y + s * 0.35);
    };
    const heart = (x: number, y: number, s: number) => { heartPath(x, y, s); ctx.fill(); };
    const shownAt = (prog: number) => Math.max(1, Math.round(MAX * Math.pow(prog, 1.4)));

    const step = (dt: number, prog: number) => {
      const shown = shownAt(prog);
      /* tips only start once Show Love exists, after the first card */
      const rate = prog < 0.2 ? 0 : (w < 700 ? 7 : 12) * (0.6 + prog);
      carry += rate * dt;
      while (carry >= 1 && cells.length) {
        carry -= 1;
        let to = Math.floor(rnd() * shown);
        /* favour creators who haven't been loved yet */
        for (let k = 0; k < 3 && loved[to]; k++) to = Math.floor(rnd() * shown);
        const c = cells[order[to]];
        const cur = prog > 0.22 && rnd() < 0.6 ? TIP_AMOUNTS[Math.floor(rnd() * TIP_AMOUNTS.length)] : null;
        hearts.push({ sx: c.x + (rnd() - 0.5) * w * 0.3, tx: c.x, ty: c.y - cell * 0.5, t: 0, dur: 1.6 + rnd() * 0.9, sway: (rnd() - 0.5) * 60, cur, to });
      }
      for (const hh of hearts) {
        hh.t += dt / hh.dur;
        if (hh.t >= 1 && hh.t - dt / hh.dur < 1) { glow[hh.to] = 1; loved[hh.to] = 1; }
      }
      for (let i = hearts.length - 1; i >= 0; i--) if (hearts[i].t >= 1) hearts.splice(i, 1);
      for (let i = 0; i < MAX; i++) glow[i] = Math.max(0, glow[i] - dt * 1.2);
    };
    const paint = (prog: number) => {
      ctx.clearRect(0, 0, w, h);
      const [cr, cg, cb] = col, [ir, ig, ib] = ink;
      const shown = shownAt(prog);
      const cs = cell * 0.5;
      for (let i = 0; i < shown; i++) {
        const c = cells[order[i]]; if (!c) continue;
        const g = glow[i];
        if (g > 0) { ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.22 * g})`; ctx.beginPath(); ctx.arc(c.x, c.y, cell * 0.75, 0, 7); ctx.fill(); }
        if (loved[i]) {
          /* loved: a filled heart that pulses when a tip lands */
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.75 + 0.25 * g})`;
          heart(c.x, c.y, cs * (1 + 0.45 * g));
        } else {
          ctx.strokeStyle = `rgba(${ir},${ig},${ib},.55)`; ctx.lineWidth = 1.2;
          heartPath(c.x, c.y, cs); ctx.stroke();
        }
      }
      const hs = w < 700 ? 9 : 12;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const hh of hearts) {
        const t = hh.t, e = 1 - Math.pow(1 - t, 2);
        const sy = h + 20;
        const x = hh.sx + (hh.tx - hh.sx) * e + Math.sin(t * Math.PI) * hh.sway;
        const y = sy + (hh.ty - sy) * e;
        const a = t > 0.85 ? (1 - t) / 0.15 : 1;
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.9 * a})`;
        heart(x, y, hs * (0.8 + 0.2 * Math.sin(t * 9)));
        if (hh.cur) { ctx.fillStyle = `rgba(${ir},${ig},${ib},${0.95 * a})`; ctx.font = `500 ${w < 700 ? 11 : 13}px ui-sans-serif, system-ui, sans-serif`; ctx.textAlign = 'left'; ctx.fillText(hh.cur, x + hs * 1.1, y - hs * 0.1); ctx.textAlign = 'center'; }
      }
    };
    const frame = (now: number) => {
      if (now - seen > 500) { tone(); seen = now; }
      const dt = Math.min(0.05, prev ? (now - prev) / 1000 : 0.016); prev = now;
      const prog = read();
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      step(dt, prog); paint(prog);
      raf = requestAnimationFrame(frame);
    };

    tone(); size(); addEventListener('resize', size);
    if (reduce) {
      for (let i = 0; i < 90; i++) step(0.016, 1);
      for (let i = 0; i < MAX; i++) if (rnd() < 0.85) loved[i] = 1;
      paint(1); setP(1);
      return () => removeEventListener('resize', size);
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf); prev = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  const creators = Math.round(END * Math.pow(p, 1.4) / 100) * 100;
  const tips = Math.round(TIPS * Math.pow(Math.max(0, (p - 0.2) / 0.8), 1.4) / 50) * 50;
  const active = cards.reduce<number>((a, _c, i) => (p + 0.12 >= i / cards.length ? i : a), 0);

  return (
    <div className="dg dg-hearts dg-brand-showlove" ref={wrap}>
      <p className="sr-only">{summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count">
          <b>{p >= 0.999 ? '23,000' : creators.toLocaleString('en-GB')}</b>
          <span>creators</span>
        </div>
        <div className="dg-count dg-count2">
          <b>${(p >= 0.999 ? TIPS : tips).toLocaleString('en-GB')}</b>
          <span>in tips</span>
        </div>
        <div className="dg-axis">
          <span>Launch</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>12 months</span>
        </div>
        <p className="dg-note">Each heart is 100 creators. The start and end are real. Tip amounts and the path between are illustrative.</p>
      </div>
      <div className="dg-steps" aria-hidden="true">
        {cards.map((c, i) => (
          <div key={i} className="dg-step"><p className={`dg-card${i === active ? ' on' : ''}`}>{c}</p></div>
        ))}
        <div className="dg-step dg-end"><p className={`dg-card dg-final${p > 0.97 ? ' on' : ''}`}>{final}</p></div>
      </div>
    </div>
  );
}
