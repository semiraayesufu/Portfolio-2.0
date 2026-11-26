import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Locked from '@/components/Locked';

export const metadata: Metadata = { title: 'The New York Times, a locked case study by Semira Yesufu', robots: { index: false } };

export default function NytPage() {
  return (
    <>
      <SiteHeader current="Projects" />
      <main className="cs">
        <nav className="cs-crumb" aria-label="Breadcrumb">
          <a href="/#work"><span aria-hidden="true">←</span> Work</a><span aria-hidden="true">/</span><span aria-current="page">The New York Times</span>
        </nav>
        <Locked
          org="The New York Times"
          title="Structuring institutional knowledge for AI-enabled workflows"
          kind="Context engineering"
          year="2026"
        />
        <div className="cs-col"><Footer /></div>
      </main>
    </>
  );
}
