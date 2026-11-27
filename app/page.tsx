import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import SideNav from '@/components/SideNav';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import Projects from '@/components/Projects';
import Builds from '@/components/Builds';
import Testimonials from '@/components/Testimonials';
import Writing from '@/components/Writing';
import Contact from '@/components/Contact';
import Record from '@/components/Record';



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
        <section className="builds-full" id="builds">
          <div className="wrap"><Builds /></div>
        </section>
        <section className="builds-full" id="writing">
          <div className="wrap"><Writing /></div>
        </section>
        <section className="tm-full" id="words">
          <div className="wrap"><Testimonials /></div>
        </section>
        <section className="ct-full" id="contact">
          <div className="wrap">
            <Contact />
            <div className="pn" style={{ paddingTop: 'clamp(48px,6vw,72px)' }}>
              <Link className="next solo" href="/about/"><div><span className="kick">Next</span><b>About</b></div><span className="arrow"><Arrow /></span></Link>
            </div>
            <Footer />
          </div>
        </section>
        <SideNav />
      </main>
    </>
  );
}
