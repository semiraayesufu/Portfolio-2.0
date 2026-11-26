import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import AboutTrail from '@/components/AboutTrail';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import { passions, personalIndex, site } from '@/lib/content';

export const metadata: Metadata = { title: 'About Semira Yesufu' };

export default function About() {
  return (
    <>
      <SiteHeader />
      <main className="about">
        <div className="in">
          <div className="ab-hero">
            <figure className="pol rv" style={{ ['--tilt' as string]: '-2.5deg', ['--i' as string]: 0 }}>
              <span className="tape" aria-hidden="true" />
              <img src="/assets/slot-1.jpg" alt="Portrait of Semira Yesufu" width={704} height={640} />
            </figure>
            <div>
              <span className="kick rv" style={{ ['--i' as string]: 0 }}>About</span>
              <h1 className="rv" style={{ ['--i' as string]: 1 }}>Semira Yesufu</h1>
              <span className="tagline rv" style={{ ['--i' as string]: 2 }}>Product, strategy and operations</span>
              <p className="quote rv" style={{ ['--i' as string]: 3 }}>“{site.mantra}”</p>
              <div className="btns rv" style={{ ['--i' as string]: 4 }}>
                <a className="btn solid" href={site.linkedin} target="_blank" rel="noopener">Connect with me on LinkedIn <Arrow /></a>
              </div>
            </div>
          </div>

          <article className="chap">
            <div className="when"><span className="yr">Chapter one</span><span className="hand">Backstory</span></div>
            <div className="what">
              <p>I have always been a technology geek. Leave me with a laptop and I can disappear for days. A new app, a new gadget, and these days a new AI model, still give me the thrill they did when I was a child. I want to open it, set it up my way and find out what it can do. That curiosity became a career. I studied computer science and went straight into building.</p>
              <p>At <mark>Blue Fintech</mark>, a start-up in Nigeria, I was the <mark>first product hire</mark>, taking <mark>peer-to-peer mobile payments</mark> from an idea to 50,000 users. At <mark>Selar</mark> I designed experiences for 240,000 African creators selling digital products and services globally.</p>
              <p>Along the way I realised how few seats there are for women in technology, especially in Nigeria. The builder in me wanted to provide a solution, and I founded <mark>Path4Her</mark>, a <mark>technology and AI literacy nonprofit</mark> that has empowered more than <mark>2,000 women</mark> across five locations in Nigeria.</p>
              <p>My experience in <mark>product management and design</mark> taught me what to build and how to create a delightful experience around it. I wanted to go deeper into the strategy that moves products, businesses and people at scale. That hunger for growth led me to business school, and it has been a fulfilling experience. At <mark>The New York Times</mark> I worked as an <mark>AI Strategist</mark>, building a context layer of institutional knowledge that powered AI-enabled workflows and tools for the news app team. As an <mark>Innovation Fellow</mark> at <mark>IU Innovates</mark>, I worked with student founders to turn their ideas into <mark>fundable MVPs</mark>. I then joined <mark>Elevate Ventures</mark> as a Venture Fellow, doing <mark>commercial due diligence</mark> on an early-stage start-up. Most recently, I completed a strategy consulting project with <mark>Heritage Group Ventures</mark>.</p>
            </div>
          </article>

          <article className="chap">
            <div className="when"><span className="yr">Chapter two</span><span className="hand">What I’m passionate about lately</span></div>
            <div className="what"><ul className="ab-list">{passions.map(p => <li key={p}>{p}</li>)}</ul></div>
          </article>

          <article className="chap">
            <div className="when"><span className="yr">Chapter three</span><span className="hand">Personal index</span></div>
            <div className="what">
              <dl className="index">{personalIndex.map(r => <div key={r.k}><dt>{r.k}</dt><dd>{r.v}</dd></div>)}</dl>
            </div>
          </article>

          <article className="chap">
            <div className="when"><span className="yr">Chapter four</span><span className="hand">Say hello</span></div>
            <div className="what">
              <p>I’m recruiting for product and business strategy roles for 2027. I’m always happy to talk about AI, products, emerging markets and women in technology.</p>
              <div className="btns">
                <a className="btn solid" href={`mailto:${site.email}`}>Email me</a>
                <a className="btn" href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                <a className="btn" href={site.resume} target="_blank" rel="noopener">Resume</a>
              </div>
            </div>
          </article>

          <div className="pn" style={{ paddingTop: 24 }}>
            <Link className="prev" href="/#builds"><span className="arrow"><Arrow /></span><div><span className="kick">Previous</span><b>Things I’ve built</b></div></Link>
            <Link className="next" href="/#work"><div><span className="kick">Next</span><b>Selected work</b></div><span className="arrow"><Arrow /></span></Link>
          </div>
          <Footer style={{ marginTop: 0, marginBottom: 40 }} />
        </div>
        <AboutTrail />
      </main>
    </>
  );
}
