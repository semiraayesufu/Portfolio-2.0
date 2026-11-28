'use client';
/* Jobified: over 200 hackathon teams narrow to a top 10, with Jobified among them.
   Teams are small tiles, a cousin of the Jesa trophy story, ending on a verified badge and a Top 10 rosette.
   In Jobified's blue and mint. Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';

const N = 200, FINAL = 10, OURS = 4; // Jobified sits in the middle of the final row

const cards = [
  <>African businesses hiring remotely faced <b>identity fraud</b>, recruitment scams and separate tools for verification, screening and assessment.</>,
  <>Our research found applicants could have <b>someone else take their skills test</b>. Scammers also posted fake jobs to collect personal data or money.</>,
  <>Over <b>200 teams</b> entered a hackathon on using identity verification to build impactful solutions.</>,
  <>We designed <b>Jobified</b>, one place for verified businesses to verify, screen and assess applicants.</>,
  <>Applicants take a selfie before the test and are <b>photographed at random</b> during it. The person who applied is the person taking it.</>,
];
const final = <>Jobified made the <b>top 10</b>, out of more than 200 teams.</>;
const summary = 'African businesses hiring remotely faced identity fraud, recruitment scams and separate tools for verification, screening and assessment. Our research found applicants could have someone else take their skills test. Over 200 teams entered a hackathon on using identity verification to build impactful solutions. We designed Jobified, one place for verified businesses to verify, screen and assess applicants, with selfie checks and random photos during tests. Jobified made the top 10 out of more than 200 teams.';

const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function FinalistStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, last = -1, seen = 0;
    let blue = [59, 111, 224], mint = [159, 208, 198], ink = [234, 240, 255];
    /* pick the ten finalists once, spread across the field */
    let sd = 21; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
    const finalists: number[] = [];
    while (finalists.length < FINAL) { const k = Math.floor(rnd() * N); if (!finalists.includes(k)) finalists.push(k); }
    const ours = finalists[OURS];
    const jitter = Array.from({ length: N }, () => rnd());

    const tone = () => { const cs = getComputedStyle(el); blue = rgb(cs.getPropertyValue('--dot') || '#3B6FE0'); mint = rgb(cs.getPropertyValue('--dot-new') || '#9FD0C6'); ink = rgb(cs.getPropertyValue('--ink') || '#EAF0FF'); };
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

    /* a shield with a tick, for "verified" */
    const shield = (x: number, y: number, s: number, a: number) => {
      ctx.fillStyle = rgba(mint, a);
      ctx.beginPath();
      ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.8, y - s * 0.65); ctx.lineTo(x + s * 0.8, y - s * 0.05);
      ctx.quadraticCurveTo(x + s * 0.7, y + s * 0.7, x, y + s); ctx.quadraticCurveTo(x - s * 0.7, y + s * 0.7, x - s * 0.8, y - s * 0.05);
      ctx.lineTo(x - s * 0.8, y - s * 0.65); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba(mixc(blue, [10, 20, 50], 0.6), a); ctx.lineWidth = Math.max(1.5, s * 0.2); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x - s * 0.35, y); ctx.lineTo(x - s * 0.05, y + s * 0.3); ctx.lineTo(x + s * 0.4, y - s * 0.3); ctx.stroke();
    };
    /* a rosette with two ribbon tails, reading "Top 10" */
    const rosette = (x: number, y: number, s: number, a: number) => {
      ctx.fillStyle = rgba(mixc(blue, mint, 0.3), a);
      ctx.beginPath(); ctx.moveTo(x - s * 0.45, y + s * 0.5); ctx.lineTo(x - s * 0.75, y + s * 1.6); ctx.lineTo(x - s * 0.4, y + s * 1.35); ctx.lineTo(x - s * 0.15, y + s * 1.7); ctx.lineTo(x, y + s * 0.6); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + s * 0.45, y + s * 0.5); ctx.lineTo(x + s * 0.75, y + s * 1.6); ctx.lineTo(x + s * 0.4, y + s * 1.35); ctx.lineTo(x + s * 0.15, y + s * 1.7); ctx.lineTo(x, y + s * 0.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(mint, a);
      ctx.beginPath();
      for (let i = 0; i < 24; i++) { const r = i % 2 ? s * 0.9 : s, an = i * Math.PI / 12; ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(mixc(blue, [10, 20, 50], 0.5), a);
      ctx.beginPath(); ctx.arc(x, y, s * 0.72, 0, 7); ctx.fill();
      ctx.fillStyle = rgba(ink, a); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `600 ${Math.round(s * 0.34)}px ui-sans-serif, system-ui, sans-serif`; ctx.fillText('TOP', x, y - s * 0.2);
      ctx.font = `600 ${Math.round(s * 0.55)}px ui-sans-serif, system-ui, sans-serif`; ctx.fillText('10', x, y + s * 0.22);
    };

    const paint = (prog: number) => {
      ctx.clearRect(0, 0, w, h);
      const mobile = w < 700;
      const enter = ease(0, 0.16, prog), focus = ease(0.26, 0.42, prog), cut = ease(0.55, 0.8, prog), win = ease(0.82, 0.95, prog);
      /* the field: a loose grid of team tiles */
      const cols = mobile ? 14 : 25, rows = Math.ceil(N / cols);
      const top = mobile ? h * 0.32 : h * 0.26, ah = h * (mobile ? 0.42 : 0.5), aw = Math.min(w * (mobile ? 0.92 : 0.8), 1100);
      const cell = Math.min(aw / cols, ah / rows), tile = cell * 0.62;
      const ox = (w - cols * cell) / 2 + cell / 2, oy = top + (ah - rows * cell) / 2 + cell / 2;
      /* the final row */
      const fy = h * (mobile ? 0.56 : 0.58), fGap = Math.min(aw / FINAL, mobile ? 34 : 96), fTile = Math.min(fGap * 0.7, mobile ? 22 : 56);
      const fx0 = w / 2 - (FINAL - 1) / 2 * fGap;
      for (let i = 0; i < N; i++) {
        const fi = finalists.indexOf(i), isOurs = i === ours;
        const gx = ox + (i % cols) * cell, gy = oy + Math.floor(i / cols) * cell;
        const appear = Math.min(1, enter * 1.6 - jitter[i] * 0.6);
        if (appear <= 0) continue;
        let x = gx, y = gy, s = tile, a = 0.45 * appear;
        let c = ink;
        if (isOurs) { c = mixc(ink, blue, focus); a = Math.max(a, 0.45 + 0.55 * focus); }
        if (fi < 0) { a *= 1 - cut * 0.92; s *= 1 - cut * 0.4; }
        else {
          const tx = fx0 + fi * fGap, ty = fy - (isOurs ? win * (mobile ? 18 : 30) : 0);
          x = gx + (tx - gx) * cut; y = gy + (ty - gy) * cut; s = tile + (fTile - tile) * cut;
          if (!isOurs) { c = mixc(ink, mint, cut * 0.5); a = Math.max(a, 0.5 * cut + a * (1 - cut)); }
        }
        if (isOurs && focus > 0) {
          const rg = ctx.createRadialGradient(x, y, 0, x, y, s * 1.6);
          rg.addColorStop(0, rgba(blue, 0.35 * focus)); rg.addColorStop(1, rgba(blue, 0));
          ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, s * 1.6, 0, 7); ctx.fill();
        }
        ctx.fillStyle = rgba(c, a);
        ctx.beginPath(); ctx.roundRect(x - s / 2, y - s / 2, s, s, s * 0.22); ctx.fill();
        if (isOurs && cut > 0.5) shield(x, y, s * 0.3, Math.min(1, (cut - 0.5) * 2));
        if (isOurs && win > 0) rosette(x, y - s * 1.55, s * 0.55 * (0.85 + 0.15 * win), win);
      }
    };
    const frame = (now: number) => {
      if (now - seen > 500) { tone(); seen = now; }
      const prog = read();
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      paint(prog);
      raf = requestAnimationFrame(frame);
    };
    tone(); size(); addEventListener('resize', size);
    if (reduce) { paint(1); setP(1); const re = () => { size(); paint(1); }; addEventListener('resize', re); return () => { removeEventListener('resize', size); removeEventListener('resize', re); }; }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  const active = cards.reduce<number>((a, _c, i) => (p + 0.12 >= i / cards.length ? i : a), 0);
  const done = p >= 0.8;

  return (
    <div className="dg dg-trophy dg-brand-jobified" ref={wrap}>
      <p className="sr-only">{summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count">
          <b>{done ? 'Top 10' : '200+'}</b>
          <span>{done ? 'out of 200+ teams' : 'teams entered'}</span>
        </div>
        <div className="dg-axis">
          <span>Kick-off</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>{done ? 'Finalists' : 'Judging'}</span>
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
