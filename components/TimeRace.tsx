'use client';
/* NYT: the same AI setup done two ways, racing side by side as you scroll.
   By hand, people gather context step by step, in every new session.
   With the Context Kit, the context loads at once and setup takes half the time.
   In the blue of the NYT card. Reduced motion shows the finished race. */
import { useEffect, useRef, useState } from 'react';

const STEPS = ['Find the sources', 'Check what’s current', 'Explain the terms', 'Share the history'];

const cards = [
  <>Have you ever used AI to draft a PRD, then spent more time <b>uploading files and rewriting prompts</b> than doing the work?</>,
  <>The responses come back <b>generic</b>. The AI doesn’t know the team, the project or the decisions already made.</>,
  <>Every new session started the same way. People found the right background, checked which sources were current and <b>re-explained project history</b>.</>,
  <>That led to my question. What if a team’s context could be <b>structured once and reused</b> across every AI workflow?</>,
  <>The Context Kit does that. It lives in Markdown on GitHub, and <b>every AI-enabled workflow draws on it</b>.</>,
];
const final = <>In pilots, teams spent <b>50% less time</b> gathering context for AI setup.</>;
const summary = 'AI responses come back generic when the AI doesn’t know the team, the project or the decisions already made. Every new session, people found the right background, checked which sources were current and re-explained project history. The Context Kit structures a team’s context once, in Markdown on GitHub, and every AI-enabled workflow draws on it. In pilots, teams spent 50% less time gathering context for AI setup.';

const clamp = (x: number) => Math.min(1, Math.max(0, x));

export default function TimeRace() {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return; }
    let raf = 0, last = -1;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const prog = clamp(-r.top / Math.max(1, r.height - innerHeight));
      if (Math.abs(prog - last) > 0.002 || (prog === 1 && last !== 1)) { last = prog; setP(prog); }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  /* the clock runs across most of the scroll; the kit finishes at the halfway mark */
  const c = clamp((p - 0.12) / 0.76);
  const hand = c, kit = clamp(c / 0.5);
  const handDone = hand >= 1, kitDone = kit >= 1;
  const active = cards.reduce<number>((a, _c, i) => (p + 0.12 >= i / cards.length ? i : a), 0);

  return (
    <div className="dg dg-race dg-brand-nyt" ref={wrap}>
      <p className="sr-only">{summary}</p>
      <div className="dg-stage" aria-hidden="true">
        <div className="dg-count">
          <b>{handDone ? '50%' : `${Math.round(c * 100)}%`}</b>
          <span>{handDone ? 'less time with the kit' : 'of the usual setup time'}</span>
        </div>
        <div className="tr-lanes">
          <div className="tr-lane tr-hand">
            <p className="tr-name">By hand</p>
            <div className="tr-track">
              <div className="tr-fill" style={{ transform: `scaleX(${hand})` }} />
              {STEPS.map((s, i) => {
                const at = (i + 1) / (STEPS.length + 1);
                const next = (i + 2) / (STEPS.length + 1);
                return <span key={s} className={`tr-step${hand >= at ? ' on' : ''}${hand >= at && hand < next ? ' cur' : ''}`} style={{ left: `${at * 100}%` }}><i /><em>{s}</em></span>;
              })}
            </div>
            <p className={`tr-end${handDone ? ' on' : ''}`}>{handDone ? 'Ready, at 100%' : 'Still gathering'}</p>
          </div>
          <div className="tr-lane tr-kit">
            <p className="tr-name">With the Context Kit</p>
            <div className="tr-track">
              <div className="tr-fill" style={{ transform: `scaleX(${kit * 0.5})` }} />
              <div className="tr-work" style={{ transform: `scaleX(${Math.max(0, c - 0.5) * 2})` }} />
              <span className={`tr-step${kit > 0.05 ? ' on cur' : ''}`} style={{ left: '8%' }}><i /><em>Load the kit</em></span>
              <span className={`tr-flag${kitDone ? ' on' : ''}`} style={{ left: '50%' }}>Ready, in half the time</span>
            </div>
            <p className={`tr-end${kitDone ? ' on' : ''}`}>{kitDone ? 'Already doing the work' : 'Loading'}</p>
          </div>
        </div>
        <div className="dg-axis">
          <span>Session starts</span>
          <div className="dg-track"><div className="dg-fill" style={{ transform: `scaleX(${p})` }} /></div>
          <span>By-hand setup done</span>
        </div>
        <p className="dg-note">Bars show relative time. The 50% saving comes from the pilots.</p>
      </div>
      <div className="dg-steps" aria-hidden="true">
        {cards.map((cd, i) => (
          <div key={i} className="dg-step"><p className={`dg-card${i === active ? ' on' : ''}`}>{cd}</p></div>
        ))}
        <div className="dg-step dg-end"><p className={`dg-card dg-final${p > 0.97 ? ' on' : ''}`}>{final}</p></div>
      </div>
    </div>
  );
}
