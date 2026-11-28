'use client';
/* DigiLink results as staff badges: 100 civil servants' badges flip to show new design roles,
   20 become Digital Champions, then the badges open out into 1,000+ Residency ID cards.
   Results only, since the reader has just read the case. Clay and cream palette.
   Reduced motion shows the finished picture. */
import { useEffect, useRef, useState } from 'react';

const STAFF = 100, CHAMPS = 20, IDS = 1000;
const ROLES = ['Chief Pixel Pusher', 'Idea Activator', 'Sprint Lead', 'Problem Framer', 'Journey Mapper', 'Prototype Maker'];

const cards = [
  <><b>100+ civil servants</b>, now working with design skills.</>,
  <><b>20+ Digital Champions</b>, ready to lead sprints on their own.</>,
];
const final = <><b>1,000+ sign-ups</b> in the Edo Residency ID pilot.</>;
const summary = 'DigiLink equipped over 100 civil servants with design skills, trained over 20 Digital Champions to lead sprints, and the Edo Residency ID pilot drew over 1,000 sign-ups.';

const ease = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function BadgeStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current; if (!el || !cv) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = cv.getContext('2d')!;
    let w = 0, h = 0, raf = 0, last = -1, seen = 0;
    let clay = [210, 120, 79], cream = [239, 228, 210], ink = [245, 238, 228];
    let sd = 41; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
    const order = Array.from({ length: STAFF }, (_, i) => [i, rnd()] as [number, number]).sort((a, b) => a[1] - b[1]).map(a => a[0]);
    const flipAt = new Float32Array(STAFF); order.forEach((k, i) => { flipAt[k] = i / STAFF; });
    const champs = new Set<number>(); while (champs.size < CHAMPS) champs.add(Math.floor(rnd() * STAFF));
    const role = Array.from({ length: STAFF }, () => ROLES[Math.floor(rnd() * ROLES.length)]);
    const ids = Array.from({ length: IDS }, (_, i) => ({ from: i % STAFF, x: rnd(), y: rnd(), d: rnd(), i }));

    const label0 = (k: number) => champs.has(k) && lastCrown > 0 ? 'Digital Champion' : role[k];
    let lastCrown = 0;
    const tone = () => { const cs = getComputedStyle(el); clay = rgb(cs.getPropertyValue('--dot') || '#D2784F'); cream = rgb(cs.getPropertyValue('--dot-new') || '#EFE4D2'); ink = rgb(cs.getPropertyValue('--ink') || '#F5EEE4'); };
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

    const paint = (prog: number) => {
      ctx.clearRect(0, 0, w, h);
      const mobile = w < 700;
      const flip = ease(0.02, 0.4, prog), crown = ease(0.42, 0.62, prog), burst = ease(0.68, 0.96, prog);
      lastCrown = crown;
      const cols = 10, rows = 10;
      const top = mobile ? h * 0.34 : h * 0.24, ah = h * (mobile ? 0.46 : 0.58);
      const aw = Math.min(w * (mobile ? 0.92 : 0.6), ah * 1.35);
      const cw = aw / cols, ch = ah / rows;
      const bw = cw * 0.8, bh = ch * 0.78;
      const ox = (w - aw) / 2, oy = top;
      /* 3. ID cards burst outward from each badge */
      if (burst > 0) {
        for (const c of ids) {
          const k = c.from, gx = ox + (k % cols + 0.5) * cw, gy = oy + (Math.floor(k / cols) + 0.5) * ch;
          const t = Math.min(1, Math.max(0, (burst - c.d * 0.5) / 0.5));
          if (t <= 0) continue;
          const i = c.i, gc = mobile ? 25 : 50, gr = Math.ceil(IDS / gc);
          const gw = Math.min(w * 0.9, mobile ? w * 0.92 : 1000), gh = h * (mobile ? 0.44 : 0.5), gtop = mobile ? h * 0.42 : h * 0.3;
          const tx = (w - gw) / 2 + ((i % gc) + 0.5) * gw / gc, ty = gtop + (Math.floor(i / gc) + 0.5) * gh / gr;
          const x = gx + (tx - gx) * t, y = gy + (ty - gy) * t;
          const s = Math.min(mobile ? 9 : 14, (mobile ? w * 0.92 : 1000) / (mobile ? 25 : 50) * 0.72);
          ctx.fillStyle = rgba(cream, 0.25 + 0.45 * t);
          ctx.fillRect(x - s / 2, y - s * 0.32, s, s * 0.64);
          ctx.fillStyle = rgba(clay, 0.7 * t);
          ctx.fillRect(x - s / 2, y - s * 0.32, s * 0.3, s * 0.64);
        }
      }
      /* 1 and 2. the badge wall */
      const fade = 1 - Math.min(1, burst * 1.6);
      for (let k = 0; k < STAFF; k++) {
        const cx = ox + (k % cols + 0.5) * cw, cy = oy + (Math.floor(k / cols) + 0.5) * ch;
        const f = Math.min(1, Math.max(0, (flip - flipAt[k] * 0.75) / 0.25)); // 0 grey side, 1 role side
        const sx = Math.abs(Math.cos(f * Math.PI)); // squash through the flip
        const face = f > 0.5;
        const isChamp = champs.has(k) && crown > 0;
        ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.max(0.04, sx), 1);
        ctx.globalAlpha = fade;
        /* lanyard hole */
        ctx.fillStyle = face ? rgba(isChamp ? clay : cream, 0.95) : rgba(ink, 0.16);
        ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, Math.min(6, bw * 0.12)); ctx.fill();
        if (face) {
          ctx.fillStyle = rgba(isChamp ? cream : clay, 0.95);
          ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh * 0.28, [Math.min(6, bw * 0.12), Math.min(6, bw * 0.12), 0, 0]); ctx.fill();
          ctx.fillStyle = rgba(isChamp ? cream : [40, 30, 26], 0.85);
          ctx.beginPath(); ctx.arc(-bw * 0.22, bh * 0.08, bh * 0.14, 0, 7); ctx.fill();
          if (!mobile && bw > 44) {
            let fs = Math.max(7, Math.round(bh * 0.13));
            ctx.font = `500 ${fs}px ui-sans-serif, system-ui, sans-serif`;
            const maxW = bw * 0.5;
            const longest = label0(k).split(' ').reduce((m, wd) => Math.max(m, ctx.measureText(wd).width), 0);
            if (longest > maxW) { fs = Math.max(6, Math.floor(fs * maxW / longest)); ctx.font = `500 ${fs}px ui-sans-serif, system-ui, sans-serif`; }
            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            const label = label0(k);
            const words = label.split(' ');
            ctx.fillText(words.slice(0, Math.ceil(words.length / 2)).join(' '), -bw * 0.04, bh * 0.02);
            ctx.fillText(words.slice(Math.ceil(words.length / 2)).join(' '), -bw * 0.04, bh * 0.22);
          } else {
            ctx.fillRect(-bw * 0.02, bh * 0.02, bw * 0.38, bh * 0.06);
            ctx.fillRect(-bw * 0.02, bh * 0.18, bw * 0.26, bh * 0.06);
          }
        }
        ctx.restore();
        if (isChamp && fade > 0.3) { // a small star tab above champion badges
          ctx.fillStyle = rgba(cream, crown * fade);
          const r1 = Math.min(bw, bh) * 0.16, r2 = r1 * 0.45, sx2 = cx + bw * 0.34, sy2 = cy - bh * 0.5;
          ctx.beginPath();
          for (let i = 0; i < 10; i++) { const rr = i % 2 ? r2 : r1, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(sx2 + Math.cos(an) * rr, sy2 + Math.sin(an) * rr); }
          ctx.closePath(); ctx.fill();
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
  const [big, small] = p >= 0.8 ? ['1,000+', 'Residency ID sign-ups'] : p >= 0.45 ? ['20+', 'Digital Champions'] : ['100+', 'civil servants equipped'];

  return (
    <div className="dg dg-trophy dg-brand-digilink" ref={wrap}>
      <p className="sr-only">{summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <canvas ref={canvas} className="dg-canvas" />
        <div className="dg-count"><b>{big}</b><span>{small}</span></div>
        <div className="dg-axis">
          <span>Sprints</span>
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
