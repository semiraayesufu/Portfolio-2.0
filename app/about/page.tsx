import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import Places from '@/components/Places';
import { hobbies, passions, reads, screen, site } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Semira Yesufu',
  description: 'Semira Yesufu is a builder, designer and strategist from Nigeria. Founding PM at Blue Fintech, founder of Path4Her, former AI Strategist at The New York Times and MBA candidate at Kelley School of Business.',
  alternates: { canonical: '/about/' },
};

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

export default function About() {
  return (
    <>
      <SiteHeader current="About" />
      <main id="main" className="ab3">
        <div className="wrap">
          {/* hero, after sequoiacap.com/people: centred name, then a ruled two-by-two frame */}
          <header className="ab5-hero">
            <p className="ab5-kick"><span className="hl">About</span></p>
            <h1 className="ab5-name ab5-roles"><span className="r-build">Builder</span>, <span className="r-design">designer</span> and <span className="r-strat">strategist</span></h1>
            <ul className="ab5-social" aria-label="Find me elsewhere">
              <li><a href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg></a></li>
              <li><a href={site.medium} target="_blank" rel="noopener" aria-label="Medium"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="6.6" cy="12" rx="5.6" ry="5.8"/><ellipse cx="16.1" cy="12" rx="2.8" ry="5.4"/><ellipse cx="21.1" cy="12" rx="1" ry="4.9"/></svg></a></li>
              <li><a href={`mailto:${site.email}`} aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true" className="ln"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg></a></li>
            </ul>
          </header>

          <section className="ab5-frame" aria-labelledby="story-h">
            <div className="ab5-cell ab5-pic">
              <img src="/assets/about-portrait.webp" alt="Semira Yesufu" width={1160} height={1450} />
            </div>
            <div className="ab5-cell ab5-quote"><blockquote><p>“A moving woman will surely meet her luck.”</p></blockquote></div>
            <div className="ab5-cell ab5-row2">
              <h2 className="ab5-k" id="story-h">Backstory</h2>
              <div className="ab3-text">
                <p>Give me a laptop and I can disappear for days. For as long as I can remember, I’ve loved tinkering with technology and imagining what it could make possible for other people. Once I understand a tool, I start to see how I could put it to work, through software I build, skills I teach or templates I share.</p>
                <p>Early on, that meant expanding access to mobile payments in Nigeria. As the <span className="hl">founding PM</span> at Blue Fintech, I grew peer-to-peer payments from 500 to <span className="hl hl-violet">50,000 users in six months</span>. Later, at Selar, I designed experiences that helped <span className="hl hl-pink">240,000 African creators</span> turn their knowledge into products they could sell worldwide, generating <span className="hl">over $7 million</span> in earnings.</p>
                <p>Along the way, I saw how few women and girls in Africa had access to technology, let alone the chance to build with it. I founded <span className="hl hl-violet">Path4Her</span> to change that. Through teaching and mentorship, our nonprofit has helped <span className="hl hl-pink">more than 2,000 women and girls</span> build their tech and AI literacy.</p>
                <p>Eventually, knowing how to build wasn’t enough. I wanted to understand the business decisions behind what gets built and why. That curiosity took me to the <span className="hl">Kelley School of Business</span> and into <span className="hl hl-violet">AI strategy at The New York Times</span>. Today, I bring a <span className="hl">builder’s mindset</span>, a <span className="hl hl-pink">designer’s touch</span> and a <span className="hl hl-violet">strategist’s lens</span> to exploring what AI makes possible. Underneath it all is the question that first drew me to technology. How can it create meaningful and positive change for others?</p>
              </div>
              <a className="ct-cv ab5-cv" href="https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/export?format=pdf" target="_blank" rel="noopener">Download CV <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg></a>
            </div>
            <div className="ab5-cell ab5-row2">
              <h2 className="ab5-k">Things I’m passionate about lately</h2>
              <ul className="ab5-list">{passions.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          </section>

          {/* personal index, in the site's own archive layout */}
          <section className="ab3-sec ab5-ruled" aria-labelledby="index-h">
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
                    <h3>Movies &amp; shows</h3>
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
              <p className="ab3-banner-k" id="travel-h">Travel</p>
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
