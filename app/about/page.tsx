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
          {/* intro, after treasureokure.com */}
          <header className="ab3-hero">
            <p className="ct-kick">Get to know me</p>
            <h1 className="ab3-h1">About</h1>
            <p className="ab3-lede">I build products, shape strategy and open doors for the next woman in tech.</p>
          </header>

          {/* backstory: a big photo and the mantra on one side, the story on the other, after dnbls.com */}
          <section className="ab3-sec" aria-labelledby="story-h">
            <p className="ab3-k" id="story-h"><span className="hl">Backstory</span></p>
            <div className="ab3-story">
              <div className="ab3-left">
                <figure className="ab3-big"><img src="/assets/slot-1.jpg" alt="Portrait of Semira Yesufu" width={704} height={640} /></figure>
                <blockquote className="ab3-quote">
                  <p>A moving woman will always meet her luck.</p>
                  <cite>The mantra I live by</cite>
                </blockquote>
              </div>
              <div className="ab3-right">
                <figure className="ab3-small"><img src="/assets/slot-portrait.jpg" alt="Semira Yesufu" /></figure>
                <div className="ab3-text">
                  <p>I have always been a technology geek. Leave me with a laptop and I can disappear for days. A new app, a new gadget, and these days a new AI model, still give me the thrill they did when I was a child. That curiosity became a career. I studied computer science and went straight into building.</p>
                  <p>At Blue Fintech, a start-up in Nigeria, I was the first product hire, taking peer-to-peer mobile payments from an idea to 50,000 users. At Selar I designed experiences for 240,000 African creators selling digital products and services globally.</p>
                  <p>Along the way I saw how few seats there are for women in technology, especially in Nigeria. The builder in me wanted a solution, and I founded Path4Her, a technology and AI literacy nonprofit that has reached more than 2,000 women and girls.</p>
                  <p>I wanted to go deeper into the strategy that moves products, businesses and people at scale, and that led me to business school. Since then I have worked as an AI Strategist at The New York Times, an Innovation Fellow at IU Innovates, and on strategy projects with Elevate Ventures and Heritage Group Ventures.</p>
                </div>
              </div>
            </div>
          </section>

          {/* personal index, in the site's own archive layout */}
          <section className="ab3-sec" aria-labelledby="index-h">
            <div className="arch">
              <div className="arch-intro">
                <p className="ab3-k"><span className="hl hl-pink">Personal anecdotes</span></p>
                <h2 id="index-h" className="arch-title">A personal index</h2>
                <p className="arch-blurb">What I care about lately, what I do when I’m not working, and what I keep coming back to.</p>
              </div>
              <div className="ab3-index">
                <div className="ab3-lead">
                  <h3>Passionate about lately</h3>
                  <ul>{passions.map(p => <li key={p}>{p}</li>)}</ul>
                </div>
                <div className="ab3-cols">
                  <div>
                    <h3>Hobbies</h3>
                    <ul>{hobbies.map(h => <li key={h}>{h}</li>)}</ul>
                  </div>
                  <div>
                    <h3>Movies and shows</h3>
                    <ul>{screen.map(m => <li key={m.title}>{m.title}</li>)}</ul>
                  </div>
                  <div>
                    <h3>Articles I go back to</h3>
                    <ul className="ab3-reads">
                      {reads.map(r => (
                        <li key={r.title}><a href={r.href} target="_blank" rel="noopener"><span>{r.title}<em>{r.by}</em></span><Go /></a></li>
                      ))}
                    </ul>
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
