'use client';
import { noMotion } from '@/lib/motion';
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
  const { pluck } = useSound();
  const pluckRef = useRef(pluck); pluckRef.current = pluck;

  useEffect(() => {
    const c = cover.current!, n = name.current!;
    const reduce = noMotion();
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
      void ws; /* the words stay neutral now; single letters carry the colour */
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

    /* letters light up on their own, a few at a time, in the role colours */
    let sparkTimer: ReturnType<typeof setInterval> | undefined, phaseTimer: ReturnType<typeof setInterval> | undefined;
    /* the name runs in waves: a few seconds of colour, then a calm spell. (The photo now stays in colour.)
       the photo shows in colour too, then fades back to black and white. */
    let lit = false, hovering = false;
    const paint = () => n.classList.toggle('is-lit', lit || hovering);
    if (!reduce) later(() => {
      lit = true; paint();
      phaseTimer = setInterval(() => { lit = !lit; paint(); }, 3200);
      sparkTimer = setInterval(() => {
        if (!inView || document.hidden || !lit) return;
        const all = [...n.querySelectorAll<HTMLElement>('.ch:not([data-hit])')];
        for (let k = 0; k < 2 && all.length; k++) {
          const ch = all.splice(Math.floor(Math.random() * all.length), 1)[0];
          ch.dataset.hit = String(1 + Math.floor(Math.random() * 5));
          setTimeout(() => { if (ch !== prev) delete ch.dataset.hit; }, 1400 + Math.random() * 900);
        }
      }, 420);
    }, 2400);

    /* letters light up and play a note */
    let last = 0, prev: Element | null = null;
    const over = (e: PointerEvent) => {
      const ch = (e.target as HTMLElement).closest('.ch'); if (!ch || ch === prev) return; prev = ch;
      hovering = true; paint();
      (ch as HTMLElement).dataset.hit = String(1 + Math.floor(Math.random() * 5));
      const now = performance.now(); if (now - last < 45) return; last = now;
      const i = [...n.querySelectorAll('.ch')].indexOf(ch);
      pluckRef.current(NOTES[Math.max(0, i) % NOTES.length]);
    };
    const leave = () => { prev = null; hovering = false; paint(); n.querySelectorAll<HTMLElement>('.ch[data-hit]').forEach(x => delete x.dataset.hit); };
    n.addEventListener('pointerover', over); n.addEventListener('pointerleave', leave);

    /* photo frame: each portrait wipes up over the last */
    const frames = [...n.querySelectorAll<HTMLElement>('.slot .frame')];
    const slot = n.querySelector<HTMLElement>('.pic');
    let flip: ((e?: Event) => void) | undefined;
    if (frames.length > 1) {
      let i = 0, busy = false;
      const step = () => {
        if (busy) return; busy = true;
        const p = frames[i]; i = (i + 1) % frames.length; const q = frames[i];
        frames.forEach(f => f.classList.remove('top'));
        p.classList.add('under'); q.classList.remove('under'); q.classList.add('top', 'on');
        later(() => { p.classList.remove('on', 'under'); busy = false; }, reduce ? 50 : 700);
      };
      const start = () => { if (slotTimer) clearInterval(slotTimer); slotTimer = setInterval(step, 3000); };
      if (!reduce) later(start, 2200);
      /* hover on desktop, or a tap on a phone, flips to the next photo like a photo booth */
      flip = (e?: Event) => { if (e && e.type === 'pointerenter' && (e as PointerEvent).pointerType !== 'mouse') return; step(); if (!reduce) start(); };
      slot?.addEventListener('pointerenter', flip);
      slot?.addEventListener('click', flip);
    }

    return () => {
      if (flip) { slot?.removeEventListener('pointerenter', flip); slot?.removeEventListener('click', flip); } timers.forEach(clearTimeout); if (interval) clearInterval(interval); if (sparkTimer) clearInterval(sparkTimer); if (phaseTimer) clearInterval(phaseTimer); if (slotTimer) clearInterval(slotTimer);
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
            {heroPhotos.map(({ src, alt, keep }, i) => (
              <span key={src} className={`frame${i === 0 ? ' on' : ''}${keep ? ' keep' : ''}`}>
                <img src={src} alt={alt} width={704} height={640} loading={i === 0 ? 'eager' : 'lazy'} />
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
          I bring three lenses to every business problem. A <span className="r-build">builder’s mindset</span> for turning ideas into working systems, a <span className="r-design">designer’s touch</span> for making complex experiences feel seamless, and a <span className="r-strat">strategist’s sense</span> of what moves the business.
        </Lines>
        <dl className="hero-now">
          <div><dt>Foundation</dt><dd>MBA, Kelley School of Business (2027)</dd><dd>BSc Computer Science</dd></div>
          <div><dt>Focus</dt><dd>Applied AI | Product | Strategy &amp; Operations</dd></div>
        </dl>
        <a className="down" data-enter="" href="#work" aria-label="Scroll to my work">
          <svg viewBox="0 0 18 18"><path d="M9 2v14M3 10l6 6 6-6" /></svg>
        </a>
      </div>
    </section>
  );
}
