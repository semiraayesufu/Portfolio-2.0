'use client';
/* The cover: name words rise in, then take turns swapping roles on their own.
   Letters light up and play a note under the pointer. The photo frame cycles portraits. */
import { useEffect, useRef } from 'react';
import { heroPhotos, nameHome, nameLoop } from '@/lib/content';
import { useSound } from './Sound';
import Lines from './Lines';
import WorkedWith from './WorkedWith';

const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
const chars = (t: string) => [...t].map((c, i) => `<span class="ch" style="--ci:${i}">${c}</span>`).join('');

export default function Hero() {
  const cover = useRef<HTMLElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const { pluck, bar } = useSound();
  const pluckRef = useRef(pluck); pluckRef.current = pluck;
  const barRef = useRef(bar); barRef.current = bar;

  useEffect(() => {
    const c = cover.current!, n = name.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (f: () => void, ms: number) => { const t = setTimeout(f, ms); timers.push(t); return t; };
    let interval: ReturnType<typeof setInterval> | undefined, slotTimer: ReturnType<typeof setInterval> | undefined;

    /* intro state ends once the entrance animations have played */
    later(() => c.classList.remove('is-intro'), 2200);

    /* name swap */
    const boxes = [...n.querySelectorAll<HTMLElement>('.swapbox')];
    boxes.forEach(b => { const w = b.querySelector<HTMLElement>('.word')!; w.innerHTML = chars(w.textContent || ''); });
    const cur = [...nameHome];
    const widthOf = (box: HTMLElement, t: string) => {
      const m = document.createElement('span');
      m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0';
      m.textContent = t; box.appendChild(m); const w = m.getBoundingClientRect().width; m.remove(); return w;
    };
    const fit = () => boxes.forEach((b, i) => { b.style.width = widthOf(b, cur[i]) + 'px'; });
    const ROLE_C: Record<string, string> = { Builder: 'var(--c-green)', Designer: 'var(--c-pink)', Strategist: 'var(--c-violet)' };
    /* every switch plays the next bar of Erik Satie's Gymnopédie No. 1 (1888, public domain):
       the waltz bass, the floating Gmaj7 and Dmaj7 chords, and its opening melody */
    const G = { bass: 98.0, chord: [246.94, 293.66, 369.99] }, D = { bass: 146.83, chord: [220.0, 277.18, 369.99] };
    const SCORE = [
      { ...G, melody: [[739.99, 1, 1], [880.0, 2, 1]] },
      { ...D, melody: [[783.99, 0, 1], [739.99, 1, 1], [554.37, 2, 1]] },
      { ...G, melody: [[493.88, 0, 1], [554.37, 1, 1], [587.33, 2, 1]] },
      { ...D, melody: [[440.0, 0, 3]] },
      { ...G, melody: [[369.99, 0, 3]] },
      { ...D, melody: [] },
    ] as { bass: number; chord: number[]; melody: [number, number, number][] }[];
    let inView = true;
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(c);
    const swap = (i: number, t: string) => {
      if (cur[i] === t) return; cur[i] = t;
      /* the logo takes the colour of the role that just appeared */
      if (ROLE_C[t]) document.documentElement.style.setProperty('--role-c', ROLE_C[t]);
      const box = boxes[i], old = [...box.querySelectorAll('.slide')];
      const slide = document.createElement('span'); slide.className = 'slide';
      slide.innerHTML = `<span class="word" data-role="${t}">${chars(t)}</span>`;
      if (reduce) { old.forEach(o => o.remove()); box.appendChild(slide); box.style.width = widthOf(box, t) + 'px'; return; }
      slide.classList.add('in'); box.appendChild(slide); void slide.offsetWidth;
      box.style.width = widthOf(box, t) + 'px';
      old.forEach(o => { o.classList.add('leave'); later(() => o.remove(), 1100); });
      requestAnimationFrame(() => slide.classList.remove('in'));
    };
    let step = -1;
    const next = () => {
      step = (step + 1) % nameLoop.length;
      if (inView && !document.hidden) barRef.current(SCORE[step % SCORE.length]);
      nameLoop[step].forEach((t, i) => later(() => swap(i, t), i * 140));
    };

    /* line the photo up with the capitals: top of the caps to the baseline */
    const word = n.querySelector<HTMLElement>('.swapbox .word')!;
    const ctx = document.createElement('canvas').getContext('2d')!;
    const align = () => {
      const cs = getComputedStyle(word), size = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || size * 0.92;
      ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
      const m = ctx.measureText('H'), fa = m.fontBoundingBoxAscent, fd = m.fontBoundingBoxDescent, cap = m.actualBoundingBoxAscent;
      if (!fa || !cap) return;
      n.style.setProperty('--cap', cap + 'px');
      n.style.setProperty('--cap-top', (lh - (fa + fd)) / 2 + (fa - cap) + 'px');
    };
    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(() => { fit(); align(); });
    const onResize = () => { fit(); align(); };
    addEventListener('resize', onResize);

    if (!reduce) later(() => { next(); interval = setInterval(next, 2200); }, 2600);

    /* letters light up and play a note */
    let last = 0, prev: Element | null = null;
    const over = (e: PointerEvent) => {
      const ch = (e.target as HTMLElement).closest('.ch'); if (!ch || ch === prev) return; prev = ch;
      (ch as HTMLElement).dataset.hit = String(1 + Math.floor(Math.random() * 5));
      const now = performance.now(); if (now - last < 45) return; last = now;
      const i = [...n.querySelectorAll('.ch')].indexOf(ch);
      pluckRef.current(NOTES[Math.max(0, i) % NOTES.length]);
    };
    const leave = () => { prev = null; n.querySelectorAll<HTMLElement>('.ch[data-hit]').forEach(x => delete x.dataset.hit); };
    n.addEventListener('pointerover', over); n.addEventListener('pointerleave', leave);

    /* photo frame: each portrait wipes up over the last */
    const frames = [...n.querySelectorAll<HTMLElement>('.slot .frame')];
    if (!reduce && frames.length > 1) {
      let i = 0;
      later(() => {
        slotTimer = setInterval(() => {
          const p = frames[i]; i = (i + 1) % frames.length; const q = frames[i];
          frames.forEach(f => f.classList.remove('top'));
          p.classList.add('under'); q.classList.remove('under'); q.classList.add('top', 'on');
          later(() => p.classList.remove('on', 'under'), 1000);
        }, 3000);
      }, 2200);
    }

    return () => {
      timers.forEach(clearTimeout); if (interval) clearInterval(interval); if (slotTimer) clearInterval(slotTimer);
      removeEventListener('resize', onResize);
      io.disconnect();
      n.removeEventListener('pointerover', over); n.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section className="cover is-intro" aria-label="Introduction" ref={cover}>
      <div className="cover-center">
      <h1 className="name" aria-label="Semira Yesufu" data-scramble="" ref={name} suppressHydrationWarning>
        <span className="mask swapbox"><span className="slide"><span className="word" style={{ ['--at' as string]: '100ms' }} aria-hidden="true">{nameHome[0]}</span></span></span>
        <span className="pic" aria-hidden="true">
          <span className="slot">
            {heroPhotos.map((src, i) => (
              <span key={src} className={`frame${i === 0 ? ' on' : ''}`}>
                <img src={src} alt="" width={704} height={640} loading={i === 0 ? 'eager' : 'lazy'} />
              </span>
            ))}
          </span>
        </span>
        <span className="mask swapbox"><span className="slide"><span className="word" style={{ ['--at' as string]: '220ms' }} aria-hidden="true">{nameHome[1]}</span></span></span>
      </h1>
        <WorkedWith />
      </div>
      <div className="cover-foot">
        <Lines className="lenses" instant>
          I bring three lenses to every business problem. A <span className="r-build">builder’s mindset</span> for turning ideas into working systems, a <span className="r-design">designer’s touch</span> for making complex experiences feel simple and seamless, and a <span className="r-strat">strategist’s sense</span> of what moves the business.
        </Lines>
        <a className="down" data-enter="" href="#work" aria-label="Scroll to my work">
          <svg viewBox="0 0 18 18"><path d="M9 2v14M3 10l6 6 6-6" /></svg>
        </a>
      </div>
    </section>
  );
}
