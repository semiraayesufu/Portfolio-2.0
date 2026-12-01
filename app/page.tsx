import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import SideNav from '@/components/SideNav';
import SiteFooter from '@/components/SiteFooter';
import Arrow from '@/components/Arrow';
import Projects from '@/components/Projects';
import ResourcesPreview from '@/components/ResourcesPreview';
import Testimonials from '@/components/Testimonials';
import Writing from '@/components/Writing';
import Record from '@/components/Record';
import Speaking from '@/components/Speaking';



export default function Home() {
  return (
    <>
      <SiteHeader home />
      <main id="main">
        <Hero />
        <section className="rec-full" aria-label="Currently and the record">
          <div className="wrap"><Record /></div>
        </section>
        <section className="work-full" id="work">
          <div className="wrap"><Projects /></div>
        </section>
        <section className="builds-full" id="resources">
          <div className="wrap"><ResourcesPreview /></div>
        </section>
        <section className="builds-full" id="writing">
          <div className="wrap"><Writing /></div>
        </section>
        <div className="builds-full" id="speaking">
          <div className="wrap"><Speaking /></div>
        </div>
        <section className="tm-full" id="words">
          <div className="wrap"><Testimonials /></div>
        </section>
        <SiteFooter>
          <div className="pn" style={{ paddingTop: 'clamp(48px,6vw,72px)' }}>
            <Link className="next solo" href="/about/"><div><span className="kick">Next</span><b>About</b></div><span className="arrow"><Arrow /></span></Link>
          </div>
        </SiteFooter>
        <SideNav />
      </main>
    </>
  );
}
