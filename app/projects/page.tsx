import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Projects by Semira Yesufu' };

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader current="Projects" />
      <main className="ct-page">
        <div className="wrap">
          <Projects />
          <Footer />
        </div>
      </main>
    </>
  );
}
