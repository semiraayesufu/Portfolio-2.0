import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import SideNav from '@/components/SideNav';
import SiteFooter from '@/components/SiteFooter';
import Projects from '@/components/Projects';
import Testimonials from '@/components/Testimonials';
import Beyond from '@/components/Beyond';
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
        <section className="builds-full home-sec" id="builds">
          <div className="wrap"><Beyond /></div>
        </section>
        <div className="builds-full home-sec" id="speaking">
          <div className="wrap"><Speaking /></div>
        </div>
        <section className="tm-full" id="words">
          <div className="wrap"><Testimonials /></div>
        </section>
        <SiteFooter />
        <SideNav />
      </main>
    </>
  );
}
