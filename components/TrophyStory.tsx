'use client';
import { noMotion } from '@/lib/motion';
/* Jesa AI: the Kelley AI PM Hackathon as five teams, ours of three (me, Jeff and Sam) and four of four, ending on the win.
   Our team brightens, builds Jesa, then a podium rises and a classic championship cup settles above it.
   In Jesa AI's own violet-to-cyan. Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';

const TEAMS = 5, PER = 4, OURS = 2; // our team sits in the middle

const cards = [
  <>MBA students juggle recruiting, leadership and coursework. Many turn to AI to <b>summarise readings just to keep up</b>.</>,
  <>AI helps them read faster, but rarely helps them understand, retain or apply what they read. We framed this as a <b>knowledge assimilation problem</b>.</>,
  <>My ten student interviews confirmed it, and benchmarking revealed a gap. ChatGPT, NotebookLM and Quizlet each solved one piece, but <b>none combined grounded answers, adaptive learning and multimodal study</b>.</>,
  <>Nineteen of us entered the Kelley AI PM Hackathon in five teams. The others had four people. <b>Mine had three</b>, me, Jeff and Sam.</>,
  <>My team built <b>Jesa AI</b> around two bets. RAG grounds every answer in the student’s own materials, and adaptive difficulty keeps each quiz at the right level.</>,
];
const final = <>Jesa AI <b>won the Kelley AI PM Hackathon</b>, 2025.</>;
const summary = 'MBA students juggle recruiting, leadership and coursework, and many turn to AI to summarise readings just to keep up. AI helps them read faster, but rarely helps them understand, retain or apply what they read. We framed this as a knowledge assimilation problem. My ten student interviews confirmed it, and benchmarking showed that ChatGPT, NotebookLM and Quizlet each solved one piece, but none combined grounded answers, adaptive learning and multimodal study. Nineteen people entered the Kelley AI PM Hackathon in five teams. The others had four people, and mine had three, me, Jeff and Sam. We built Jesa AI around two bets, grounding every answer in the student’s own materials with RAG and keeping each quiz at the right level with adaptive difficulty. Jesa AI won the Kelley AI PM Hackathon in 2025.';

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
    const reduce = noMotion();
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
    /* a classic championship cup: flared bowl with an engraved band, scrolled handles,
       a knotted stem and a stepped base, in polished Jesa violet and cyan */
    const trophy = (x: number, y: number, s: number, a: number, glow: number) => {
      if (glow > 0) {
        const rg = ctx.createRadialGradient(x, y - s * 0.4, 0, x, y - s * 0.4, s * 2.3);
        rg.addColorStop(0, rgba(cya, 0.3 * glow)); rg.addColorStop(1, rgba(cya, 0));
        ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y - s * 0.4, s * 2.3, 0, 7); ctx.fill();
      }
      /* taller and slimmer than it is drawn, like a classic cup */
      ctx.save(); ctx.translate(x, y); ctx.scale(0.8, 1.18); ctx.translate(-x, -y);
      const dark = mixc(vio, [10, 8, 30], 0.45), light = mixc(cya, ink, 0.6);
      /* metal: dark edges, a bright highlight left of centre */
      const metal = (w: number) => {
        const g = ctx.createLinearGradient(x - w, 0, x + w, 0);
        g.addColorStop(0, rgba(dark, a)); g.addColorStop(0.26, rgba(light, a)); g.addColorStop(0.42, rgba(cya, a));
        g.addColorStop(0.75, rgba(vio, a)); g.addColorStop(1, rgba(dark, a));
        return g;
      };
      /* handles, behind the bowl */
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const d of [-1, 1]) {
        ctx.strokeStyle = rgba(mixc(vio, cya, 0.5), a); ctx.lineWidth = Math.max(2, s * 0.085);
        ctx.beginPath();
        ctx.moveTo(x + d * s * 0.6, y - s * 0.98);
        ctx.bezierCurveTo(x + d * s * 1.02, y - s * 1.14, x + d * s * 1.1, y - s * 0.78, x + d * s * 0.9, y - s * 0.56);
        ctx.bezierCurveTo(x + d * s * 0.76, y - s * 0.4, x + d * s * 0.56, y - s * 0.42, x + d * s * 0.4, y - s * 0.3);
        ctx.stroke();
        ctx.lineWidth = Math.max(1.5, s * 0.06); // scroll curls at each end
        ctx.beginPath(); ctx.arc(x + d * s * 0.74, y - s * 1.0, s * 0.07, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + d * s * 0.88, y - s * 0.6, s * 0.05, 0, 7); ctx.stroke();
      }
      /* bowl */
      ctx.fillStyle = metal(s * 0.66);
      ctx.beginPath();
      ctx.moveTo(x - s * 0.66, y - s * 1.12); ctx.lineTo(x + s * 0.66, y - s * 1.12);
      ctx.bezierCurveTo(x + s * 0.62, y - s * 0.55, x + s * 0.42, y - s * 0.2, x + s * 0.12, y - s * 0.12);
      ctx.lineTo(x - s * 0.12, y - s * 0.12);
      ctx.bezierCurveTo(x - s * 0.42, y - s * 0.2, x - s * 0.62, y - s * 0.55, x - s * 0.66, y - s * 1.12);
      ctx.closePath(); ctx.fill();
      /* rim, opening and engraved band */
      ctx.fillStyle = rgba(light, a); ctx.beginPath(); ctx.ellipse(x, y - s * 1.12, s * 0.68, s * 0.07, 0, 0, 7); ctx.fill();
      ctx.fillStyle = rgba(dark, a); ctx.beginPath(); ctx.ellipse(x, y - s * 1.12, s * 0.6, s * 0.045, 0, 0, 7); ctx.fill();
      ctx.fillStyle = rgba(dark, a * 0.55); ctx.fillRect(x - s * 0.64, y - s * 1.04, s * 1.28, s * 0.09);
      ctx.fillStyle = rgba(light, a * 0.8);
      for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(x - s * 0.52 + i * s * 0.13, y - s * 0.995, s * 0.018, 0, 7); ctx.fill(); }
      /* a soft highlight down the bowl */
      ctx.fillStyle = rgba(ink, a * 0.28);
      ctx.beginPath(); ctx.moveTo(x - s * 0.42, y - s * 0.92); ctx.quadraticCurveTo(x - s * 0.44, y - s * 0.5, x - s * 0.2, y - s * 0.24);
      ctx.quadraticCurveTo(x - s * 0.34, y - s * 0.52, x - s * 0.32, y - s * 0.92); ctx.closePath(); ctx.fill();
      /* stem with a knot, flaring to the base */
      ctx.fillStyle = metal(s * 0.12); ctx.fillRect(x - s * 0.06, y - s * 0.13, s * 0.12, s * 0.2);
      ctx.fillStyle = metal(s * 0.18); ctx.beginPath(); ctx.ellipse(x, y + s * 0.06, s * 0.17, s * 0.07, 0, 0, 7); ctx.fill();
      ctx.fillStyle = metal(s * 0.3);
      ctx.beginPath(); ctx.moveTo(x - s * 0.07, y + s * 0.1); ctx.lineTo(x + s * 0.07, y + s * 0.1);
      ctx.quadraticCurveTo(x + s * 0.12, y + s * 0.2, x + s * 0.3, y + s * 0.23); ctx.lineTo(x - s * 0.3, y + s * 0.23);
      ctx.quadraticCurveTo(x - s * 0.12, y + s * 0.2, x - s * 0.07, y + s * 0.1); ctx.closePath(); ctx.fill();
      /* stepped base */
      ctx.fillStyle = metal(s * 0.38); ctx.beginPath(); ctx.roundRect(x - s * 0.38, y + s * 0.22, s * 0.76, s * 0.09, s * 0.03); ctx.fill();
      ctx.fillStyle = metal(s * 0.46); ctx.beginPath(); ctx.roundRect(x - s * 0.46, y + s * 0.3, s * 0.92, s * 0.2, s * 0.04); ctx.fill();
      ctx.fillStyle = rgba(light, a * 0.7); ctx.fillRect(x - s * 0.44, y + s * 0.31, s * 0.88, Math.max(1, s * 0.015));
      /* a number one engraved on the bowl */
      const disp = getComputedStyle(el).getPropertyValue('--f-display').trim() || 'Georgia, serif';
      ctx.fillStyle = rgba(ink, a * 0.95); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `600 ${Math.round(s * 0.42)}px ${disp}`;
      ctx.fillText('1', x, y - s * 0.6);
      ctx.restore();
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
        const per = ours ? 3 : PER;
        for (let k = 0; k < per; k++) {
          const col = k % 2, row = ours ? 0 : Math.floor(k / 2);
          /* our team of three stands in one row, each named */
          const x = ours ? cx + (k - 1) * fig * 0.85 : cx + (col - 0.5) * fig * 0.95 + (row ? fig * 0.48 : 0) - fig * 0.24;
          const y = groundY - row * fig * 0.55 - lift;
          const appear = Math.min(1, enter * 1.4 - t * 0.08);
          if (appear <= 0) continue;
          let a = 0.55 * appear;
          if (!ours) a *= 1 - 0.45 * focus - 0.25 * win;
          const c = ours ? mixc(ink, mixc(vio, cya, k / 3), focus) : ink;
          ctx.fillStyle = rgba(c, ours ? Math.max(a, focus * 0.95) : a);
          person(x, y, fig);
          if (ours && focus > 0.4 && win < 0.5) {
            ctx.fillStyle = rgba(ink, Math.min(1, (focus - 0.4) * 2.5) * (1 - win * 2));
            ctx.font = `${mobile ? 11 : 13}px ui-sans-serif, system-ui, sans-serif`; ctx.textAlign = 'center';
            ctx.fillText(['Jeff', 'Me', 'Sam'][k], x, y + fig * 0.95);
          }
        }
        if (ours && build > 0) card(cx, groundY - fig * 1.9 - lift, fig * 0.6 * (0.8 + 0.2 * build), build * (1 - win));
        if (ours && win > 0) { const ts = fig * (mobile ? 1.7 : 2.1); trophy(cx, groundY - fig * 1.35 - ts * 0.6 - lift - (1 - win) * 30, ts, win, win); }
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
          <span>{p >= 0.82 ? 'place, out of five teams' : 'teams, 19 people'}</span>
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
