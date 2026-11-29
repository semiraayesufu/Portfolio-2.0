'use client';
/* DigiLink: new ways of delivering public services.
   A tangled, top-down route between residents and government untangles into a clear journey
   as civil servants learn to design with residents, and champions reach in to reshape it.
   Violet palette, matching the case's stats. Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';

const STAFF = 100, CHAMPS = 20, PTS = 26;

const cards = [
  <>Public services in Edo State were designed from the top down. Residents met a <b>tangled, fragmented journey</b>, and many digital initiatives failed to resonate.</>,
  <>Civil servants were sceptical. Most had never joined a design sprint, and some saw design thinking as <b>“too techie”</b>.</>,
  <>Our first sprint changed that. Team bonding, co-creation and a playful naming game made the method <b>feel approachable</b>.</>,
  <>We trained <b>100+ civil servants</b> in design thinking. By Day 2, they had moved from passive participants to active problem solvers.</>,
  <>Of those, <b>20+ Digital Champions</b> now lead sprints themselves, bringing residents into how services are designed.</>,
];
const final = <>Services are now <b>citizen-centred</b>, shaped with the people who use them. A lasting shift in how government delivers for residents.</>;
const summary = 'Public services in Edo State were designed from the top down, leaving residents with a fragmented journey. Civil servants were sceptical of design thinking, and some saw it as too techie. Our first sprint made the method feel approachable. DigiLink trained over 100 civil servants in design thinking, and over 20 Digital Champions now lead sprints themselves, bringing residents into how services are designed. Services are now citizen-centred, shaped with the people who use them.';

const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function ServiceStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, last = -1, seen = 0, t0 = 0;
    let clay = [174, 151, 255], cream = [226, 217, 255], ink = [241, 236, 255];
    let sd = 41; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
    /* the tangled route: swings and back-tracks that ease out to a straight line */
    const wob = Array.from({ length: PTS }, (_, i) => ({ dx: i === 0 || i === PTS - 1 ? 0 : (rnd() - 0.5) * 0.9, dy: i === 0 || i === PTS - 1 ? 0 : (rnd() - 0.5) * 1.6 }));
    const staff = Array.from({ length: STAFF }, (_, i) => ({ u: (i % 50) / 49, side: i < 50 ? -1 : 1, row: rnd(), lit: rnd() }));
    const champs = new Set<number>(); while (champs.size < CHAMPS) champs.add(Math.floor(rnd() * STAFF));

    const tone = () => { const cs = getComputedStyle(el); clay = rgb(cs.getPropertyValue('--dot') || '#AE97FF'); cream = rgb(cs.getPropertyValue('--dot-new') || '#E2D9FF'); ink = rgb(cs.getPropertyValue('--ink') || '#F1ECFF'); };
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
    const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    const mixc = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const person = (x: number, y: number, s: number) => {
      ctx.beginPath(); ctx.arc(x, y - s * 0.2, s * 0.17, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x, y + s * 0.3, s * 0.29, s * 0.3, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    };
    /* a simple civic building: pediment, columns, base */
    const building = (x: number, y: number, s: number, c: number[]) => {
      ctx.fillStyle = rgba(c, 1);
      ctx.beginPath(); ctx.moveTo(x - s * 0.62, y - s * 0.38); ctx.lineTo(x, y - s * 0.72); ctx.lineTo(x + s * 0.62, y - s * 0.38); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 4; i++) ctx.fillRect(x - s * 0.48 + i * s * 0.3, y - s * 0.32, s * 0.12, s * 0.58);
      ctx.fillRect(x - s * 0.66, y + s * 0.3, s * 1.32, s * 0.12);
    };

    const paint = (prog: number, time: number) => {
      ctx.clearRect(0, 0, w, h);
      const mobile = w < 700;
      const train = ease(0.22, 0.5, prog), champ = ease(0.5, 0.68, prog), clear = ease(0.6, 0.94, prog);
      const big = mobile ? 30 : 44;
      const x0 = w * (mobile ? 0.05 : 0.14) + big * 1.8, x1 = w * (mobile ? 0.95 : 0.86) - big * 2.1;
      const cy = h * (mobile ? 0.68 : 0.6), amp = h * (mobile ? 0.055 : 0.12);
      const route = (u: number) => {
        const f = u * (PTS - 1), i = Math.min(PTS - 2, Math.floor(f)), t = f - i;
        const a = wob[i], b = wob[i + 1], k = 1 - clear;
        const dx = (a.dx + (b.dx - a.dx) * t) * k, dy = (a.dy + (b.dy - a.dy) * t) * k;
        return [x0 + (x1 - x0) * (u + dx * 0.12), cy + dy * amp];
      };
      /* the route */
      const lineC = mixc(mixc(ink, [120, 110, 100], 0.5), clay, clear);
      ctx.strokeStyle = rgba(lineC, 0.4 + 0.5 * clear); ctx.lineWidth = 2 + clear; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.setLineDash(clear < 0.99 ? [6, 6] : []);
      ctx.beginPath();
      for (let s = 0; s <= 160; s++) { const [x, y] = route(s / 160); s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.setLineDash([]);
      /* a resident travelling the route, quicker once it is clear */
      const speed = 0.11 + 0.2 * clear;
      const u = reduce ? 0.98 : ((time / 1000) * speed) % 1;
      const [rx, ry] = route(u);
      ctx.fillStyle = rgba(cream, 0.95); ctx.beginPath(); ctx.arc(rx, ry, mobile ? 4 : 5, 0, 7); ctx.fill();
      /* the civil servants lining the route */
      const fig = mobile ? 11 : 14;
      for (let i = 0; i < STAFF; i++) {
        const s = staff[i];
        /* on phones, four tidy rows of 25; on wider screens, a loose crowd along the route */
        const mu = (i % 25) / 24, mr = Math.floor(i / 25), mside = mr < 2 ? -1 : 1, mring = mr % 2;
        const su = mobile ? mu : s.u, side = mobile ? mside : s.side;
        const bx = x0 + (x1 - x0) * su;
        const y = mobile ? cy + side * (amp * 1.5 + 22 + mring * 24) : cy + side * (amp * 1.6 + 20 + s.row * 34);
        const lit = Math.min(1, Math.max(0, (train - s.lit * 0.7) / 0.3));
        const isChamp = champs.has(i);
        ctx.fillStyle = rgba(mixc(mixc(ink, [90, 85, 80], 0.55), isChamp && champ > 0 ? clay : cream, lit), 0.35 + 0.6 * lit);
        person(bx, y, fig);
        if (isChamp && champ > 0) {
          ctx.strokeStyle = rgba(clay, champ); ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(bx, y + 1, fig * 0.62, 0, 7); ctx.stroke();
          ctx.setLineDash([2, 4]); ctx.strokeStyle = rgba(clay, 0.4 * champ);
          const [px, py] = route(su);
          ctx.beginPath(); ctx.moveTo(bx, y - side * fig * 0.7); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]);
        }
      }
      /* ends: residents and government */
      ctx.fillStyle = rgba(cream, 0.95); person(x0 - big * 0.9, cy, big);
      building(x1 + big * 0.9, cy, big, mixc(cream, clay, clear * 0.6));
      ctx.fillStyle = rgba(ink, 0.75); ctx.font = `${mobile ? 13 : 14}px ui-sans-serif, system-ui, sans-serif`; ctx.textAlign = 'center';
      ctx.fillText('Residents', x0 - big * 0.9, cy + big * 0.95);
      ctx.fillText('Government', x1 + big * 0.9, cy + big * 0.95);
    };
    const frame = (now: number) => {
      if (!t0) t0 = now;
      if (now - seen > 500) { tone(); seen = now; }
      const prog = read();
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      paint(prog, now - t0);
      raf = requestAnimationFrame(frame);
    };
    tone(); size(); addEventListener('resize', size);
    if (reduce) { paint(1, 0); setP(1); const re = () => { size(); paint(1, 0); }; addEventListener('resize', re); return () => { removeEventListener('resize', size); removeEventListener('resize', re); }; }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  const active = cards.reduce<number>((a, _c, i) => (p + 0.12 >= i / cards.length ? i : a), 0);
  const [big, small] = p >= 0.66 ? ['20+', 'Digital Champions'] : ['100+', 'civil servants trained'];

  return (
    <div className="dg dg-trophy dg-brand-digilink" ref={wrap}>
      <p className="sr-only">{summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count"><b>{big}</b><span>{small}</span></div>
        <div className="dg-axis">
          <span>Top-down</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>Citizen-centred</span>
        </div>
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
