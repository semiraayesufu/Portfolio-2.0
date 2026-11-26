import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Builds from '@/components/Builds';
import Writing from '@/components/Writing';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Things Semira Yesufu has built' };

export default function BuildsPage() {
  return (
    <>
      <SiteHeader current="Builds" />
      <main className="ct-page">
        <div className="wrap">
          <Builds />
          <div className="builds-sep" id="writing"><Writing /></div>
          <Footer />
        </div>
      </main>
    </>
  );
}
