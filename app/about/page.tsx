import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import { hobbies, passions, places, reads, screen, site } from '@/lib/content';

export const metadata: Metadata = { title: 'About Semira Yesufu' };

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function About() {
  return (
    <>
      <SiteHeader current="About" />
      <main className="ab2">
        <div className="wrap">
          {/* intro */}
          <header className="ab2-hero">
            <div>
              <p className="ct-kick">Get to know me</p>
              <h1 className="ct-head">About</h1>
              <p className="ab2-tag">Product, strategy and operations</p>
              <a className="arch-link" href={site.linkedin} target="_blank" rel="noopener">Connect on LinkedIn <Arrow /></a>
            </div>
            <figure className="ab2-portrait">
              <img src="/assets/slot-1.jpg" alt="Portrait of Semira Yesufu" width={704} height={640} />
            </figure>
          </header>

          {/* backstory, with the mantra beside it */}
          <section className="ab2-sec ab2-story" aria-labelledby="story-h">
            <div className="ab2-story-text">
              <h2 id="story-h" className="arch-title">Backstory</h2>
              <p>I have always been a technology geek. Leave me with a laptop and I can disappear for days. A new app, a new gadget, and these days a new AI model, still give me the thrill they did when I was a child. I want to open it, set it up my way and find out what it can do. That curiosity became a career. I studied computer science and went straight into building.</p>
              <p>At Blue Fintech, a start-up in Nigeria, I was the first product hire, taking peer-to-peer mobile payments from an idea to 50,000 users. At Selar I designed experiences for 240,000 African creators selling digital products and services globally.</p>
              <p>Along the way I realised how few seats there are for women in technology, especially in Nigeria. The builder in me wanted to provide a solution, and I founded Path4Her, a technology and AI literacy nonprofit that has reached more than 2,000 women and girls.</p>
              <p>Product management and design taught me what to build and how to make it delightful. I wanted to go deeper into the strategy that moves products, businesses and people at scale, and that led me to business school. Since then I have worked as an AI Strategist at The New York Times, an Innovation Fellow at IU Innovates, and on due diligence and strategy projects with Elevate Ventures and Heritage Group Ventures.</p>
            </div>
            <aside className="ab2-quote">
              <p className="ab2-quote-k">The mantra I live by</p>
              <blockquote>A moving woman will always meet her luck.</blockquote>
            </aside>
          </section>

          {/* personal index */}
          <section className="ab2-sec" aria-labelledby="index-h">
            <h2 id="index-h" className="arch-title">A personal index</h2>
            <p className="ab2-lede">What I do when I’m not working, what I care about lately, and what I keep coming back to.</p>
            <div className="ab2-grid">
              <div className="ab2-card">
                <h3>Hobbies</h3>
                <ul className="ab2-pills">{hobbies.map(h => <li key={h}>{h}</li>)}</ul>
              </div>
              <div className="ab2-card">
                <h3>Things I’m passionate about lately</h3>
                <ul className="ab2-list">{passions.map(p => <li key={p}>{p}</li>)}</ul>
              </div>
              <div className="ab2-card">
                <h3>Movies and shows</h3>
                <ul className="ab2-list">{screen.map(m => <li key={m.title}>{m.title}</li>)}</ul>
              </div>
              <div className="ab2-card">
                <h3>Articles I go back to</h3>
                <ul className="ab2-reads">
                  {reads.map(r => (
                    <li key={r.title}>
                      <a href={r.href} target="_blank" rel="noopener"><span><b>{r.title}</b><em>{r.by}</em></span><Go /></a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* travel */}
          <section className="ab2-sec" aria-labelledby="travel-h">
            <h2 id="travel-h" className="arch-title">Travel and places</h2>
            <p className="ab2-lede">Places that have shaped how I see the world.</p>
            <ul className="ab2-places" aria-label="Explore by place">
              {places.map(p => <li key={p.city}><a href={`#${slug(p.city)}`}>{p.city}<span>, {p.country}</span></a></li>)}
            </ul>
            <div className="ab2-travel-grid">
            {places.map(p => (
              <div className="ab2-place" id={slug(p.city)} key={p.city}>
                <p className="ab2-place-h">{p.city}<span>{p.country}</span></p>
                <div className="ab2-photos">
                  {(p.photos.length ? p.photos : [null, null, null]).map((src, i) => src
                    ? <img key={src} src={src} alt={`${p.city}, ${p.country}`} loading="lazy" />
                    : <div key={i} className="ab2-ph" aria-hidden="true"><span>{p.city}</span></div>)}
                </div>
              </div>
            ))}
            </div>
          </section>

          <div className="pn" style={{ paddingTop: 24 }}>
            <Link className="next solo" href="/#work"><div><span className="kick">Next</span><b>Selected projects</b></div><span className="arrow"><Arrow /></span></Link>
          </div>
          <Footer />
        </div>
      </main>
    </>
  );
}
