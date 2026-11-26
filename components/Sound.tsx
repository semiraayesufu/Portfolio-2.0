'use client';
/* Soft Web Audio sounds (no files): clicks on links and buttons, and a plucked note per letter of the name.
   Browsers only allow sound after the visitor has clicked or tapped once. */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

type Ctx = { on: boolean; toggle: () => void; pluck: (freq: number) => void };
const SoundCtx = createContext<Ctx>({ on: true, toggle: () => {}, pluck: () => {} });
export const useSound = () => useContext(SoundCtx);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(true);
  const onRef = useRef(true);
  const ctx = useRef<AudioContext | null>(null);

  useEffect(() => {
    try { if (localStorage.getItem('sy-sound') === 'off') { setOn(false); onRef.current = false; } } catch {}
  }, []);

  const ac = useCallback(() => {
    if (!ctx.current) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!C) return null;
      ctx.current = new C();
    }
    if (ctx.current.state === 'suspended') ctx.current.resume();
    return ctx.current;
  }, []);

  const tone = useCallback((f1: number, f2: number, dur: number, vol: number, type: OscillatorType = 'sine', delay = 0) => {
    const c = ac(); if (!c) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }, [ac]);

  const pluck = useCallback((f: number) => {
    if (!onRef.current) return;
    const c = ctx.current; if (!c || c.state !== 'running') return;
    const t = c.currentTime, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o2.type = 'sine';
    o.frequency.setValueAtTime(f, t); o2.frequency.setValueAtTime(f * 2, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g); o2.connect(g); g.connect(c.destination);
    o.start(t); o2.start(t); o.stop(t + 0.35); o2.stop(t + 0.35);
  }, []);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      ac();
      const el = (e.target as HTMLElement).closest('a,button'); if (!el || !onRef.current || el.id === 'snd') return;
      if (el.matches('.tile, .build, .pn .next')) { tone(620, 760, 0.07, 0.04); tone(930, 1100, 0.08, 0.025, 'sine', 0.045); }
      else if (el.matches('.pn .prev, .brand')) tone(760, 560, 0.08, 0.035);
      else tone(1250, 950, 0.035, 0.03, 'triangle');
    };
    const key = () => ac();
    document.addEventListener('click', click, true);
    window.addEventListener('keydown', key, { once: true });
    return () => { document.removeEventListener('click', click, true); window.removeEventListener('keydown', key); };
  }, [ac, tone]);

  const toggle = useCallback(() => {
    setOn(v => {
      const n = !v; onRef.current = n;
      try { localStorage.setItem('sy-sound', n ? 'on' : 'off'); } catch {}
      if (n) tone(1250, 950, 0.035, 0.03, 'triangle');
      return n;
    });
  }, [tone]);

  return <SoundCtx.Provider value={{ on, toggle, pluck }}>{children}</SoundCtx.Provider>;
}
