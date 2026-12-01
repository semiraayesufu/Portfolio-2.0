import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <SiteHeader current="" />
      <main id="main" className="ct-page">
        <div className="wrap">
          <h1 className="ct-head">Page not found</h1>
          <p className="ct-lede">This page has moved or never existed. Head back home to explore my work.</p>
          <p><Link href="/" className="ct-cv">Back to home</Link></p>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
