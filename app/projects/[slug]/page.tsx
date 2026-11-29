/* Case study page. Structure after rachelchen.tech: breadcrumb, hero image, title and meta,
   then sections that each pair a small label with a statement heading.
   Locked cases ship encrypted and open with a password. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import CaseBody from '@/components/CaseBody';
import LockedCase from '@/components/LockedCase';
import { cases, caseBySlug } from '@/lib/cases';
import { projects } from '@/lib/content';
import { seal } from '@/lib/seal';

export const dynamicParams = false;
/* archived cases (no card on the home page) are not published */
export function generateStaticParams() { return cases.filter(c => projects.some(p => p.href === `/projects/${c.slug}/`)).map(c => ({ slug: c.slug })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = caseBySlug((await params).slug);
  if (!c) return {};
  return c.locked
    ? { title: `${c.name}, a locked case study by Semira Yesufu`, robots: { index: false }, alternates: { canonical: `/projects/${c.slug}/` } }
    : { title: `${c.name}, a case study by Semira Yesufu`, description: c.title, alternates: { canonical: `/projects/${c.slug}/` } };
}

export default async function CasePage({ params }: Props) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  /* follow the same order as the cards on the home page */
  const order = projects.map(p => cases.find(x => p.href === `/projects/${x.slug}/`)).filter((x): x is NonNullable<typeof x> => !!x);
  const next = order[(order.indexOf(c) + 1) % order.length];
  const nextCard = projects.find(p => p.href === `/projects/${next.slug}/`);
  const card = projects.find(p => p.href === `/projects/${c.slug}/`);

  return (
    <>
      <SiteHeader current="Projects" />
      <main id="main" className="cs">
        <nav className="cs-crumb" aria-label="Breadcrumb">
          <Link href="/#work"><span aria-hidden="true">←</span> Projects</Link><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span>
        </nav>

        {c.locked
          ? <LockedCase sealed={await seal(c)} org={c.name} title={c.teaser ?? c.title} kind={card?.kind ?? ''} year={card?.year} preview={{ ...c, lead: undefined, sections: [] }} />
          : <CaseBody c={c} />}

        <div className="cs-next-wrap">
          <p className="cs-label">Next case study</p>
          <Link href={`/projects/${next.slug}/`} className="cs-next-card">
            <span className="cs-next-img"><img src={next.hero} alt={`${next.name} case study cover`} loading="lazy" />{next.locked && <span className="art-lock"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" /></svg>Locked</span>}</span>
            <span className="cs-next-text">
              <span className="cs-next-cap">{next.name}<span aria-hidden="true"> / </span>{nextCard?.kind}{nextCard?.year ? `, ${nextCard.year}` : ''}</span>
              <b>{next.teaser ?? next.title}</b>
              <span className="cs-next-go">{next.locked ? 'Enter password to view' : 'Read the case study'} <Arrow /></span>
            </span>
          </Link>
        </div>
        <div className="cs-col"><Footer /></div>
      </main>
    </>
  );
}
