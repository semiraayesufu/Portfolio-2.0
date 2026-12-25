/* The body of a case study: hero, title, meta, then labelled sections.
   Shared by open pages (rendered at build) and locked pages (rendered after decryption). */
import ChapterStory from './ChapterStory';
import type { Block, CaseStudy } from '@/lib/cases';
import CaseToc from '@/components/CaseToc';
import CaseZoom from '@/components/CaseZoom';
import DotGrowth from '@/components/DotGrowth';
import FlowStory from '@/components/FlowStory';
import HeartStory from '@/components/HeartStory';
import TimeRace from '@/components/TimeRace';
import TrophyStory from '@/components/TrophyStory';
import FinalistStory from '@/components/FinalistStory';
import ServiceStory from '@/components/ServiceStory';
import JesaArch from '@/components/JesaArch';

const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Render({ b }: { b: Block }) {
  switch (b.t) {
    case 'p': return <p className="cs-p">{b.text}</p>;
    case 'dots':
      if (b.story === 'selar') return <FlowStory />;
      if (b.story === 'show-love') return <HeartStory />;
      if (b.story === 'nyt') return <TimeRace />;
      if (b.story === 'jesa') return <TrophyStory />;
      if (b.story === 'jobified') return <FinalistStory />;
      if (b.story === 'digilink') return <ServiceStory />;
      return <DotGrowth story={b.story} />;
    case 'arch': return <JesaArch />;
    case 'quote': return (
      <figure className="cs-quote">
        <blockquote><p>“{b.text}”</p></blockquote>
        <figcaption>{b.who}, research interview</figcaption>
      </figure>
    );
    case 'targets': return (
      <div className="cs-targets">
        <p className="cs-targets-t">{b.title}</p>
        <dl>{b.items.map(i => <div key={i.label}><dt>{i.value}</dt><dd>{i.label}</dd></div>)}</dl>
      </div>
    );
    case 'h3': return <h3 className="cs-h3">{b.text}</h3>;
    case 'list': return <ul className="cs-list">{b.items.map(i => <li key={i}>{i}</li>)}</ul>;
    case 'points': return (
      <div className="cs-points">{b.items.map(i => <div key={i.title}><h3>{i.title}</h3><p>{i.body}</p></div>)}</div>
    );
    case 'callout': return (
      <div className="cs-callout">
        {b.title && <p className="cs-callout-t">{b.title}</p>}
        <ol>{b.items.map(i => <li key={i}>{i}</li>)}</ol>
      </div>
    );
    case 'verdicts': return (
      <div className="cs-verdicts">
        {b.items.map(i => (
          <div key={i.claim} className={`cs-verdict v-${i.tone}`}>
            <p className="cs-v-claim">{i.claim}</p>
            <p className="cs-v-find">{i.finding}</p>
            <p className="cs-v-tag">{i.verdict}</p>
          </div>
        ))}
      </div>
    );
    case 'img': return (
      <figure className={`cs-fig${b.tall ? ' tall' : ''}`}>
        <img src={b.src} alt={b.alt ?? b.caption ?? 'Case study image'} loading="lazy" decoding="async" tabIndex={0} />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
    case 'video': return (
      <figure className="cs-fig">
        {b.autoplay
          ? <video src={b.src} poster={b.poster} controls playsInline muted autoPlay loop preload="metadata" />
          : <video src={b.src} poster={b.poster} controls playsInline preload="metadata" />}
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
    case 'loop': return (
      <figure className="cs-fig">
        <video src={b.src} poster={b.poster} autoPlay muted loop playsInline preload="metadata" aria-label={b.alt ?? b.caption ?? 'Product walkthrough'} />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
    case 'stats': return (
      <dl className={`cs-stats${b.tone ? ` cs-tone cs-tone-${b.tone}` : ''}`}>{b.items.map(i => <div key={i.label}><dt>{i.value}</dt><dd>{i.label}</dd></div>)}</dl>
    );
    case 'chapter': return <ChapterStory c={b.c} />;
    case 'phases': return (
      <ol className="cs-card cs-tl">
        {b.items.map((it, i) => (
          <li key={it.name} className={`cs-tl-i cs-tl-${i}`}>
            <p className="cs-tl-when">{it.when}</p>
            <p className="cs-tl-name">{it.name}</p>
            <div className="cs-tl-bar" aria-hidden="true"><span className="cs-tl-gate" /></div>
            <p className="cs-tl-goal">{it.goal}</p>
            <p className="cs-tl-meta"><em>Owner</em>{it.owner}</p>
            <p className="cs-tl-meta"><em>{i === b.items.length - 1 ? 'Target' : 'Gate to pass'}</em>{it.exit}</p>
          </li>
        ))}
      </ol>
    );
    case 'tests': return (
      <figure className="cs-card cs-tests">
        <div className="cs-ts-row cs-ts-head"><span>Test</span><span>Guards against</span><span>What it checks</span><span>The bar</span></div>
        {b.rows.map(r => (
          <div key={r.test} className="cs-ts-row">
            <span className="cs-ts-name">{r.test}</span><span>{r.guards}</span><span>{r.checks}</span><span className="cs-ts-bar">{r.bar}</span>
          </div>
        ))}
        <div className="cs-ts-foot">
          <div><p className="cs-card-k">What must be true</p><ul>{b.must.map(m => <li key={m}>{m}</li>)}</ul></div>
          <div><p className="cs-card-k">What Heritage lacks</p><p>{b.lacks}</p></div>
        </div>
        {b.foot && <figcaption className="cs-ramp-foot">{b.foot}</figcaption>}
      </figure>
    );
    case 'reasons': {
      const max = Math.max(...b.bars.map(x => x.value));
      return (
        <figure className="cs-card cs-reasons">
          <div className="cs-rs-stats">{b.stats.map(x => <div key={x.label}><p className="cs-card-k">{x.label}</p><b>{x.value}</b><span>{x.line}</span></div>)}</div>
          <div className="cs-rs-bars">
            <p className="cs-rs-t">{b.title}</p>
            {b.bars.map(x => (
              <div key={x.label} className={`cs-rs-row${x.note ? ' hit' : ''}`}>
                <span className="cs-rs-l">{x.label}</span>
                <span className="cs-rs-track"><i style={{ width: `${(x.value / max) * 100}%` }} /></span>
                {x.note && <span className="cs-rs-note">{x.note}</span>}
              </div>
            ))}
          </div>
          <p className="cs-read"><em>Our read</em>{b.read}</p>
        </figure>
      );
    }
    case 'solution': return (
      <figure className="cs-card cs-solution">
        <ol className="cs-sol-steps">{b.steps.map((x, i) => <li key={x.title}><span className="cs-sol-n">{i + 1}</span><p><b>{x.title}.</b> {x.body}</p></li>)}</ol>
        {b.shots && <div className="cs-sol-shots">{b.shots.map(x => <div key={x.caption}><img src={x.src} alt={x.caption} loading="lazy" /><span>{x.caption}</span></div>)}</div>}
        <p className="cs-read"><em>Our read</em>{b.read}</p>
      </figure>
    );
    case 'tiles': return (
      <div className="cs-tiles">{b.items.map(x => <div key={x.label} className={`cs-tile${x.pick ? ' pick' : ''}`}><p className="cs-card-k">{x.label}</p><b>{x.value}</b><span>{x.line}</span></div>)}</div>
    );
    case 'milestones': return (
      <figure className="cs-card cs-ms">
        <ol className="cs-ms-line">
          {b.items.map(x => (
            <li key={x.title} className="cs-ms-i"><p className="cs-ms-when">{x.when}</p><span className="cs-ms-mark" aria-hidden="true" /><p className="cs-ms-t">{x.title}</p><p className="cs-ms-b">{x.body}</p></li>
          ))}
          <li className="cs-ms-i cs-ms-end"><p className="cs-ms-when">Then</p><span className="cs-ms-mark" aria-hidden="true" /><p className="cs-ms-t">{b.end.title}</p><p className="cs-ms-b">{b.end.line}</p></li>
        </ol>
      </figure>
    );
    case 'matrix': return (
      <figure className="cs-card cs-matrix">
        <div className="cs-mx-row cs-mx-head"><span>Use</span>{b.cols.map(c => <span key={c}>{c}</span>)}<span>Verdict</span></div>
        {b.rows.map(r => (
          <div key={r.name} className={`cs-mx-row${r.pick ? ' pick' : ''}`}>
            <span className="cs-mx-name">{r.name}</span>
            {r.scores.map((sc, i) => <span key={i} className="cs-mx-meter" role="img" data-k={b.cols[i]} aria-label={`${b.cols[i]}: ${['weak', 'moderate', 'strong'][sc]}`}><i className={sc >= 0 ? 'on' : ''} /><i className={sc >= 1 ? 'on' : ''} /><i className={sc >= 2 ? 'on' : ''} /></span>)}
            <span className="cs-mx-v">{r.verdict}</span>
          </div>
        ))}
        {b.foot && <figcaption className="cs-ramp-foot">{b.foot}</figcaption>}
      </figure>
    );
    case 'sizes': return (
      <figure className="cs-card cs-funnel">
        {b.items.map((it, i) => (
          <div key={it.tier} className={`cs-fn-row cs-fn-${i}`}>
            <div className="cs-fn-block"><span className="cs-fn-k">{it.tier}</span><b>{it.value}</b></div>
            <p className="cs-fn-v">{it.label}<em>{it.note}</em></p>
          </div>
        ))}
        {b.foot && <figcaption className="cs-ramp-foot">{b.foot}</figcaption>}
      </figure>
    );
    case 'ramp': {
      const max = Math.max(...b.series.flatMap(x => x.values));
      return (
        <figure className="cs-ramp">
          <figcaption className="cs-ramp-t">{b.title}</figcaption>
          <div className="cs-ramp-key" aria-hidden="true">{b.series.map(x => <span key={x.name} className={`cs-tone-${x.tone}`}>{x.name}</span>)}</div>
          <div className="cs-ramp-chart" role="img" aria-label={b.years.map((y, i) => `Year ${y}: ${b.series.map(x => `${x.name} $${x.values[i]}M`).join(', ')}`).join('. ')}>
            {b.years.map((y, i) => (
              <div className="cs-ramp-col" key={y}>
                <div className="cs-ramp-bars">
                  {b.series.map(x => (
                    <span key={x.name} className={`cs-ramp-bar cs-tone-${x.tone}`} style={{ height: `${(x.values[i] / max) * 100}%` }}>
                      {x.values[i] > 0 && <em>{x.values[i]}</em>}
                    </span>
                  ))}
                </div>
                <p className="cs-ramp-y">Year {y}</p>
                <p className="cs-ramp-s">{b.stages[i]}</p>
              </div>
            ))}
          </div>
          {b.foot && <p className="cs-ramp-foot">{b.foot}</p>}
        </figure>
      );
    }
  }
}

export default function CaseBody({ c }: { c: CaseStudy }) {
  const first = c.sections.length ? `${id(c.sections[0].label)}-0` : '';
  /* cases that open on a scroll story with no brief still get a way past it */
  const opener = !c.lead && c.sections.length > 0 && c.sections[0].blocks[0]?.t === 'chapter';
  /* a case that opens on a scroll story shows it as its brief, above the sections, the same way NYT and Blue do */
  const sections = opener ? [{ ...c.sections[0], blocks: c.sections[0].blocks.slice(1) }, ...c.sections.slice(1)] : c.sections;
  return (
    <>
      <CaseZoom />
      <figure className="cs-hero">
        <img src={c.hero} alt={c.heroCaption ?? `${c.name} case study cover`} />
      </figure>

      <header className="cs-col cs-head">
        {c.badge && <p className="cs-badge">{c.badge}</p>}
        <h1>{c.title}</h1>
        {c.dek && <p className="cs-dek">{c.dek}</p>}
        {c.link && <a className="cs-link" href={c.link.href} target="_blank" rel="noopener">{c.link.label} <span aria-hidden="true">↗</span></a>}
        <dl className="cs-meta">
          {c.meta.map(m => (
            <div key={m.label}><dt>{m.label}</dt>{m.value.map(v => <dd key={v}>{v}</dd>)}</div>
          ))}
        </dl>
      </header>
      {(c.lead || opener) && (
        <section className="cs-lead" aria-labelledby="cs-lead-t">
          <div className="cs-col cs-lead-top">
            <p className="cs-label" id="cs-lead-t">The story in brief</p>
            <a className="cs-jump" href={`#${first}`}>Skip to the full case <span aria-hidden="true">↓</span></a>
          </div>
          {c.lead ? <div className="cs-col"><Render b={{ t: 'dots', story: c.lead }} /></div> : <Render b={c.sections[0].blocks[0]} />}
          <div className="cs-col cs-lead-end">
            <a className="cs-more" href={`#${first}`}>Read the full case <span aria-hidden="true">↓</span></a>
          </div>
        </section>
      )}

      <div className="cs-body">
        <CaseToc items={sections.map((s, n) => ({ id: `${id(s.label)}-${n}`, label: s.label }))} />
        <div className="cs-col">
          {sections.map((s, n) => (
            <section className="cs-sec" key={n} id={`${id(s.label)}-${n}`}>
              <p className="cs-label">{s.label}</p>
              <h2>{s.heading}</h2>
              {s.blocks.map((b, k) => <Render key={k} b={b} />)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
