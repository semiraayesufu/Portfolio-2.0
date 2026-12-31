import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Arrow from '@/components/Arrow';
import Places from '@/components/Places';
import { fellowships, hobbies, passions, reads, screen, site } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Semira Yesufu',
  description: 'Semira Yesufu is a builder, designer and strategist from Nigeria. Founding PM at Blue Fintech, founder of Path4Her, former AI Strategist at The New York Times and MBA candidate at Kelley School of Business.',
  alternates: { canonical: '/about/' },
};

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

/* an organisation named in running text, with its logo in line, like a business card mention */
const Org = ({ name, icon, mark, ar, h }: { name: string; icon?: string; mark?: string; ar?: number; h?: string }) => mark
  ? <span className="org org-mark" role="img" aria-label={name} style={{ ['--src' as string]: `url(${mark})`, ['--ar' as string]: ar, ...(h ? { height: h, verticalAlign: '-.3em' } : {}) }} />
  : <span className="org"><img src={icon} alt="" aria-hidden="true" />{name}</span>;

export default function About() {
  return (
    <>
      <SiteHeader current="About" />
      <main id="main" className="ab3">
        <div className="wrap">
          {/* hero, after sequoiacap.com/people: centred name, then a ruled two-by-two frame */}
          <header className="ab5-hero">
            <p className="ab5-kick">About</p>
            <h1 className="ab5-name ab5-roles"><span className="r-build">Builder</span>, <span className="r-design">designer</span> and <span className="r-strat">strategist</span></h1>
            <ul className="ab5-social" aria-label="Find me elsewhere">
              <li><a href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg></a></li>
              <li><a href={site.medium} target="_blank" rel="noopener" aria-label="Medium"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="6.6" cy="12" rx="5.6" ry="5.8"/><ellipse cx="16.1" cy="12" rx="2.8" ry="5.4"/><ellipse cx="21.1" cy="12" rx="1" ry="4.9"/></svg></a></li>
              <li><a href={site.github} target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg></a></li>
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
                <p>Give me a laptop and I can disappear for days.</p>
                <p>For as long as I can remember, I’ve loved <span className="hl">tinkering with technology</span> and imagining what it could make possible for me and for others. Once I understand a tool, I start to see how I could put it to work, through software I build, skills I teach and workflows I design.</p>
                <p>Early on, that looked like designing experiences at <Org mark="/assets/logos/selar.png" ar={1.94} h="1.25em" name="Selar" /> that helped <span className="hl hl-pink">240,000 African creators</span> turn their knowledge into products they could sell worldwide, generating <span className="hl">over $7 million</span> in earnings. I then joined <Org icon="/assets/logos/blue.png" name="Blue Fintech" /> as its <span className="hl">founding PM</span> to expand access to mobile payments in Nigeria, and grew peer-to-peer payments from 500 to <span className="hl hl-violet">50,000 active users</span> in six months post-launch.</p>
                <p>Along the way, I saw how few women and girls in Africa had access to technology, let alone the chance to build with it. I founded <Org icon="/assets/builds/logo-path4her.png" name="Path4Her" /> to change that. Through teaching and mentorship, our nonprofit has helped <span className="hl hl-pink">more than 2,000 women and girls</span> build their tech and AI literacy.</p>
                <p>Eventually, knowing how to build wasn’t enough. I wanted to understand the business decisions behind what gets built and why. That curiosity took me to the <Org icon="/assets/logos/iu.svg" name="Kelley School of Business" /> and into AI strategy at <Org mark="/assets/logos/nyt.svg" ar={7.4} name="The New York Times" />. Today, I bring all of that experience into exploring what AI makes possible.</p>
                <p>Underneath it all is the question that first drew me to technology. How can it create meaningful and positive change for others?</p>
              </div>
              <a className="ct-cv ab5-cv" href="https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/export?format=pdf" target="_blank" rel="noopener">Download CV <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg></a>
            </div>
            <div className="ab5-cell ab5-row2">
              <h2 className="ab5-k">Things I’m passionate about lately</h2>
              <ul className="ab5-list ab5-topics">{passions.map(p => <li key={p.topic}><span><b>{p.topic}</b>{p.line}</span></li>)}</ul>
            </div>
          </section>

          {/* personal index, in the site's own archive layout */}
          <section className="ab3-sec ab5-ruled" aria-labelledby="index-h">
            <div className="arch">
              <div className="arch-intro">
                <p className="ab3-k">Personal anecdotes</p>
                <h2 id="index-h" className="arch-title">A personal index</h2>
                <p className="arch-blurb">The fellowships that shaped me, the thinkpieces I keep returning to and what I love outside work.</p>
              </div>
              <div className="ab3-index">
                <div className="ab3-cols">
                  <div>
                    <h3>Fellowships</h3>
                    <ul className="ab3-reads ab3-fellows">
                      {fellowships.map(f => (
                        <li key={f.name}><span>{f.name}
                          {f.marks
                            ? <em className="fl-marks" aria-label={f.by}>{f.marks.map(m => <span key={m.name} className="fl-mark" role="img" aria-label={m.name} style={{ ['--src' as string]: `url(${m.src})`, ['--ar' as string]: m.ar, ['--h' as string]: m.h ?? 1 }} />)}</em>
                            : <em className="fl-by">{f.icon && <img src={f.icon} alt="" aria-hidden="true" />}{f.by}</em>}
                        </span></li>
                      ))}
                    </ul>
                  </div>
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
                    <h3>Movies, shows and podcasts</h3>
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
        <SiteFooter />
      </main>
    </>
  );
}
