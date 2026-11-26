import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import Places from '@/components/Places';
import { hobbies, passions, reads, screen } from '@/lib/content';

export const metadata: Metadata = { title: 'About Semira Yesufu' };

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

export default function About() {
  return (
    <>
      <SiteHeader current="About" />
      <main className="ab3">
        <div className="wrap">
          {/* hero, after sequoiacap.com/people: the name large, then the page label and role */}
          <header className="ab4-hero">
            <h1 className="ab4-name">Semira Yesufu</h1>
            <div className="ab4-meta">
              <p className="ab4-kick"><span>Get to know me</span><span className="hl">About</span></p>
              <p className="ab4-role">Product, strategy and operations</p>
            </div>
          </header>

          {/* picture on one side, the mantra and backstory on the other */}
          <section className="ab4-story" aria-labelledby="story-h">
            <figure className="ab4-pic"><img src="/assets/slot-1.jpg" alt="Portrait of Semira Yesufu" width={704} height={640} /></figure>
            <div className="ab4-words">
              <blockquote className="ab4-quote">
                <p>“A moving woman will always meet her luck.”</p>
                <cite>The mantra I live by</cite>
              </blockquote>
              <p className="ab3-k" id="story-h"><span className="hl hl-pink">Backstory</span></p>
              <div className="ab3-text">
                <p>Give me a laptop and I can disappear for days. I’ve always loved exploring new technology and finding out what each tool makes possible. That curiosity led me to study computer science and build a career in tech.</p>
                <p>At Blue Fintech, a start-up in Nigeria, I was the first product hire. I helped take peer-to-peer mobile payments from an idea to 50,000 users. At Selar, the experiences I designed contributed to more than $7 million in platform revenue for 240,000 African creators selling digital products and services worldwide.</p>
                <p>Building products showed me how few women and girls in Nigeria had the chance to learn technology or see themselves in it. I founded Path4Her to change that. It’s a technology and AI literacy nonprofit that has reached more than 2,000 women and girls.</p>
                <p>Product taught me to understand what people need and build experiences they love. I wanted to go further, into the strategy behind what gets built, how products grow and how businesses scale ideas. That took me to business school and then to AI strategy at The New York Times.</p>
                <p>I’m still curious about what technology can make possible. Now I want more people to have the knowledge and the opportunity to shape it.</p>
              </div>
            </div>
          </section>

          {/* passionate about lately, its own section */}
          <section className="ab3-sec ab4-pass" aria-labelledby="pass-h">
            <div className="arch">
              <div className="arch-intro">
                <p className="ab3-k"><span className="hl hl-violet">Lately</span></p>
                <h2 id="pass-h" className="arch-title">Passionate about lately</h2>
                <p className="arch-blurb">The problems and ideas I keep reading about, talking about and working towards.</p>
              </div>
              <ul className="ab4-list">{passions.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          </section>

          {/* personal index, in the site's own archive layout */}
          <section className="ab3-sec" aria-labelledby="index-h">
            <div className="arch">
              <div className="arch-intro">
                <p className="ab3-k"><span className="hl">Personal anecdotes</span></p>
                <h2 id="index-h" className="arch-title">A personal index</h2>
                <p className="arch-blurb">What I read, watch and do when I’m not working.</p>
              </div>
              <div className="ab3-index">
                <div className="ab3-cols">
                  <div>
                    <h3>Articles I go back to</h3>
                    <ul className="ab3-reads">
                      {reads.map(r => (
                        <li key={r.title}><a href={r.href} target="_blank" rel="noopener"><span>{r.title}<em>{r.by}</em></span><Go /></a></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Hobbies</h3>
                    <ul>{hobbies.map(h => <li key={h}>{h}</li>)}</ul>
                  </div>
                  <div>
                    <h3>Movies and shows</h3>
                    <ul>{screen.map(m => <li key={m.title}>{m.title}</li>)}</ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* travel, after dnbls.com: a full-width banner, then places */}
        <section aria-labelledby="travel-h">
          <div className="ab3-banner">
            <div className="wrap">
              <p className="ab3-banner-k" id="travel-h">Travel › Places</p>
              <p className="ab3-banner-t">I travel for the people, the food and the stories. Every city adds a new way of seeing the world.</p>
            </div>
          </div>
          <div className="wrap"><Places /></div>
        </section>

        <div className="wrap">
          <div className="pn" style={{ paddingTop: 24 }}>
            <Link className="next solo" href="/#work"><div><span className="kick">Next</span><b>Selected projects</b></div><span className="arrow"><Arrow /></span></Link>
          </div>
          <Footer />
        </div>
      </main>
    </>
  );
}
