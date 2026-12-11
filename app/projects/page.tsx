import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Projects from '@/components/Projects';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Projects | Semira Yesufu',
  description: 'Case studies across applied AI, product, strategy and operations, from The New York Times to venture due diligence.',
  alternates: { canonical: '/projects/' },
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader current="Projects" />
      <main id="main" className="ct-page">
        <div className="wrap">
          <header className="ab5-hero pp-hero">
            <p className="ab5-kick"><span className="hl">Projects</span></p>
            <h1 className="ab5-name ab5-roles"><span className="r-build">Selected</span> <span className="r-design">work</span></h1>
            <p className="pp-desc">Case studies across applied AI, product, strategy and operations.</p>
          </header>
          <section className="work-full pp-grid" aria-label="All projects"><Projects full /></section>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
