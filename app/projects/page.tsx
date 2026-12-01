import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Projects from '@/components/Projects';
import SiteFooter from '@/components/SiteFooter';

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
            <p className="ct-lede pp-lede">Case studies across <span className="hl">applied AI</span>, <span className="hl hl-violet">product</span> and <span className="hl hl-pink">business strategy</span>.</p>
          </header>
          <section className="work-full pp-grid" aria-label="All projects"><Projects full /></section>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
