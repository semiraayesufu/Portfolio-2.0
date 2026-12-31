/* Case study page. Structure after rachelchen.tech: breadcrumb, hero image, title and meta,
   then sections that each pair a small label with a statement heading.
   Locked cases ship encrypted and open with a password. */
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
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
    : { title: `${c.name}, a case study by Semira Yesufu`, description: c.dek ?? c.title, alternates: { canonical: `/projects/${c.slug}/` } };
}

export default async function CasePage({ params }: Props) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  /* follow the same order as the cards on the home page */
  const order = projects.map(p => cases.find(x => p.href === `/projects/${x.slug}/`)).filter((x): x is NonNullable<typeof x> => !!x);
  const next = order[(order.indexOf(c) + 1) % order.length];
  const prev = order[(order.indexOf(c) - 1 + order.length) % order.length];
  const cardOf = (x: typeof c) => projects.find(p => p.href === `/projects/${x.slug}/`);
  const card = projects.find(p => p.href === `/projects/${c.slug}/`);

  return (
    <>
      <SiteHeader current="Projects" />
      <main id="main" className="cs" data-case={c.slug}>
        <nav className="cs-crumb" aria-label="Breadcrumb">
          <Link href="/#work"><span aria-hidden="true">←</span> Projects</Link><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span>
        </nav>

        {c.locked
          ? <LockedCase sealed={await seal(c)} org={c.name} title={c.teaser ?? c.title} kind={card?.kind ?? ''} year={card?.year} preview={{ ...c, lead: undefined, sections: [] }} />
          : <CaseBody c={c} />}

        <nav className="cs-next-wrap cs-pn" aria-label="More case studies">
          {[...(order.indexOf(c) > 0 ? [{ x: prev, label: 'Previous case study' }] : []), { x: next, label: 'Next case study' }].map(({ x, label }) => {
            const k = cardOf(x);
            return (
              <div key={label} className={`cs-pn-item${label.startsWith('Next') ? ' cs-pn-next' : ''}`}>
                <p className={`cs-label cs-pn-label${label.startsWith('Next') ? ' is-next' : ''}`}>
                  {label.startsWith('Previous') && <span className="cs-pn-arrow" aria-hidden="true">←</span>}
                  {label}
                  {label.startsWith('Next') && <span className="cs-pn-arrow" aria-hidden="true">→</span>}
                </p>
                <Link href={`/projects/${x.slug}/`} className="cs-next-card">
                  <span className="cs-next-img"><img src={x.hero} alt={`${x.name} case study cover`} loading="lazy" /></span>
                  <span className="cs-next-text">
                    <span className="cs-next-cap">{x.name}<span aria-hidden="true"> / </span>{k?.kind}{k?.year ? `, ${k.year}` : ''}</span>
                    <b>{x.teaser ?? x.title}</b>
                    <span className="cs-next-go">Read the case study <Arrow /></span>
                  </span>
                </Link>
              </div>
            );
          })}
        </nav>
        <SiteFooter />
      </main>
    </>
  );
}
