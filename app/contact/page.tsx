import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata: Metadata = { title: 'Contact Semira Yesufu' };

export default function ContactPage() {
  return (
    <>
      <SiteHeader current="Contact" />
      <main className="ct-page">
        <div className="wrap">
          <Contact as="h1" />
          <Footer />
        </div>
      </main>
    </>
  );
}
