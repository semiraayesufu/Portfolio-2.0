'use client';
/* Scroll chapters for the case studies. A chart stays pinned while short cards scroll past it,
   and each card moves the chart one step. Every word and number arrives as data from the case,
   so a locked case keeps its content inside the sealed payload, never in this file. */
import { useEffect, useRef, useState } from 'react';

type Num = { label: string; value: number; show: string; sub?: string };
/* one scene of a units opener: the same squares either fill a grid (lit ones in colour, flat or tilted)
   or regroup into labelled stacks */
type Tone = 'a' | 'mute' | 'bad' | 'ghost';
export type Scene = { axis?: string; big?: string; tilt?: boolean; grid?: { lit: number; tone: Tone }; groups?: { label: string; value: string; parts: { n: number; tone: Tone }[] }[] };
/* one scene of a tracked opener: where the marker sits on the dotted axes, its tag and the chip under it */
export type Track = { axis?: string; x: number; z: number; tag: string; chip?: string; big?: string; gate?: { x: number; label: string }; sites?: number; orbit?: boolean; ghost?: boolean };
/* the big chart a scorecard question opens with, before it files into its row */
export type Viz =
  | { kind: 'shrink'; from: Num; to: Num; note: string }
  | { kind: 'drain'; label: string; from: string; to: string; v: number }
  | { kind: 'rerank'; items: { label: string; v: number; hit?: boolean }[]; note: string }
  | { kind: 'overrun'; limit: number; value: number; max: number; limitLabel: string; show: string }
  | { kind: 'seats'; n: number; label: string; end: string };
/* Heritage's road opener: every scene is a chart drawn as road */
export type RoadData = {
  problem: { ruts: string; cracks: string };
  unproven: { lane: string; note: string };
  life: { today: Num; better: Num; label: string };
  price: { cost: Num; items: Num[]; win: string; lose: string };
  ramp: { items: Num[]; label: string };
  gates: { items: Num[]; note: string };
};
export type ChapterData =
  | { kind: 'pass'; items: { label: string; line: string; value?: string }[]; verdict: string; sub: string }
  | { kind: 'scale'; claim: Num; rings: Num[] }
  | { kind: 'line'; points: Num[]; max: number; unit: string }
  | { kind: 'threshold'; limit: Num; bar: Num; max: number; overLabel: string }
  | { kind: 'bars'; line: Num; items: Num[]; max: number; win: string; lose: string }
  | { kind: 'tree'; start: Num; gate: string; yes: Num; then: Num; no: Num; yesLabel: string; noLabel: string }
  | { kind: 'stack'; segments: Num[]; total: string; totalLabel: string }
  | { kind: 'story'; panels: { kicker: string; value: string; line: string }[] }
  | { kind: 'squares'; claim: Num; ours: Num[]; ratio: string }
  | { kind: 'units'; n: number; scenes: Scene[] }
  | { kind: 'track'; scenes: Track[] }
  | { kind: 'road'; road: RoadData }
  | { kind: 'scorecard'; company?: { name: string; line: string; body: string; thesis: string; facts: string[] }; ask: string; rows: { q: string; they: string; we: string; tv: number; wv: number; verdict: string; worse?: boolean; viz?: Viz }[]; verdict: string; sub: string }
  | { kind: 'ramp'; years: string[]; series: { name: string; values: number[] }[]; reveal: number[]; unit: string };

/* static chapters show the finished chart with no scrolling; only a case's opener scrolls */
export type Chapter = { static?: boolean; tone: 'elevate' | 'heritage'; title: string; steps: string[]; summary: string; data: ChapterData };

/* **bold** in card copy */
const rich = (s: string) => s.split(/\*\*(.+?)\*\*/g).map((x, i) => (i % 2 ? <b key={i}>{x}</b> : x));

export default function ChapterStory({ c }: { c: Chapter }) {
  return c.static ? <ChapterStill c={c} /> : <ChapterScroll c={c} />;
}

function ChapterStill({ c }: { c: Chapter }) {
  return (
    <figure className={`chs chs-${c.tone} chs-still`} aria-label={c.title}>
      <p className="chap-t">{c.title}</p>
      <div className="chap-vis" tabIndex={0} role="region" aria-label={`${c.title} chart`}><Visual d={c.data} step={c.steps.length - 1} /></div>
      <p className="chs-hint" aria-hidden="true">Swipe the chart to see all of it →</p>
      <figcaption className="chs-cap">{c.summary}</figcaption>
    </figure>
  );
}

function ChapterScroll({ c }: { c: Chapter }) {
  const [step, setStep] = useState(0);
  const steps = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.i)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.current.forEach(s => s && io.observe(s));
    return () => io.disconnect();
  }, []);
  /* how far the reader is through the current card, from 0 to 1, for scenes that play in two beats */
  const [t, setT] = useState(0);
  useEffect(() => {
    if (c.data.kind !== 'scorecard') return;
    const f = () => {
      const el = steps.current[step]; if (!el) return;
      const r = el.getBoundingClientRect(), mid = innerHeight * 0.5;
      setT(Math.min(1, Math.max(0, (mid - r.top) / r.height)));
    };
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, [step, c.data.kind]);
  const units = c.data.kind === 'units' || c.data.kind === 'track';
  /* these scenes keep their caption inside the stage, under the chart, so nothing scrolls over it */
  const pinned = c.data.kind === 'scorecard' || c.data.kind === 'road';
  return (
    <figure className={`chs chs-${c.tone}${units ? ' chs-units' : ''}${pinned ? ' chs-pinned' : ''}${c.data.kind === 'road' || c.data.kind === 'scorecard' ? ' chs-road' : ''}${c.data.kind === 'scorecard' ? ' chs-ec' : ''}`} aria-label={c.title}>
      <p className="sr-only">{c.summary}</p>
      <div className="chap-stage" aria-hidden="true">
        <p className="chap-t">{c.title}</p>
        <div className="chap-vis"><Visual d={c.data} step={step} t={t} intro={c.steps[1]} /></div>
        {units
          ? <div className="chap-ruler">{c.steps.map((_, i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>
          : <div className="chap-prog"><span style={{ width: `${((step + 1) / c.steps.length) * 100}%` }} /></div>}
        {pinned && <div className="chap-pin">{c.steps.map((x, i) => <p key={i} className={i === step ? 'on' : ''}>{rich(x)}</p>)}</div>}
      </div>
      <div className="chap-steps" aria-hidden="true">
        {c.steps.map((s, i) => (
          <div key={i} className="chap-step" data-i={i} ref={el => { steps.current[i] = el; }}>
            <p className={`chap-card${i === step ? ' on' : ''}`}>{rich(s)}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

const W = 640, H = 380;

function Visual({ d, step, t = 1, intro = '' }: { d: ChapterData; step: number; t?: number; intro?: string }) {
  switch (d.kind) {
    case 'pass': return <Pass d={d} step={step} />;
    case 'scale': return <Scale d={d} step={step} />;
    case 'line': return <Line d={d} step={step} />;
    case 'threshold': return <Threshold d={d} step={step} />;
    case 'bars': return <Bars d={d} step={step} />;
    case 'tree': return <Tree d={d} step={step} />;
    case 'stack': return <Stack d={d} step={step} />;
    case 'ramp': return <Ramp d={d} step={step} />;
    case 'story': return <Story d={d} step={step} />;
    case 'units': return <Units d={d} step={step} />;
    case 'track': return <TrackScene d={d} step={step} />;
    case 'scorecard': return <Committee d={d} step={step} t={t} intro={intro} />;
    case 'road': return <Road r={d.road} step={step} />;
    case 'squares': return <Squares d={d} />;
  }
}

/* four reasons light up in turn, then the verdict lands */
function Pass({ d, step }: { d: Extract<ChapterData, { kind: 'pass' }>; step: number }) {
  const done = step >= d.items.length;
  return (
    <div className="cv-pass">
      <div className="cv-pass-grid">
        {d.items.map((it, i) => (
          <div key={it.label} className={`cv-pass-i${i <= step ? ' on' : ''}${i === step ? ' is-now' : ''}`}>
            {it.value ? <><em>{it.label}</em><b>{it.value}</b></> : <b>{it.label}</b>}<span>{it.line}</span>
          </div>
        ))}
      </div>
      <div className={`cv-stamp${done ? ' on' : ''}`}><b>{d.verdict}</b><span>{d.sub}</span></div>
    </div>
  );
}

/* the claim first, then our figure to scale inside it, then a zoom into ours */
function Scale({ d, step }: { d: Extract<ChapterData, { kind: 'scale' }>; step: number }) {
  const cx = W / 2, Rc = 170, cyc = H / 2;
  const r = (v: number) => Rc * Math.sqrt(v / d.claim.value);
  const rings = d.rings.map(x => ({ ...x, r: r(x.value) }));
  const base = cyc + Rc; // every circle sits on the claim circle's lowest point
  const zoom = step >= 2 ? (Rc * 0.95) / rings[0].r : 1;
  const fy = base - rings[0].r; // focus on our TAM
  const tf = step >= 2 ? `translate(${cx}px, ${cyc}px) scale(${zoom}) translate(${-cx}px, ${-fy}px)` : 'none';
  const tx = (y: number) => (step >= 2 ? cyc + (y - fy) * zoom : y);
  return (
    <div className="cv-wrap cv-wrap-scale">
      <svg viewBox={`0 0 ${W} ${H + 20}`} className="cv-svg">
        <g className="cv-zoom" style={{ transform: tf }}>
          <circle cx={cx} cy={cyc} r={Rc} className={`cv-claim${step >= 2 ? ' dim' : ''}`} />
          {rings.map((x, i) => (
            <circle key={x.label} cx={cx} cy={base - x.r} r={x.r} className={`cv-ring cv-ring-${i}${step >= Math.max(1, i + 2) ? ' on' : ''}`} />
          ))}
        </g>
      </svg>
      <div className={`cv-lab cv-lab-claim${step < 2 ? ' on' : ''}`} style={{ top: `${((cyc - Rc * 0.45) / (H + 20)) * 100}%` }}><b>{d.claim.show}</b><span>{d.claim.label}</span></div>
      {rings.map((x, i) => {
        const on = i === 0 ? step >= 1 : step >= i + 2;
        const top = step >= 2 ? tx(base - 2 * x.r) + (i === 2 ? 1.0 * x.r * zoom : 6) : base - 2 * x.r - 44;
        /* once zoomed, the two outer rings are labelled at the sides so their figures never collide */
        const side = step >= 2 && i < 2 ? (i === 0 ? ' at-l' : ' at-r') : '';
        return <div key={x.label} className={`cv-lab cv-lab-${i}${side}${on ? ' on' : ''}`} style={{ top: `${(top / (H + 20)) * 100}%` }}><b>{x.show}</b><span>{x.label}</span></div>;
      })}
    </div>
  );
}

/* a line draws itself point by point */
function Line({ d, step }: { d: Extract<ChapterData, { kind: 'line' }>; step: number }) {
  const L = 70, R = 30, T = 40, B = 50;
  const px = (i: number) => L + 30 + i * ((W - L - R - 60) / (d.points.length - 1));
  const py = (v: number) => T + (H - T - B) * (1 - v / d.max);
  const shown = Math.min(step, d.points.length - 1);
  const path = d.points.slice(0, shown + 1).map((p, i) => `${i ? 'L' : 'M'}${px(i)},${py(p.value)}`).join(' ');
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(f => f * d.max);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cv-svg">
      {ticks.map(t => <g key={t}><line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="cv-grid" /><text x={L - 10} y={py(t) + 5} className="cv-ax" textAnchor="end">{d.unit}{Math.round(t / 1000)}K</text></g>)}
      {d.points.map((p, i) => <text key={p.label} x={px(i)} y={H - 18} className="cv-ax" textAnchor="middle">{p.label}</text>)}
      <path d={`${path} L${px(shown)},${py(0)} L${px(0)},${py(0)} Z`} className="cv-area" />
      <path d={path} className="cv-line" />
      {d.points.map((p, i) => (
        <g key={p.label} className={`cv-pt${i <= shown ? ' on' : ''}`}>
          <circle cx={px(i)} cy={py(p.value)} r={i === shown ? 9 : 6} className={i === shown ? 'now' : ''} />
          <text x={px(i)} y={py(p.value) - 18} textAnchor="middle" className="cv-val">{p.show}</text>
        </g>
      ))}
    </svg>
  );
}

/* a bar grows to a limit, then past it */
function Threshold({ d, step }: { d: Extract<ChapterData, { kind: 'threshold' }>; step: number }) {
  const L = 20, R = 110, y = 170, h = 64;
  const sx = (v: number) => L + (W - L - R) * (v / d.max);
  const v = step === 0 ? 0 : step === 1 ? d.limit.value : d.bar.value;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cv-svg">
      <text x={L} y={y - 72} className="cv-cap">{d.bar.label}</text>
      <rect x={L} y={y} width={W - L - R} height={h} rx={6} className="cv-track" />
      <rect x={L} y={y} width={Math.max(0, sx(Math.min(v, d.limit.value)) - L)} height={h} rx={6} className="cv-fill" />
      <rect x={sx(d.limit.value)} y={y} width={Math.max(0, sx(v) - sx(d.limit.value))} height={h} className="cv-over" />
      <line x1={sx(d.limit.value)} x2={sx(d.limit.value)} y1={y - 12} y2={y + h + 40} className="cv-limit" />
      <text x={sx(d.limit.value)} y={y + h + 64} textAnchor="middle" className="cv-ax">{d.limit.show} {d.limit.label}</text>
      <text x={sx(v) + 12} y={y + h / 2 + 8} className={`cv-big${step >= 1 ? ' on' : ''}`}>{step >= 2 ? d.bar.show : step === 1 ? d.limit.show : ''}</text>
      <text x={(sx(d.limit.value) + sx(d.bar.value)) / 2} y={y - 22} textAnchor="middle" className={`cv-warn${step >= 2 ? ' on' : ''}`}>{d.overLabel}</text>
    </svg>
  );
}

/* one cost line, then a bar per result: above the line wins, below it loses */
function Bars({ d, step }: { d: Extract<ChapterData, { kind: 'bars' }>; step: number }) {
  const L = 20, R = 20, T = 40, B = 70, n = d.items.length;
  const bw = (W - L - R) / n;
  const py = (v: number) => T + (H - T - B) * (1 - v / d.max);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cv-svg">
      {d.items.map((it, i) => {
        const on = step >= i + 1, ok = it.value > d.line.value;
        const x = L + i * bw + bw * 0.2, w = bw * 0.6;
        return (
          <g key={it.label} className={`cv-bar${on ? ' on' : ''}${ok ? ' win' : ' lose'}`}>
            <rect x={x} y={on ? py(it.value) : py(0)} width={w} height={on ? py(0) - py(it.value) : 0} rx={4} />
            <text x={x + w / 2} y={(on ? py(it.value) : py(0)) - 10} textAnchor="middle" className="cv-val">{on ? it.show : ''}</text>
            <text x={x + w / 2} y={H - B + 26} textAnchor="middle" className="cv-ax">{it.label}</text>
            <text x={x + w / 2} y={H - B + 48} textAnchor="middle" className={`cv-tag${on ? ' on' : ''}`}>{on ? (ok ? d.win : d.lose) : ''}</text>
          </g>
        );
      })}
      <line x1={L} x2={W - R} y1={py(d.line.value)} y2={py(d.line.value)} className="cv-limit" />
      <text x={L} y={py(d.line.value) - 10} className="cv-ax">{d.line.label}, {d.line.show}</text>
    </svg>
  );
}

/* the staged decision: research, a gate, then pilot and licence, or pass */
function Tree({ d, step }: { d: Extract<ChapterData, { kind: 'tree' }>; step: number }) {
  const box = (x: number, y: number, n: Num, on: boolean, cls: string) => (
    <g className={`cv-node ${cls}${on ? ' on' : ''}`}>
      <rect x={x} y={y} width={150} height={92} rx={8} />
      <text x={x + 14} y={y + 30} className="cv-node-t">{n.label}</text>
      <text x={x + 14} y={y + 56} className="cv-node-v">{n.show}</text>
      {n.sub && <text x={x + 14} y={y + 78} className="cv-node-s">{n.sub}</text>}
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cv-svg">
      <path d="M160,190 L196,190" className={`cv-edge${step >= 1 ? ' on' : ''}`} />
      <path d="M236,160 L236,92 L284,92" className={`cv-edge yes${step >= 2 ? ' on' : ''}`} />
      <path d="M434,92 L476,92" className={`cv-edge yes${step >= 3 ? ' on' : ''}`} />
      <path d="M236,220 L236,288 L284,288" className={`cv-edge no${step >= 4 ? ' on' : ''}`} />
      {box(10, 144, d.start, true, 'start')}
      <g className={`cv-gate${step >= 1 ? ' on' : ''}`}><rect x={208} y={162} width={56} height={56} transform="rotate(45 236 190)" /><text x={236} y={196} textAnchor="middle">{d.gate}</text></g>
      <text x={226} y={112} textAnchor="end" className={`cv-cond yes${step >= 2 ? ' on' : ''}`}>{d.yesLabel}</text>
      <text x={226} y={280} textAnchor="end" className={`cv-cond no${step >= 4 ? ' on' : ''}`}>{d.noLabel}</text>
      {box(284, 46, d.yes, step >= 2, 'yes')}
      {box(476, 46, d.then, step >= 3, 'yes')}
      {box(284, 242, d.no, step >= 4, 'no')}
    </svg>
  );
}

/* the money going in, block by block, with a running total */
function Stack({ d, step }: { d: Extract<ChapterData, { kind: 'stack' }>; step: number }) {
  const total = d.segments.reduce((a, s) => a + s.value, 0);
  const T = 30, B = 40, x = 120, w = 150, hh = H - T - B;
  let acc = 0;
  const run = d.segments.slice(0, step + 1).reduce((a, s) => a + s.value, 0);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cv-svg">
      <rect x={x} y={T} width={w} height={hh} rx={8} className="cv-track" />
      {d.segments.map((s, i) => {
        const h = hh * (s.value / total), y = T + hh - (acc + s.value) / total * hh; acc += s.value;
        const on = i <= step;
        return (
          <g key={s.label} className={`cv-seg cv-seg-${i}${on ? ' on' : ''}`}>
            <rect x={x} y={on ? y : T + hh} width={w} height={on ? h : 0} />
            <line x1={x + w + 8} x2={x + w + 34} y1={y + h / 2} y2={y + h / 2} className="cv-tick" />
            <text x={x + w + 42} y={y + h / 2 - 2} className="cv-node-t">{s.label}</text>
            <text x={x + w + 42} y={y + h / 2 + 22} className="cv-node-v">{s.show}{s.sub ? `, ${s.sub}` : ''}</text>
          </g>
        );
      })}
      <text x={x + w / 2} y={T - 8} textAnchor="middle" className="cv-ax">{step >= d.segments.length - 1 ? `${d.totalLabel}, ${d.total}` : `$${Math.round(run * 1000)}k so far`}</text>
    </svg>
  );
}

/* revenue builds year by year */
function Ramp({ d, step }: { d: Extract<ChapterData, { kind: 'ramp' }>; step: number }) {
  const L = 20, R = 20, T = 72, B = 46, n = d.years.length, k = d.series.length;
  const max = Math.max(...d.series.flatMap(s => s.values));
  const cw = (W - L - R) / n, bw = (cw * 0.7) / k;
  const upto = d.reveal[Math.min(step, d.reveal.length - 1)];
  const py = (v: number) => T + (H - T - B) * (1 - v / max);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cv-svg">
      <line x1={L} x2={W - R} y1={py(0)} y2={py(0)} className="cv-grid" />
      {d.years.map((y, i) => (
        <g key={y}>
          {d.series.map((s, j) => {
            const on = i <= upto, v = s.values[i];
            const x = L + i * cw + cw * 0.15 + j * bw;
            return (
              <g key={s.name} className={`cv-rb cv-rb-${j}${on ? ' on' : ''}`}>
                <rect x={x} y={on ? py(v) : py(0)} width={bw - 2} height={on ? py(0) - py(v) : 0} rx={2} />
                {on && v > 0 && j === 0 && <text x={x + bw / 2} y={py(v) - 8} textAnchor="middle" className="cv-val sm">{d.unit}{v}M</text>}
              </g>
            );
          })}
          <text x={L + i * cw + cw / 2} y={H - 18} textAnchor="middle" className="cv-ax">Year {y}</text>
        </g>
      ))}
      <g className="cv-key">{d.series.map((s, j) => <g key={s.name} transform={`translate(${L + j * 200},10)`}><rect width={12} height={12} rx={3} className={`cv-rb-k cv-rb-${j}`} /><text x={18} y={11} className="cv-ax">{s.name}</text></g>)}</g>
    </svg>
  );
}

/* the opener: one scene per card, each with its context, the figure and what it means */
function Story({ d, step }: { d: Extract<ChapterData, { kind: 'story' }>; step: number }) {
  const last = d.panels.length - 1;
  return (
    <div className="cv-story">
      <div className="cv-story-track">
        {d.panels.map((p, i) => (
          <div key={i} className={`cv-story-p${i === Math.min(step, last) ? ' on' : ''}${i < step ? ' past' : ''}${i === last ? ' end' : ''}`}>
            <em>{p.kicker}</em><b>{p.value}</b><span>{p.line}</span>
          </div>
        ))}
      </div>
      <ol className="cv-story-idx">
        {d.panels.map((p, i) => <li key={i} className={i <= step ? 'on' : ''}>{p.kicker}</li>)}
      </ol>
    </div>
  );
}

/* the claim as one square, ours drawn to the same scale in its corner */
function Squares({ d }: { d: Extract<ChapterData, { kind: 'squares' }> }) {
  const S = 340, x0 = 20, y0 = 20;
  const side = (v: number) => S * Math.sqrt(v / d.claim.value);
  return (
    <svg viewBox={`0 0 ${W} ${S + 40}`} className="cv-svg">
      <rect x={x0} y={y0} width={S} height={S} className="cv-sq-claim" />
      <text x={x0 + 18} y={y0 + 34} className="cv-sq-k">{d.claim.label}</text>
      <text x={x0 + 18} y={y0 + 78} className="cv-sq-v">{d.claim.show}</text>
      {d.ours.map((o, i) => {
        const a = side(o.value);
        return <rect key={o.label} x={x0} y={y0 + S - a} width={a} height={a} className={`cv-sq cv-sq-${i}`} />;
      })}
      {d.ours.map((o, i) => {
        const a = side(o.value), ty = y0 + S - 96 + i * 44 - 40;
        return (
          <g key={o.label} className="cv-sq-lab">
            <path d={`M${x0 + a},${y0 + S - a + 6} L${x0 + a + 14},${y0 + S - a + 6} L${S + 70},${ty + 30}`} className="cv-tick" />
            <text x={S + 78} y={ty + 26} className="cv-sq-ov">{o.show}</text>
            <text x={S + 78 + 96} y={ty + 26} className="cv-ax">{o.label}</text>
          </g>
        );
      })}
      <text x={S + 78} y={y0 + 40} className="cv-cap">{d.ratio}</text>
    </svg>
  );
}

/* after visualrambling.space: one set of squares that morphs scene to scene, so the reader
   watches the same material become each new figure */
const UW = 640, UH = 360, CELL = 13, GAP = 3;
function Units({ d, step }: { d: Extract<ChapterData, { kind: 'units' }>; step: number }) {
  const sc = d.scenes[Math.min(step, d.scenes.length - 1)];
  const P = CELL + GAP;
  type C = { x: number; y: number; tone: Tone; on: boolean };
  const cells: C[] = [];
  const labels: { x: number; top: number; base: number; label: string; value: string }[] = [];
  if (sc.groups) {
    const most = Math.max(...sc.groups.map(g => g.parts.reduce((a, x) => a + x.n, 0)));
    const w = most > 100 ? 9 : 6, gw = w * P, gap = 34;
    const total = sc.groups.length * gw + (sc.groups.length - 1) * gap;
    const x0 = (UW - total) / 2, base = UH - 56;
    sc.groups.forEach((g, gi) => {
      const gx = x0 + gi * (gw + gap);
      let k = 0;
      g.parts.forEach(pt => { for (let j = 0; j < pt.n; j++, k++) cells.push({ x: gx + (k % w) * P, y: base - (Math.floor(k / w) + 1) * P, tone: pt.tone, on: true }); });
      labels.push({ x: gx + gw / 2, top: base - Math.ceil(k / w) * P, base, label: g.label, value: g.value });
    });
  } else {
    const cols = 24, rows = Math.ceil(d.n / cols), x0 = (UW - cols * P) / 2, y0 = (UH - rows * P) / 2;
    for (let i = 0; i < d.n; i++) {
      const on = !!sc.grid && i < sc.grid.lit;
      cells.push({ x: x0 + (i % cols) * P, y: y0 + Math.floor(i / cols) * P, tone: on ? sc.grid!.tone : 'ghost', on: true });
    }
  }
  /* squares a scene does not use gather in the middle and fade out */
  while (cells.length < d.n) cells.push({ x: UW / 2, y: UH / 2, tone: 'ghost', on: false });
  return (
    <div className="cu">
      <div className={`cu-plane${sc.tilt ? ' tilt' : ''}`}>
        {cells.map((c, i) => (
          <i key={i} className={`cu-c t-${c.tone}${c.on ? '' : ' off'}`}
            style={{ left: `${(c.x / UW) * 100}%`, top: `${(c.y / UH) * 100}%`, transitionDelay: `${(i % 60) * 6}ms` }} />
        ))}
      </div>
      {labels.map(l => (
        <div key={l.label} className="cu-lab" style={{ left: `${(l.x / UW) * 100}%`, top: `${(l.base / UH) * 100}%` }}>{l.label}</div>
      ))}
      {labels.map(l => (
        <div key={l.label + 'v'} className="cu-val" style={{ left: `${(l.x / UW) * 100}%`, top: `${(l.top / UH) * 100}%` }}>{l.value}</div>
      ))}
      {d.scenes.map((x, i) => x.axis && <p key={i} className={`cu-axis${i === step ? ' on' : ''}`}>{x.axis}</p>)}
    </div>
  );
}

/* after visualrambling.space's "Moving objects in 3D": one object travels dotted axes,
   a tag carries its value and a chip under it says what the move means */
function TrackScene({ d, step }: { d: Extract<ChapterData, { kind: 'track' }>; step: number }) {
  const i = Math.min(step, d.scenes.length - 1), sc = d.scenes[i];
  const O = { x: 300, y: 262 }, SX = 20, SZ = 22, c30 = Math.cos(Math.PI / 6), s30 = 0.5;
  /* time runs to the back right, value runs up */
  const pt = (x: number, z: number) => ({ x: O.x + x * SX * c30, y: O.y - x * SX * s30 - z * SZ });
  const at = pt(sc.x, sc.z);
  const trail = d.scenes.slice(0, i + 1).map(t => pt(t.x, t.z));
  const peak = d.scenes.slice(0, i + 1).filter(t => t.ghost).map(t => pt(t.x, t.z));
  const cube = (k: number) => `M0,${-k} L${k * c30},${-k / 2} L0,0 L${-k * c30},${-k / 2} Z`;
  const side = (k: number, dir: 1 | -1) => `M0,0 L${dir * k * c30},${-k / 2} L${dir * k * c30},${k / 2} L0,${k} Z`;
  return (
    <div className="trk">
      <svg viewBox="0 0 640 360" className="cv-svg">
        <line x1={O.x} y1={O.y + 60} x2={O.x} y2={14} className="trk-axis" />
        <text x={O.x - 10} y={24} textAnchor="end" className="trk-ax-t">Market size ↑</text>
        <text x={pt(4, 0).x} y={pt(4, 0).y + 30} textAnchor="middle" className="trk-ax-t">Months →</text>
        {i >= 1 && <g className="trk-tick"><line x1={O.x - 6} x2={O.x + 6} y1={pt(0, 10).y} y2={pt(0, 10).y} /><text x={O.x - 12} y={pt(0, 10).y + 4} textAnchor="end">$17.8B pitched</text></g>}
        {i >= 2 && <g className="trk-tick"><line x1={O.x - 6} x2={O.x + 6} y1={pt(0, 0.46).y} y2={pt(0, 0.46).y} /><text x={O.x - 12} y={pt(0, 0.46).y + 4} textAnchor="end">$820M real</text></g>}
        <line x1={pt(-2, 0).x} y1={pt(-2, 0).y} x2={pt(14, 0).x} y2={pt(14, 0).y} className="trk-axis" />
        
        {sc.gate && (() => { const g = pt(sc.gate.x, 0); return <g className="trk-gate"><line x1={g.x} y1={g.y + 16} x2={g.x} y2={g.y - 70} /><text x={g.x} y={g.y - 80} textAnchor="middle">{sc.gate.label}</text></g>; })()}
        {peak.map((p, k) => <g key={k} className="trk-ghost" style={{ transform: `translate(${p.x}px,${p.y}px)` }}><path d={cube(14)} /><path d={side(14, -1)} /><path d={side(14, 1)} /></g>)}
        <polyline points={trail.map(p => `${p.x},${p.y}`).join(' ')} className="trk-trail" />
        {sc.orbit && <ellipse cx={at.x} cy={at.y} rx={70} ry={30} className="trk-orbit" />}
        {Array.from({ length: sc.sites ?? 0 }).map((_, k) => { const p = pt(sc.x - 2.4 - k * 1.8, 0); p.y += 26; return <g key={k} className="trk-site" style={{ transform: `translate(${p.x}px,${p.y}px)` }}><path d={cube(8)} /><path d={side(8, -1)} /><path d={side(8, 1)} /></g>; })}
        {(sc.sites ?? 0) > 0 && (() => { const p = pt(sc.x - 3.3, 0); return <text x={p.x} y={p.y + 58} textAnchor="middle" className="trk-ax-t">Pilot sites</text>; })()}
        <g className="trk-obj" style={{ transform: `translate(${at.x}px,${at.y}px)` }}>
          <path d={cube(16)} className="top" /><path d={side(16, -1)} className="l" /><path d={side(16, 1)} className="r" />
          <g transform="translate(14,-40)"><rect width={Math.max(46, sc.tag.length * 9.5 + 16)} height={26} className="trk-tag" /><text x={8} y={18} className="trk-tag-t">{sc.tag}</text></g>
        </g>
      </svg>
      {d.scenes.map((x, k) => x.axis && <p key={k} className={`cu-axis${k === i ? ' on' : ''}`}>{x.axis}</p>)}
    </div>
  );
}

/* Elevate's opener: an investment committee works through the pitch one question at a time.
   Each question gets the full stage and plays in two beats as the reader scrolls through its card:
   first what the founders pitched, then what we found, stamped with a verdict. The last scene is the scorecard and the call. */
function Committee({ d, step, t, intro }: { d: Extract<ChapterData, { kind: 'scorecard' }>; step: number; t: number; intro: string }) {
  const beat = t > 0.38;
  const m = d.ask.match(/(\$[\d.]+[MBK])\s*(.*)$/);
  const askBig = m ? m[1] : d.ask, askSub = m ? m[2] : '';
  const o = d.company ? 1 : 0;
  const final = d.rows.length + 1 + o;
  const cls = (i: number) => `ec-s${step === i ? ' on' : ''}${step === i && beat ? ' b2' : ''}${step > i ? ' past' : ''}`;
  return (
    <div className="ec">
      {d.company && (
        <section className={`${cls(0)} ec-co`}>
          <div className="ec-cotext">
            <p className="ec-cap">The company</p>
            <p className="ec-coname">{d.company.name}</p>
            <p className="ec-coline">{d.company.line}</p>
            <p className="ec-cobody">{d.company.body}</p>
            <ul className="ec-facts">{d.company.facts.map(f => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="ec-coart">
            <Device />
            <blockquote className="ec-thesis"><span>The founders’ bet</span>{d.company.thesis}</blockquote>
          </div>
        </section>
      )}
      <section className={cls(o)}>
        <p className="ec-intro">{rich(intro)}</p>
        <div className="ec-ask">
          <p className="ec-cap">{d.ask.split(':')[0]}</p>
          <p className="ec-askbig">{askBig}</p>
          <p className="ec-asksub">{askSub}</p>
        </div>
      </section>
      {d.rows.map((r, i) => (
        <section key={r.q} className={cls(i + 1 + o)}>
          <div className="ec-head">
            <p className="ec-n">Question {i + 1} of {d.rows.length}</p>
            <p className="ec-q">{r.q}</p>
          </div>
          <div className="ec-body">{r.viz && <Scene v={r.viz} they={r.they} />}</div>
        </section>
      ))}
      <section className={`${cls(final)} ec-final`}>
        <p className="ec-cap">{d.ask}</p>
        <div className="ec-table">
          {d.rows.map((r, i) => (
            <div key={r.q} className="ec-row" style={{ ['--i' as string]: i }}>
              <span className="ec-rq">{r.q}</span>
              <span className="ec-rthey">{r.they}</span>
              <span className="ec-rwe">{r.we}</span>
            </div>
          ))}
        </div>
        <div className="ec-call"><b>{d.verdict}</b><span>{d.sub}</span></div>
      </section>
    </div>
  );
}

/* a handheld therapy tool sending a live force trace, drawn for the company scene */
const Device = () => (
  <svg className="ec-dev" viewBox="0 0 420 220" aria-hidden="true">
    <rect x="14" y="20" width="392" height="180" rx="16" className="dv-screen" />
    <text x="34" y="48" className="dv-lab">Force, live</text>
    <path className="dv-grid" d="M34 150H386M34 110H386M34 70H386" />
    <path className="dv-line" pathLength={1} d="M34 150 C60 150 70 96 96 96 S130 140 150 128 S184 70 210 74 S246 132 268 120 S300 62 326 66 S360 118 386 104" />
    <circle className="dv-dot" cx="386" cy="104" r="5" />
  </svg>
);

const Clinic = () => <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 42V18l18-11 18 11v24z" /><path d="M24 20v12M18 26h12" /></svg>;

function Scene({ v, they }: { v: Viz; they: string }) {
  switch (v.kind) {
    case 'shrink': {
      const k = Math.sqrt(v.to.value / v.from.value);
      return (
        <div className="es es-shrink">
          <div className="es-box" style={{ ['--k' as string]: k }}>
            <i className="es-grid" />
            <div className="es-from"><span>{v.from.label}</span><b>{v.from.show}</b></div>
            <i className="es-sq" />
          </div>
          <div className="es-found"><span>Found, {v.to.label.toLowerCase()}</span><b>{v.to.show}</b><em>{v.note}</em></div>
        </div>
      );
    }
    case 'drain': return (
      <div className="es es-drain">
        <p className="ec-cap">{v.label}</p>
        <div className="es-bar"><i style={{ ['--w' as string]: `${v.v}%` }} /><span className="es-was">{v.from}</span></div>
        <div className="es-split"><p><b>{v.to}</b><span>Software</span></p><p className="rest"><b>{Math.round((100 - v.v) * 10) / 10}%</b><span>The device</span></p></div>
      </div>
    );
    case 'rerank': {
      const order = [...v.items].sort((a, b) => b.v - a.v);
      return (
        <div className="es es-rank">
          <p className="ec-cap es-pitch">Pitched as {they.toLowerCase()}</p>
          <div className="es-rows">
            {v.items.map((it, i) => (
              <div key={it.label} className={`es-r${it.hit ? ' hit' : ''}`} style={{ ['--from' as string]: i, ['--to' as string]: order.indexOf(it) }}>
                <span className="es-rl">{it.label}</span>
                <span className="es-rt"><i style={{ ['--w' as string]: `${it.v}%` }} /></span>
              </div>
            ))}
          </div>
          <p className="es-note">{v.note}</p>
        </div>
      );
    }
    case 'overrun': {
      const pc = (x: number) => `${(x / v.max) * 100}%`;
      const ticks = Array.from({ length: Math.floor(v.max / 12) + 1 }, (_, i) => i * 12);
      return (
        <div className="es es-over">
          <div className="es-track">
            <i className="ok" style={{ width: pc(v.limit) }} />
            <i className="over" style={{ left: pc(v.limit), ['--w' as string]: pc(v.value - v.limit) }} />
            <span className="es-limit" style={{ left: pc(v.limit) }}><em>{v.limitLabel}</em></span>
          </div>
          <div className="es-ticks">{ticks.map(x => <span key={x} style={{ left: pc(x) }}>{x}</span>)}<span className="es-unit">months</span></div>
          <p className="es-big bad">{v.show}</p>
        </div>
      );
    }
    case 'seats': return (
      <div className="es es-seats">
        <p className="ec-cap">{v.label}</p>
        <div className="es-clinics">{Array.from({ length: v.n }).map((_, i) => <span key={i} style={{ ['--i' as string]: i }}><Clinic /></span>)}</div>
        <p className="es-big bad">{v.end}</p>
      </div>
    );
  }
}

/* a road seen in perspective, then strips of road as bars, then checkpoints on one road */
function Road({ r, step }: { r: RoadData; step: number }) {
  const on = (i: number) => `rd-s${step === i ? ' on' : ''}`;
  const strip = (x: number, y: number, w: number, h: number, cls = '') => (
    <g className={`rd-strip ${cls}`}>
      <rect x={x} y={y} width={w} height={h} rx={3} className="rd-tar" style={{ ['--w' as string]: `${w}px` }} />
      <line x1={x + 8} x2={x + w - 8} y1={y + h / 2} y2={y + h / 2} className="rd-dash" />
    </g>
  );
  const lifeMax = r.life.better.value * 1.08, LW = 400;
  const rampMax = Math.max(...r.ramp.items.map(x => x.value));
  const pMax = Math.max(...r.price.items.map(x => x.value)) * 1.1, PH = 220, py = (v: number) => 300 - (v / pMax) * PH;
  return (
    <div className="rd">
      <svg viewBox="0 0 640 360" className="cv-svg">
        {/* 0 and 1: the road in perspective */}
        <g className={`rd-s rd-persp${step <= 1 ? ' on' : ''}`}>
          <path d="M250,40 L390,40 L600,340 L40,340 Z" className="rd-surface" />
          {[0, 1, 2, 3, 4, 5].map(i => { const y0 = 52 + i * 48, y1 = y0 + 24; const xa = 320, w0 = 1 + (y0 - 40) / 300 * 4, w1 = 1 + (y1 - 40) / 300 * 4; return <path key={i} d={`M${xa - w0},${y0} L${xa + w0},${y0} L${xa + w1},${y1} L${xa - w1},${y1} Z`} className="rd-centre" />; })}
          <g className={`rd-flaws${step === 0 ? ' on' : ''}`}>
            <path d="M200,330 C215,250 245,150 270,60" className="rd-rut" /><path d="M150,330 C170,250 225,150 258,60" className="rd-rut" />
            <path d="M420,300 l14,-10 l-6,-12 l16,-8 l-4,-14 l14,-6" className="rd-crack" /><path d="M470,240 l10,-8 l-2,-12 l12,-6" className="rd-crack" />
            <text x={12} y={116} className="rd-lab">{r.problem.ruts}</text>
            <text x={628} y={116} textAnchor="end" className="rd-lab">{r.problem.cracks}</text>
          </g>
          <g className={`rd-lane${step === 1 ? ' on' : ''}`}>
            <path d="M322,40 L390,40 L600,340 L322,340 Z" className="rd-ghost" />
            <text x={628} y={100} textAnchor="end" className="rd-lab y">{r.unproven.lane}</text>
            <text x={628} y={128} textAnchor="end" className="rd-sub">{r.unproven.note}</text>
          </g>
        </g>
        {/* 2: road life, as two strips of road */}
        <g className={on(2)}>
          <text x={60} y={92} className="rd-cap">{r.life.label}</text>
          <text x={60} y={140} className="rd-lab">{r.life.today.label}</text>
          {strip(60, 150, (r.life.today.value / lifeMax) * LW, 34, 'grey')}
          <text x={60 + (r.life.today.value / lifeMax) * LW + 10} y={173} className="rd-val">{r.life.today.show}</text>
          <text x={60} y={232} className="rd-lab">{r.life.better.label}</text>
          {strip(60, 242, (r.life.better.value / lifeMax) * LW, 34, 'gold')}
          <text x={60 + (r.life.better.value / lifeMax) * LW + 10} y={265} className="rd-val y">{r.life.better.show}</text>
          <line x1={60 + (r.life.today.value / lifeMax) * LW} x2={60 + (r.life.today.value / lifeMax) * LW} y1={140} y2={290} className="rd-marker" />
        </g>
        {/* 3: price per ton against the polymer cost */}
        <g className={on(3)}>
          <line x1={40} x2={600} y1={py(r.price.cost.value)} y2={py(r.price.cost.value)} className="rd-cost" />
          <text x={40} y={py(r.price.cost.value) - 34} className="rd-lab">{r.price.cost.label}</text><text x={40} y={py(r.price.cost.value) - 10} className="rd-lab">{r.price.cost.show}</text>
          {r.price.items.map((it, i) => { const x = 220 + i * 140, ok = it.value > r.price.cost.value; return (
            <g key={it.label} className={`rd-col ${ok ? 'win' : 'lose'}`} style={{ ['--d' as string]: `${i * 0.18}s` }}>
              <rect x={x} y={py(it.value)} width={80} height={300 - py(it.value)} rx={3} style={{ transformOrigin: `0 300px` }} />
              <text x={x + 40} y={Math.min(py(it.value), py(r.price.cost.value)) - 10} textAnchor="middle" className="rd-val">{it.show}</text>
              <text x={x + 40} y={322} textAnchor="middle" className="rd-lab">{it.label}</text>
              <text x={x + 40} y={342} textAnchor="middle" className={`rd-tag ${ok ? 'y' : 'r'}`}>{ok ? r.price.win : r.price.lose}</text>
            </g>); })}
        </g>
        {/* 4: revenue, one strip of road per year */}
        <g className={on(4)}>
          <text x={60} y={42} className="rd-cap">{r.ramp.label}</text>
          {r.ramp.items.map((it, i) => { const y = 62 + i * 56, w = Math.max(18, (it.value / rampMax) * 370); return (
            <g key={it.label} className="rd-yr" style={{ ['--d' as string]: `${i * 0.15}s` }}>
              <text x={60} y={y + 24} className="rd-lab">{it.label}</text>
              {strip(140, y, w, 32, 'gold')}
              <text x={140 + w + 10} y={y + 22} className="rd-val">{it.show}</text>
            </g>); })}
        </g>
        {/* 5: three checkpoints on one road */}
        <g className={on(5)}>
          <rect x={30} y={210} width={580} height={46} rx={4} className="rd-tar-flat" />
          <line x1={40} x2={600} y1={233} y2={233} className="rd-dash" />
          {r.gates.items.map((g, i) => { const x = 120 + i * 190, open = i === 0; return (
            <g key={g.label} className={`rd-gate${open ? ' open' : ''}`}>
              <rect x={x - 5} y={150} width={10} height={60} className="rd-post" />
              <rect x={x} y={150} width={100} height={9} rx={2} className="rd-arm" style={{ transformOrigin: `${x}px 154px` }} />
              <text x={x} y={284} textAnchor="middle" className="rd-lab">{g.label}</text>
              <text x={x} y={310} textAnchor="middle" className="rd-val">{g.show}</text>
              {g.sub && <text x={x} y={332} textAnchor="middle" className="rd-sub">{g.sub}</text>}
            </g>); })}
          <text x={320} y={40} textAnchor="middle" className="rd-lab y">{r.gates.note}</text>
        </g>
      </svg>
    </div>
  );
}
