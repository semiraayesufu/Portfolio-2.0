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
export function generateStaticParams() { return cases.map(c => ({ slug: c.slug })); }

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = caseBySlug((await params).slug);
  if (!c) return {};
  return c.locked
    ? { title: `${c.name}, a locked case study by Semira Yesufu`, robots: { index: false } }
    : { title: `${c.name}, a case study by Semira Yesufu`, description: c.title };
}

export default async function CasePage({ params }: Props) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  const open = cases.filter(x => !x.locked);
  const i = open.indexOf(c);
  const next = open[(i + 1) % open.length];
  const nextCard = projects.find(p => p.href === `/work/${next.slug}/`);
  const card = projects.find(p => p.href === `/work/${c.slug}/`);

  return (
    <>
      <SiteHeader current="Projects" />
      <main className="cs">
        <nav className="cs-crumb" aria-label="Breadcrumb">
          <Link href="/#work"><span aria-hidden="true">←</span> Work</Link><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span>
        </nav>

        {c.locked
          ? <LockedCase sealed={await seal(c)} org={c.name} title={c.teaser ?? c.title} kind={card?.kind ?? ''} year={card?.year} />
          : <CaseBody c={c} />}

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
