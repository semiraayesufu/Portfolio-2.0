'use client';
/* The cover: the name rises in, then its two words take turns in the role colours.
   Letters light up and play a note under the pointer. The photo frame cycles portraits. */
import { useEffect, useRef } from 'react';
import { heroPhotos, nameHome } from '@/lib/content';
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
    /* hovering the name plays the opening of Beethoven's Für Elise (1810, public domain), one bar at a time */
    const E5 = 659.26, Ds5 = 622.25, D5 = 587.33, C5 = 523.25, B4 = 493.88, A4 = 440, Gs4 = 415.3, E4 = 329.63, C4 = 261.63;
    const Am = { bass: 110, chord: [164.81, 220] }, E = { bass: 82.41, chord: [164.81, 207.65] };
    const SCORE = [
      { bass: 0, chord: [], melody: [[E5, 0, .5], [Ds5, .5, .5], [E5, 1, .5], [Ds5, 1.5, .5], [E5, 2, .5], [B4, 2.5, .5]] },
      { ...Am, melody: [[D5, 0, .5], [C5, .5, .5], [A4, 1, 2]] },
      { ...E, melody: [[C4, 0, .5], [E4, .5, .5], [A4, 1, .5], [B4, 1.5, 1.5]] },
      { ...Am, melody: [[E4, 0, .5], [Gs4, .5, .5], [B4, 1, .5], [C5, 1.5, 1.5]] },
      { bass: 0, chord: [], melody: [[E4, 0, .5], [E5, .5, .5], [Ds5, 1, .5], [E5, 1.5, .5], [Ds5, 2, .5], [E5, 2.5, .5]] },
      { ...Am, melody: [[B4, 0, .5], [D5, .5, .5], [C5, 1, .5], [A4, 1.5, 1.5]] },
    ] as { bass: number; chord: number[]; melody: [number, number, number][] }[];
    let inView = true;
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(c);
    const TINTS: [string, string][] = [
      [ROLE_C.Builder, 'inherit'],
      [ROLE_C.Builder, ROLE_C.Strategist],
      ['inherit', ROLE_C.Strategist],
      [ROLE_C.Designer, ROLE_C.Strategist],
      [ROLE_C.Designer, 'inherit'],
      ['inherit', 'inherit'],
    ];
    let step = -1;
    const next = () => {
      step = (step + 1) % TINTS.length;
      /* the name stays put and takes turns in the three role colours; the logo follows */
      const [a, b] = TINTS[step];
      const ws = [...n.querySelectorAll<HTMLElement>('.swapbox .word')];
      ws[0]?.style.setProperty('color', a); later(() => ws[1]?.style.setProperty('color', b), 140);
      document.documentElement.style.setProperty('--role-c', a === 'inherit' ? b : a);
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
    /* hovering the name plays the next bar of Für Elise */
    let barStep = 0, lastBar = 0;
    const hum = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!(e.target as HTMLElement).closest('.word, .pic')) return;
      const now = performance.now(); if (now - lastBar < 1700) return; lastBar = now;
      barRef.current(SCORE[barStep % SCORE.length]); barStep++;
    };
    n.addEventListener('pointerover', hum);
    /* phones have no hover, so tapping the name plays the next bar */
    let lastTap = 0;
    const tap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      if (!(e.target as HTMLElement).closest('.word, .pic')) return;
      const now = performance.now(); if (now - lastTap < 600) return; lastTap = now;
      barRef.current(SCORE[barStep % SCORE.length], true); barStep++;
    };
    n.addEventListener('pointerup', tap);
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
      n.removeEventListener('pointerover', over); n.removeEventListener('pointerover', hum); n.removeEventListener('pointerup', tap); n.removeEventListener('pointerleave', leave);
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
                <img src={src} alt={i === 0 ? 'Semira Yesufu in the studio' : 'Semira Yesufu seated on a wooden chair'} width={704} height={640} loading={i === 0 ? 'eager' : 'lazy'} />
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
        <dl className="hero-now">
          <div><dt>Credentials</dt><dd>MBA, Kelley School of Business (2027)</dd><dd>BSc Computer Science, Summa Cum Laude</dd></div>
          <div><dt>Focus</dt><dd>Product, Applied AI, Business Strategy and Operations</dd></div>
        </dl>
        <a className="down" data-enter="" href="#work" aria-label="Scroll to my work">
          <svg viewBox="0 0 18 18"><path d="M9 2v14M3 10l6 6 6-6" /></svg>
        </a>
      </div>
    </section>
  );
}
