'use client';
/* Soft Web Audio sounds (no files): clicks on links and buttons, a plucked note per letter of the name, and a piano note as each hero word appears.
   Browsers only allow sound after the visitor has clicked or tapped once. */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type Bar = { bass: number; chord: number[]; melody: [number, number, number][] };
type Ctx = { on: boolean; toggle: () => void; pluck: (freq: number) => void; piano: (freq: number) => void; chord: (freqs: number[]) => void; bar: (b: Bar) => void };
const SoundCtx = createContext<Ctx>({ on: true, toggle: () => {}, pluck: () => {}, piano: () => {}, chord: () => {}, bar: () => {} });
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

  /* a warm piano voice with a little room echo, used for the hero's chords */
  const verb = useRef<AudioNode | null>(null);
  const room = useCallback((c: AudioContext) => {
    if (verb.current) return verb.current;
    const input = c.createGain(), d = c.createDelay(1), fb = c.createGain(), lp = c.createBiquadFilter(), wet = c.createGain();
    d.delayTime.value = 0.21; fb.gain.value = 0.32; lp.type = 'lowpass'; lp.frequency.value = 2200; wet.gain.value = 0.28;
    input.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(wet); wet.connect(c.destination);
    verb.current = input; return input;
  }, []);
  const note = useCallback((c: AudioContext, f: number, at: number, vol: number, len: number) => {
    const out = c.createGain(), lp = c.createBiquadFilter();
    out.gain.setValueAtTime(0.0001, at); out.gain.exponentialRampToValueAtTime(vol, at + 0.02); out.gain.exponentialRampToValueAtTime(0.0001, at + len);
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(f * 5, 6000), at); lp.frequency.exponentialRampToValueAtTime(Math.max(f * 1.5, 400), at + len * 0.8);
    out.connect(lp); lp.connect(c.destination); lp.connect(room(c));
    [[1, 1], [2, 0.32], [3, 0.1]].forEach(([h, a]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f * h * (h > 1 ? 1.002 : 1), at);
      g.gain.setValueAtTime(a, at); g.gain.exponentialRampToValueAtTime(0.0001, at + len / h);
      o.connect(g).connect(out); o.start(at); o.stop(at + len + 0.05);
    });
  }, [room]);
  /* a rolled chord: bass first, inner notes after, melody note last and a touch brighter */
  const chord = useCallback((freqs: number[]) => {
    if (!onRef.current) return;
    const c = ctx.current; if (!c || c.state !== 'running') return;
    const t = c.currentTime + 0.02, n = freqs.length;
    freqs.forEach((f, i) => {
      const top = i === n - 1;
      note(c, f, t + (top ? 0.2 : i * 0.055), top ? 0.05 : 0.026, top ? 2.4 : 2);
    });
  }, [note]);
  const piano = useCallback((f: number) => chord([f]), [chord]);
  /* one bar of a waltz: bass on beat one, the chord on beat two, melody notes as [freq, beat, beats long] */
  const bar = useCallback((b: Bar) => {
    if (!onRef.current) return;
    const c = ctx.current; if (!c || c.state !== 'running') return;
    const beat = 0.62, t = c.currentTime + 0.03;
    note(c, b.bass, t, 0.03, 2.2);
    b.chord.forEach((f, i) => note(c, f, t + beat + i * 0.012, 0.016, 1.6));
    b.melody.forEach(([f, at, len]) => note(c, f, t + at * beat, 0.045, Math.max(1.2, len * beat + 0.8)));
  }, [note]);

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

  return <SoundCtx.Provider value={{ on, toggle, pluck, piano, chord, bar }}>{children}</SoundCtx.Provider>;
}
