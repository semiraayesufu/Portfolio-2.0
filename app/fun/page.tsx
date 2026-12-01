import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import Fun from '@/components/Fun';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = { title: 'Fun with Semira Yesufu', alternates: { canonical: '/fun/' } };

export default function FunPage() {
  return (
    <>
      <SiteHeader current="Fun" />
      <main id="main" className="ct-page">
        <div className="wrap">
          <Fun />
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
