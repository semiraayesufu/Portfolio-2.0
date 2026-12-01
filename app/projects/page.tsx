import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Projects from '@/components/Projects';
import SiteFooter from '@/components/SiteFooter';
import { projects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects | Semira Yesufu',
  description: 'Case studies across applied AI, product and business strategy, from The New York Times to venture due diligence.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader current="Projects" />
      <main id="main" className="ct-page">
        <div className="wrap">
          <header className="pp-head">
            <p className="ct-kick">Selected work</p>
            <h1 className="ct-head">Projects</h1>
            <p className="ct-lede">{projects.length} case studies across applied AI, product and business strategy. Filter by area, or search for a company or method.</p>
          </header>
          <section className="work-full pp-grid" aria-label="All projects"><Projects full /></section>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
