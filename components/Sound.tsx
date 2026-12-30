'use client';
/* Soft Web Audio sounds (no files): a tick on hovering links and buttons, a plucked note per letter of the name, and a piano note as each hero word appears.
   Browsers only allow sound after the visitor has clicked or tapped once. */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type Bar = { bass: number; chord: number[]; melody: [number, number, number][] };
type Ctx = { on: boolean; toggle: () => void; pluck: (freq: number) => void; piano: (freq: number) => void; chord: (freqs: number[]) => void; bar: (b: Bar, tap?: boolean) => void };
const SoundCtx = createContext<Ctx>({ on: true, toggle: () => {}, pluck: () => {}, piano: () => {}, chord: () => {}, bar: () => {} });
export const useSound = () => useContext(SoundCtx);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(true);
  const onRef = useRef(true);
  const ctx = useRef<AudioContext | null>(null);

  useEffect(() => {
    /* sound starts on for every visit; the header toggle turns it off for that visit */
    try { localStorage.removeItem('sy-sound'); } catch {}
  }, []);

  const ac = useCallback(() => {
    if (ctx.current && ctx.current.state === 'closed') ctx.current = null;
    if (!ctx.current) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!C) return null;
      ctx.current = new C();
    }
    const c = ctx.current;
    /* Safari can leave the audio "interrupted" after a call or another tab plays sound */
    if (c.state !== 'running' && c.state !== 'closed') c.resume().catch(() => {});
    return c;
  }, []);

  const tone = useCallback((f1: number, f2: number, dur: number, vol: number, type: OscillatorType = 'sine', delay = 0) => {
    const c = ac(); if (!c) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  }, [ac]);

  /* letters stay silent; the hero music is the only sound */
  const pluck = useCallback((f: number) => { void f; }, []);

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
  const bar = useCallback((b: Bar, tap = false) => {
    if (!onRef.current) return;
    const c = tap ? ac() : ctx.current; if (!c) return;
    const play = () => {
      const beat = 0.62, t = c.currentTime + 0.03;
      if (b.bass) note(c, b.bass, t, 0.07, 2.2);
      b.chord.forEach((f, i) => note(c, f, t + beat + i * 0.012, 0.035, 1.6));
      b.melody.forEach(([f, at, len]) => note(c, f, t + at * beat, 0.1, Math.max(1.2, len * beat + 0.8)));
    };
    /* a tap on a phone wakes the audio first, then plays */
    if (c.state === 'running') play();
    else if (tap) c.resume().then(play).catch(() => {});
  }, [note, ac]);

  useEffect(() => {
    /* Browsers allow sound only after a click, tap or key press. Every one of those wakes the audio again,
       and once it is awake a silent note keeps it from drifting back to sleep, so the ticks stay steady. */
    let kept = false;
    const keepAlive = (c: AudioContext) => {
      if (kept || c.state !== 'running') return;
      kept = true;
      const o = c.createOscillator(), g = c.createGain();
      g.gain.value = 0; o.connect(g).connect(c.destination); o.start();
      /* a one-sample silent buffer is what finally unlocks audio on iPhones */
      const b = c.createBuffer(1, 1, 22050), src = c.createBufferSource(); src.buffer = b; src.connect(c.destination); src.start(0);
    };
    const unlock = () => {
      const c = ac(); if (!c) return;
      if (c.state === 'running') keepAlive(c);
      else c.resume().then(() => keepAlive(c)).catch(() => {});
    };
    const click = unlock;
    const key = unlock;
    const early = unlock;
    document.addEventListener('pointerdown', early, true);
    document.addEventListener('touchend', early, true);
    document.addEventListener('mousedown', early, true);
    /* some browsers let a site play sound straight away once a visitor has engaged with it before */
    try { const c0 = ac(); c0?.resume().catch(() => {}); } catch {}
    document.addEventListener('click', click, true);
    window.addEventListener('keydown', key, true);
    /* a soft tick when the mouse moves onto anything clickable, so visitors hear what they can press */
    let last: Element | null = null, at = 0;
    const hover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !onRef.current) return;
      const el = (e.target as Element | null)?.closest?.('a[href], button, [role="button"], [role="tab"], summary, label[for], select');
      if (!el || el === last) return;
      last = el;
      const now = performance.now(); if (now - at < 45) return; at = now;
      const c = ac(); if (!c) return;
      if (c.state === 'running') tone(2100, 1500, 0.028, 0.022, 'triangle');
      else c.resume().then(() => tone(2100, 1500, 0.028, 0.022, 'triangle')).catch(() => {});
    };
    /* phones have no hover, so a tap on anything clickable gives the same tick */
    const tap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || !onRef.current) return;
      const el = (e.target as Element | null)?.closest?.('a[href], button, [role="button"], [role="tab"], summary, label[for], select');
      if (!el) return;
      const c = ac(); if (!c) return;
      if (c.state === 'running') tone(2100, 1500, 0.028, 0.026, 'triangle');
      else c.resume().then(() => tone(2100, 1500, 0.028, 0.026, 'triangle')).catch(() => {});
    };
    document.addEventListener('pointerdown', tap, true);
    /* wake the audio again when the visitor comes back to the tab */
    const wake = () => { if (!document.hidden && ctx.current && ctx.current.state !== 'running') ctx.current.resume().catch(() => {}); };
    window.addEventListener('pageshow', wake);
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('focus', wake);
    const leave = (e: PointerEvent) => { if (last && !last.contains(e.relatedTarget as Node | null)) last = null; };
    document.addEventListener('pointerover', hover, true);
    document.addEventListener('pointerout', leave, true);
    return () => { document.removeEventListener('pointerdown', tap, true); document.removeEventListener('visibilitychange', wake); window.removeEventListener('focus', wake); window.removeEventListener('pageshow', wake); document.removeEventListener('pointerover', hover, true); document.removeEventListener('pointerout', leave, true); document.removeEventListener('click', click, true); document.removeEventListener('pointerdown', early, true); document.removeEventListener('touchend', early, true); window.removeEventListener('keydown', key, true); document.removeEventListener('mousedown', early, true); };
  }, [ac, tone]);

  const toggle = useCallback(() => {
    setOn(v => {
      const n = !v; onRef.current = n;
      if (n) tone(1250, 950, 0.035, 0.03, 'triangle');
      return n;
    });
  }, [tone]);

  return <SoundCtx.Provider value={{ on, toggle, pluck, piano, chord, bar }}>{children}</SoundCtx.Provider>;
}
