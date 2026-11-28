'use client';
/* Jesa AI: the Kelley AI PM Hackathon as five teams of four, ending on the win.
   Our team brightens, builds Jesa, then a podium rises and a line-drawn trophy settles above it.
   In Jesa AI's own violet-to-cyan. Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';

const TEAMS = 5, PER = 4, OURS = 2; // our team sits in the middle

const cards = [
  <>MBA students use AI to summarise readings just to keep up. It helps them consume information faster, but <b>rarely helps them understand or retain it</b>.</>,
  <>Twenty of us entered the Kelley AI PM Hackathon, in <b>five teams of four</b>.</>,
  <>My team focused on one moment, helping MBA students move from <b>passive reading to active learning</b>.</>,
  <>We built <b>Jesa AI</b>, a study copilot that turns dense coursework into adaptive learning.</>,
];
const final = <>Jesa AI <b>won the Kelley AI PM Hackathon</b>, 2025.</>;
const summary = 'MBA students use AI to summarise readings just to keep up, but it rarely helps them understand or retain that knowledge. Twenty people entered the Kelley AI PM Hackathon in five teams of four. My team focused on helping MBA students move from passive reading to active learning, and built Jesa AI, a study copilot that turns dense coursework into adaptive learning. Jesa AI won the Kelley AI PM Hackathon in 2025.';

const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
type Bit = { x: number; y: number; vx: number; vy: number; rot: number; vr: number; c: number; life: number };

export default function TrophyStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, last = -1, seen = 0, prev = 0;
    let vio = [91, 75, 219], cya = [63, 184, 232], ink = [238, 240, 255];
    const bits: Bit[] = [];
    let sd = 9; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);

    const tone = () => { const cs = getComputedStyle(el); vio = rgb(cs.getPropertyValue('--dot') || '#5B4BDB'); cya = rgb(cs.getPropertyValue('--dot-new') || '#3FB8E8'); ink = rgb(cs.getPropertyValue('--ink') || '#EEF0FF'); };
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
    /* a clean line-drawn cup on a short stem and base */
    const trophy = (x: number, y: number, s: number, a: number, glow: number) => {
      const g = ctx.createLinearGradient(x - s, y - s, x + s, y + s);
      g.addColorStop(0, rgba(vio, a)); g.addColorStop(1, rgba(cya, a));
      if (glow > 0) {
        const rg = ctx.createRadialGradient(x, y - s * 0.3, 0, x, y - s * 0.3, s * 2.2);
        rg.addColorStop(0, rgba(cya, 0.28 * glow)); rg.addColorStop(1, rgba(cya, 0));
        ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y - s * 0.3, s * 2.2, 0, 7); ctx.fill();
      }
      ctx.strokeStyle = g; ctx.lineWidth = Math.max(1.5, s * 0.07); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); // cup
      ctx.moveTo(x - s * 0.62, y - s * 1.05);
      ctx.lineTo(x + s * 0.62, y - s * 1.05);
      ctx.bezierCurveTo(x + s * 0.62, y - s * 0.3, x + s * 0.3, y - s * 0.05, x, y - s * 0.05);
      ctx.bezierCurveTo(x - s * 0.3, y - s * 0.05, x - s * 0.62, y - s * 0.3, x - s * 0.62, y - s * 1.05);
      ctx.stroke();
      ctx.beginPath(); // handles
      ctx.moveTo(x - s * 0.6, y - s * 0.9); ctx.bezierCurveTo(x - s * 1.05, y - s * 0.9, x - s * 1.0, y - s * 0.4, x - s * 0.45, y - s * 0.38);
      ctx.moveTo(x + s * 0.6, y - s * 0.9); ctx.bezierCurveTo(x + s * 1.05, y - s * 0.9, x + s * 1.0, y - s * 0.4, x + s * 0.45, y - s * 0.38);
      ctx.stroke();
      ctx.beginPath(); // stem and base
      ctx.moveTo(x, y - s * 0.05); ctx.lineTo(x, y + s * 0.3);
      ctx.moveTo(x - s * 0.32, y + s * 0.32); ctx.lineTo(x + s * 0.32, y + s * 0.32);
      ctx.moveTo(x - s * 0.42, y + s * 0.48); ctx.lineTo(x + s * 0.42, y + s * 0.48);
      ctx.stroke();
      ctx.fillStyle = rgba(ink, a * 0.9); // a small star on the cup
      const sx = x, sy = y - s * 0.62, r1 = s * 0.14, r2 = s * 0.06;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) { const rr = i % 2 ? r2 : r1, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(sx + Math.cos(an) * rr, sy + Math.sin(an) * rr); }
      ctx.closePath(); ctx.fill();
    };
    const card = (x: number, y: number, s: number, a: number) => {
      const g = ctx.createLinearGradient(x - s, y, x + s, y);
      g.addColorStop(0, rgba(vio, a)); g.addColorStop(1, rgba(cya, a));
      ctx.fillStyle = g;
      const ww = s * 1.6, hh = s * 1.05, r = s * 0.14;
      ctx.beginPath(); ctx.roundRect(x - ww / 2, y - hh / 2, ww, hh, r); ctx.fill();
      ctx.fillStyle = rgba(ink, a * 0.85);
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(x - ww * 0.36, y - hh * 0.24 + i * hh * 0.22, ww * (i === 2 ? 0.42 : 0.72), hh * 0.08, 2); ctx.fill(); }
    };

    const paint = (prog: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const mobile = w < 700;
      const enter = ease(0, 0.18, prog), focus = ease(0.24, 0.42, prog), build = ease(0.5, 0.64, prog), win = ease(0.74, 0.9, prog);
      const fig = mobile ? 22 : 34;
      const groundY = h * (mobile ? 0.7 : 0.68);
      const span = Math.min(w * (mobile ? 0.94 : 0.8), 1100);
      for (let t = 0; t < TEAMS; t++) {
        const ours = t === OURS;
        let cx = w / 2 + (t - (TEAMS - 1) / 2) * (span / TEAMS);
        /* other teams drift apart as ours steps up */
        if (!ours) cx += Math.sign(t - OURS) * win * span * 0.04;
        const lift = ours ? win * (mobile ? 46 : 70) : 0;
        if (ours && win > 0) { // podium
          ctx.fillStyle = rgba(mixc(vio, cya, 0.5), 0.22 * win);
          const pw = fig * 3.2, ph = lift;
          ctx.beginPath(); ctx.roundRect(cx - pw / 2, groundY + fig * 0.62 - ph, pw, ph, 6); ctx.fill();
          ctx.strokeStyle = rgba(cya, 0.5 * win); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(cx - pw / 2, groundY + fig * 0.62 - ph); ctx.lineTo(cx + pw / 2, groundY + fig * 0.62 - ph); ctx.stroke();
        }
        for (let k = 0; k < PER; k++) {
          const col = k % 2, row = Math.floor(k / 2);
          const x = cx + (col - 0.5) * fig * 0.95 + (row ? fig * 0.48 : 0) - fig * 0.24;
          const y = groundY - row * fig * 0.55 - lift;
          const appear = Math.min(1, enter * 1.4 - t * 0.08);
          if (appear <= 0) continue;
          let a = 0.55 * appear;
          if (!ours) a *= 1 - 0.45 * focus - 0.25 * win;
          const c = ours ? mixc(ink, mixc(vio, cya, k / 3), focus) : ink;
          ctx.fillStyle = rgba(c, ours ? Math.max(a, focus * 0.95) : a);
          person(x, y, fig);
        }
        if (ours && build > 0) card(cx, groundY - fig * 1.9 - lift, fig * 0.6 * (0.8 + 0.2 * build), build * (1 - win));
        if (ours && win > 0) trophy(cx, groundY - fig * 2.15 - lift - (1 - win) * 30, fig * 1.15, win, win);
      }
      /* confetti once we win */
      if (win > 0.6 && !reduce) {
        if (bits.length < (mobile ? 70 : 140) && rnd() < 0.6) {
          const cx = w / 2;
          for (let i = 0; i < 3; i++) bits.push({ x: cx + (rnd() - 0.5) * span * 0.5, y: h * 0.12, vx: (rnd() - 0.5) * 60, vy: 40 + rnd() * 80, rot: rnd() * 6, vr: (rnd() - 0.5) * 6, c: rnd(), life: 1 });
        }
      }
      for (const b of bits) {
        b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; b.life -= dt * 0.28;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        ctx.fillStyle = rgba(mixc(vio, cya, b.c), Math.max(0, b.life) * 0.9);
        ctx.fillRect(-3, -1.5, 6, 3); ctx.restore();
      }
      for (let i = bits.length - 1; i >= 0; i--) if (bits[i].life <= 0 || bits[i].y > h) bits.splice(i, 1);
    };
    const frame = (now: number) => {
      if (now - seen > 500) { tone(); seen = now; }
      const dt = Math.min(0.05, prev ? (now - prev) / 1000 : 0.016); prev = now;
      const prog = read();
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      paint(prog, dt);
      raf = requestAnimationFrame(frame);
    };
    tone(); size(); addEventListener('resize', size);
    if (reduce) { paint(1, 0); setP(1); const re = () => { size(); paint(1, 0); }; addEventListener('resize', re); return () => { removeEventListener('resize', size); removeEventListener('resize', re); }; }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf); prev = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  const active = cards.reduce<number>((a, _c, i) => (p + 0.12 >= i / cards.length ? i : a), 0);
  const stage = p >= 0.82 ? 'Winner' : p >= 0.5 ? 'Building' : p >= 0.24 ? 'Our team' : 'The field';

  return (
    <div className="dg dg-trophy dg-brand-jesa" ref={wrap}>
      <p className="sr-only">{summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count">
          <b>{p >= 0.82 ? '1st' : '5'}</b>
          <span>{p >= 0.82 ? 'place, out of five teams' : 'teams, 20 people'}</span>
        </div>
        <div className="dg-axis">
          <span>Kick-off</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>{stage}</span>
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
