'use client';
import { noMotion } from '@/lib/motion';
/* Selar's onboarding as a stream of new users, a companion to the Blue crowd.
   Users flow in from the left and pass through onboarding. Before the redesign,
   many fall away. The path then splits into tailored lanes for creators, affiliates
   and customers, and the chat widget catches some who would have dropped off.
   Colours come from the site palette. Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';
import { stories } from '@/components/DotGrowth';

const fmt = (n: number) => n.toLocaleString('en-GB');
const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

type Dot = { x: number; lane: number; jit: number; speed: number; drop: boolean; rescue: boolean; fall: number; vy: number; flash: number };
const LANES = ['Creators', 'Affiliates', 'Customers'];
const HUES = ['--lane0', '--lane1', '--lane2'];

export default function FlowStory() {
  const s = stories.selar;
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = noMotion();
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, last = -1, seen = 0, prev = 0, carry = 0;
    let cols: number[][] = [[240, 196, 228], [199, 125, 219], [255, 255, 255]], pre = [240, 196, 228];
    let sd = 11; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
    const dots: Dot[] = [];

    const tone = () => { const cs = getComputedStyle(el); cols = HUES.map(v => rgb(cs.getPropertyValue(v) || '#F0C4E4')); pre = rgb(cs.getPropertyValue('--dot') || '#F0C4E4'); };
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
    /* where the path sits: one stream, then three lanes after onboarding */
    const geo = () => {
      const mobile = w < 700;
      const x0 = w * 0.04, gate = w * (mobile ? 0.3 : 0.34), x1 = w * (mobile ? 0.96 : 0.82);
      const cy = h * (mobile ? 0.6 : 0.56), spread = h * (mobile ? 0.13 : 0.17);
      return { x0, gate, x1, cy, spread, mobile };
    };

    const step = (dt: number, prog: number) => {
      const g = geo();
      const split = ease(0.32, 0.5, prog), help = ease(0.6, 0.74, prog);
      const dropP = 0.42 - 0.12 * split - 0.06 * help; // illustrative, falls as the redesign lands
      const rate = (g.mobile ? 16 : 30) * (0.8 + 0.6 * prog);
      carry += rate * dt;
      while (carry >= 1) {
        carry -= 1;
        const drop = rnd() < dropP;
        dots.push({ x: g.x0, lane: Math.floor(rnd() * 3), jit: (rnd() - 0.5) * 2, speed: 0.11 + rnd() * 0.05, drop, rescue: drop && rnd() < 0.55 * help, fall: 0, vy: 0, flash: 0 });
      }
      for (const d of dots) {
        d.x += d.speed * w * dt;
        const pastGate = d.x > g.gate + w * 0.02;
        if (d.drop && pastGate && !d.rescue) { d.vy += 340 * dt; d.fall += d.vy * dt; }
        if (d.drop && pastGate && d.rescue) {
          /* dips, gets help, then rejoins its lane */
          if (d.fall < 34 && d.vy >= 0) { d.vy += 260 * dt; d.fall += d.vy * dt; if (d.fall >= 34) { d.vy = -1; d.flash = 1; } }
          else { d.fall = Math.max(0, d.fall - 70 * dt); }
          d.flash = Math.max(0, d.flash - dt * 1.6);
        }
      }
      for (let i = dots.length - 1; i >= 0; i--) if (dots[i].x > w + 10 || dots[i].fall > h) dots.splice(i, 1);
    };

    const paint = (prog: number) => {
      const g = geo();
      const split = ease(0.32, 0.5, prog);
      ctx.clearRect(0, 0, w, h);
      const muted = getComputedStyle(el).getPropertyValue('--ink') || '#EDEDEC';
      const [ir, ig, ib] = rgb(muted);
      /* the onboarding gate */
      ctx.strokeStyle = `rgba(${ir},${ig},${ib},.22)`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(g.gate, g.cy - g.spread * 1.7); ctx.lineTo(g.gate, g.cy + g.spread * 1.7); ctx.stroke();
      /* faint lane guides */
      for (let l = 0; l < 3; l++) {
        ctx.strokeStyle = `rgba(${ir},${ig},${ib},${0.07 + 0.05 * split})`;
        ctx.beginPath();
        for (let x = g.x0; x <= w; x += 12) {
          const y = laneY(g, l, x, split, 0);
          x === g.x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      const r = g.mobile ? 1.9 : 2.4;
      for (const d of dots) {
        const y = laneY(g, d.lane, d.x, split, d.jit) + d.fall;
        const base = d.x < g.gate || split < 0.05 ? pre : mix(pre, cols[d.lane], split);
        const fading = d.drop && !d.rescue && d.fall > 0 ? Math.max(0, 1 - d.fall / 160) : 1;
        ctx.fillStyle = `rgba(${base[0]},${base[1]},${base[2]},${0.85 * fading})`;
        ctx.beginPath(); ctx.arc(d.x, y, r, 0, 7); ctx.fill();
        if (d.flash > 0) {
          ctx.strokeStyle = `rgba(${base[0]},${base[1]},${base[2]},${d.flash})`;
          ctx.beginPath(); ctx.arc(d.x, y, r + 7 * (1 - d.flash) + 3, 0, 7); ctx.stroke();
        }
      }
    };
    const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    function laneY(g: ReturnType<typeof geo>, lane: number, x: number, split: number, jit: number) {
      const after = Math.min(1, Math.max(0, (x - g.gate) / (w * 0.22)));
      const k = after * after * (3 - 2 * after);
      return g.cy + (lane - 1) * g.spread * split * k + jit * (g.mobile ? 6 : 9);
    }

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
      /* run the stream for a while off screen, then show one still picture */
      for (let i = 0; i < 600; i++) step(0.016, 1);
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

  const count = Math.round((s.start + (s.end - s.start) * Math.pow(p, 1.6)) / 1000) * 1000;
  const at = (i: number) => i / s.cards.length;
  const active = s.cards.reduce<number>((a, _c, i) => (p + 0.12 >= at(i) ? i : a), 0);
  const split = Math.min(1, Math.max(0, (p - 0.32) / 0.18));

  return (
    <div className="dg dg-flow dg-brand-selar" ref={wrap}>
      <p className="sr-only">{s.summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count">
          <b>{p >= 0.999 ? s.endLabel : fmt(count)}</b>
          <span>{s.unit}</span>
        </div>
        <ul className="dg-key">
          <li><i className="k-new" />New user</li>
          <li><i className="k-ring" />Caught by the chat widget</li>
        </ul>
        <div className="dg-lanes">
          <span className="dg-gate" style={{ left: 'var(--gate)', top: 'var(--gate-top)' }}>Onboarding</span>
          {LANES.map((l, i) => (
            <span key={l} className={`dg-lane lane-${i}`} style={{ opacity: split, top: `calc(var(--cy) + ${(i - 1)} * var(--spread))` }}>{l}</span>
          ))}
        </div>
        <div className="dg-axis">
          <span>{s.axis[0]}</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>{s.axis[1]}</span>
        </div>
        <p className="dg-note">{s.note ?? 'The start and end are real. The flow between is illustrative.'}</p>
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
