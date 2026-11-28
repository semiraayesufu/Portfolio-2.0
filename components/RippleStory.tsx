'use client';
/* DigiLink: change spreading outward from one sprint room.
   Sceptical civil servants light up, champions carry the method to 100+ colleagues,
   and the change ripples out to 1,000+ Edo Residency ID sign-ups.
   In DigiLink's gold and deep green. Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';

const ROOM = 10, STAFF = 100, CHAMPS = 20, RESIDENTS = 1000;

const cards = [
  <>Most civil servants in Edo State had never taken part in a design sprint. Some saw design as <b>too techie</b>.</>,
  <>We started with team bonding and playful naming games. By Day 2, they had become <b>active problem solvers</b>.</>,
  <>Design skills spread to <b>100+ civil servants</b>, with <b>20+ Digital Champions</b> trained to lead sprints.</>,
  <>Together, we tested the Edo Residency ID with <b>parents, traders, students and public workers</b>.</>,
];
const final = <>The Edo Residency ID pilot drew <b>1,000+ sign-ups</b>.</>;
const summary = 'Most civil servants in Edo State had never taken part in a design sprint, and some saw design as too techie. After team bonding and playful naming games, by Day 2 they had become active problem solvers. Design skills spread to over 100 civil servants, with over 20 Digital Champions trained to lead sprints. Together, the team tested the Edo Residency ID with parents, traders, students and public workers, and the pilot drew over 1,000 sign-ups.';

const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function RippleStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, last = -1, seen = 0;
    let gold = [233, 184, 74], pale = [233, 211, 138], green = [77, 122, 90], ink = [240, 236, 220];
    let sd = 33; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
    /* fixed layouts in unit space, scaled at draw time */
    const staff = Array.from({ length: STAFF }, (_, i) => { const a = i / STAFF * Math.PI * 2 + rnd() * 0.05, r = 0.55 + rnd() * 0.45; return { a, r, d: rnd() }; });
    const champs = new Set<number>(); while (champs.size < CHAMPS) champs.add(Math.floor(rnd() * STAFF));
    const res = Array.from({ length: RESIDENTS }, () => ({ x: rnd(), y: rnd(), t: rnd() * Math.PI }));
    const doubt = Array.from({ length: ROOM }, () => rnd() < 0.5);

    const tone = () => { const cs = getComputedStyle(el); gold = rgb(cs.getPropertyValue('--dot') || '#E9B84A'); pale = rgb(cs.getPropertyValue('--dot-new') || '#E9D38A'); green = rgb(cs.getPropertyValue('--line') || '#4D7A5A'); ink = rgb(cs.getPropertyValue('--ink') || '#F0ECDC'); };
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

    const paint = (prog: number) => {
      ctx.clearRect(0, 0, w, h);
      const mobile = w < 700;
      const enter = ease(0, 0.12, prog), turn = ease(0.22, 0.42, prog), spread = ease(0.48, 0.7, prog), ripple = ease(0.74, 0.97, prog);
      const cx = w / 2, cy = h * (mobile ? 0.66 : 0.56);
      /* keep the network clear of the counters and inside the screen */
      const S = Math.min(w * (mobile ? 0.44 : 0.36), h * (mobile ? 0.26 : 0.34));
      const grey = mixc(ink, [120, 120, 120], 0.5);

      /* 4. residents: small ID cards revealed by a wave from the centre */
      if (ripple > 0) {
        const maxR = Math.hypot(w, h) * 0.6, wave = ripple * maxR;
        for (const r of res) {
          const x = r.x * w, y = h * 0.12 + r.y * h * 0.76;
          const d = Math.hypot(x - cx, y - cy);
          if (d < S * 1.1 || d > wave) continue;
          if (x < (mobile ? w : w * 0.32) && y < (mobile ? h * 0.36 : h * 0.3)) continue;
          const fresh = Math.max(0, 1 - (wave - d) / 90);
          ctx.fillStyle = rgba(mixc(pale, gold, fresh), 0.35 + 0.5 * fresh);
          ctx.fillRect(x - 3, y - 2, 6, 4);
        }
        ctx.strokeStyle = rgba(pale, 0.18 * (1 - ripple * 0.6)); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, wave, 0, 7); ctx.stroke();
      }

      /* 3. the wider network of civil servants, reached through champions */
      if (spread > 0) {
        for (let i = 0; i < STAFF; i++) {
          const s = staff[i], reach = Math.min(1, Math.max(0, (spread - s.d * 0.6) / 0.4));
          if (reach <= 0) continue;
          const rr = S * (0.42 + s.r * 0.6);
          const x = cx + Math.cos(s.a) * rr, y = cy + Math.sin(s.a) * rr * 0.78;
          if (champs.has(i)) {
            ctx.strokeStyle = rgba(gold, 0.35 * reach); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
          } else {
            /* each colleague links to the nearest champion */
            let best = -1, bd = 1e9;
            champs.forEach(c => { const d = Math.abs(staff[c].a - s.a); if (d < bd) { bd = d; best = c; } });
            const b = staff[best], br = S * (0.42 + b.r * 0.6);
            ctx.strokeStyle = rgba(pale, 0.16 * reach);
            ctx.beginPath(); ctx.moveTo(cx + Math.cos(b.a) * br, cy + Math.sin(b.a) * br * 0.78); ctx.lineTo(x, y); ctx.stroke();
          }
          ctx.fillStyle = rgba(mixc(grey, champs.has(i) ? gold : pale, reach), 0.9);
          person(x, y, mobile ? 11 : 14);
          if (champs.has(i)) { ctx.strokeStyle = rgba(gold, reach); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y + 1, mobile ? 8 : 10, 0, 7); ctx.stroke(); }
        }
      }

      /* 1 and 2. the sprint room: a table, sceptical faces that light up */
      const tw = S * 0.34, th = S * 0.2;
      ctx.fillStyle = rgba(green, 0.55 * enter);
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, cy - th / 2, tw, th, 10); ctx.fill();
      const fig = mobile ? 18 : 24;
      for (let i = 0; i < ROOM; i++) {
        const a = -Math.PI / 2 + i / ROOM * Math.PI * 2;
        const x = cx + Math.cos(a) * tw * 0.78, y = cy + Math.sin(a) * th * 1.15;
        const lit = Math.min(1, Math.max(0, turn * 1.6 - i / ROOM * 0.6));
        ctx.fillStyle = rgba(mixc(grey, gold, lit), enter);
        person(x, y, fig);
        if (doubt[i] && lit < 1) {
          ctx.fillStyle = rgba(ink, enter * (1 - lit) * 0.85);
          ctx.font = `600 ${mobile ? 11 : 13}px ui-sans-serif, system-ui, sans-serif`; ctx.textAlign = 'center';
          ctx.fillText('?', x + fig * 0.35, y - fig * 0.55);
        }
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
  const [big, small] = p >= 0.9 ? ['1,000+', 'Residency ID sign-ups'] : p >= 0.55 ? ['100+', 'civil servants equipped'] : ['1', 'sprint room to start'];

  return (
    <div className="dg dg-trophy dg-brand-digilink" ref={wrap}>
      <p className="sr-only">{summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count"><b>{big}</b><span>{small}</span></div>
        {p >= 0.55 && <div className="dg-count dg-count2"><b>20+</b><span>Digital Champions</span></div>}
        <div className="dg-axis">
          <span>Day 1</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>Pilot</span>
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
