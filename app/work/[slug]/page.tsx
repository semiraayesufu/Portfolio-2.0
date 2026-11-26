/* Case study page. Structure after rachelchen.tech: breadcrumb, hero image, title and meta,
   then sections that each pair a small label with a statement heading. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import { cases, caseBySlug, type Block } from '@/lib/cases';
import { projects } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return cases.map(c => ({ slug: c.slug })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = caseBySlug((await params).slug);
  return c ? { title: `${c.name}, a case study by Semira Yesufu`, description: c.title } : {};
}

const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Render({ b }: { b: Block }) {
  switch (b.t) {
    case 'p': return <p className="cs-p">{b.text}</p>;
    case 'h3': return <h3 className="cs-h3">{b.text}</h3>;
    case 'list': return <ul className="cs-list">{b.items.map(i => <li key={i}>{i}</li>)}</ul>;
    case 'points': return (
      <div className="cs-points">{b.items.map(i => <div key={i.title}><h4>{i.title}</h4><p>{i.body}</p></div>)}</div>
    );
    case 'img': return (
      <figure className={`cs-fig${b.tall ? ' tall' : ''}`}>
        <img src={b.src} alt={b.caption ?? ''} loading="lazy" decoding="async" />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
    case 'video': return (
      <figure className="cs-fig">
        <video src={b.src} poster={b.poster} controls playsInline preload="metadata" />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
    case 'loop': return (
      <figure className="cs-fig">
        <video src={b.src} poster={b.poster} autoPlay muted loop playsInline preload="metadata" aria-label={b.caption ?? 'Product walkthrough'} />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
    );
    case 'stats': return (
      <dl className="cs-stats">{b.items.map(i => <div key={i.label}><dt>{i.value}</dt><dd>{i.label}</dd></div>)}</dl>
    );
  }
}

export default async function CasePage({ params }: Props) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  const i = cases.indexOf(c);
  const next = cases[(i + 1) % cases.length];
  const nextCard = projects.find(p => p.href === `/work/${next.slug}/`);

  return (
    <>
      <SiteHeader current="Projects" />
      <main className="cs">
        <nav className="cs-crumb" aria-label="Breadcrumb">
          <Link href="/#work"><span aria-hidden="true">←</span> Work</Link><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span>
        </nav>

        <figure className="cs-hero">
          <img src={c.hero} alt={c.heroCaption ?? ''} />
        </figure>

        <header className="cs-col cs-head">
          {c.badge && <p className="cs-badge">{c.badge}</p>}
          <h1>{c.title}</h1>
          {c.link && <a className="cs-link" href={c.link.href} target="_blank" rel="noopener">{c.link.label} <span aria-hidden="true">↗</span></a>}
          <dl className="cs-meta">
            {c.meta.map(m => (
              <div key={m.label}><dt>{m.label}</dt>{m.value.map(v => <dd key={v}>{v}</dd>)}</div>
            ))}
          </dl>
        </header>

        <div className="cs-body">
          <aside className="cs-toc" aria-label="Sections">
            <ol>{c.sections.map((s, n) => <li key={n}><a href={`#${id(s.label)}-${n}`}>{s.label}</a></li>)}</ol>
          </aside>
          <div className="cs-col">
            {c.sections.map((s, n) => (
              <section className="cs-sec" key={n} id={`${id(s.label)}-${n}`}>
                <p className="cs-label">{s.label}</p>
                <h2>{s.heading}</h2>
                {s.blocks.map((b, k) => <Render key={k} b={b} />)}
              </section>
            ))}
          </div>
        </div>

        <div className="cs-col cs-next">
          <p className="cs-label">Next case study</p>
          <Link href={`/work/${next.slug}/`} className="cs-next-link">
            {nextCard?.image && <img src={nextCard.image} alt="" loading="lazy" />}
            <span><b>{next.name}</b><span>{next.title}</span></span>
            <span className="arrow"><Arrow /></span>
          </Link>
        </div>
        <div className="cs-col"><Footer /></div>
      </main>
    </>
  );
}
