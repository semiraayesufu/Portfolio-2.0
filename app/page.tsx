import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import SideNav from '@/components/SideNav';
import Lines from '@/components/Lines';
import Footer from '@/components/Footer';
import Arrow from '@/components/Arrow';
import Talks from '@/components/Talks';
import Poster from '@/components/Poster';
import BigHeading from '@/components/BigHeading';
import { builds, site, voices, work, writing, type Tile } from '@/lib/content';

function WorkTile({ t }: { t: Tile }) {
  const cls = `tile${t.wide ? ' wide' : ''} c-${t.hue} wipe`;
  const inner = (
    <>
      <div className="art">
        {t.note && <span className="note">{t.note}</span>}
        <h4>{t.title}</h4>
        {t.big && <span className="big" aria-hidden="true">{t.big}</span>}
      </div>
      <p className="cap"><b>{t.org}</b> <span>/ {t.role}</span><span className="go">{t.href ? 'Read the case study' : 'Case study soon'}</span></p>
    </>
  );
  return t.href ? <a className={cls} href={t.href} target="_blank" rel="noopener">{inner}</a> : <div className={cls}>{inner}</div>;
}

const reach = [
  { href: `mailto:${site.email}`, glyph: '@', label: 'Email', hue: 'blue', ext: false },
  { href: site.linkedin, glyph: 'in', label: 'LinkedIn', hue: 'pink', ext: true },
  { href: site.medium, glyph: 'M', label: 'Medium', hue: 'violet', ext: true },
  { href: site.resume, glyph: 'CV', label: 'Resume', hue: 'green', ext: true },
];

export default function Home() {
  return (
    <>
      <SiteHeader home />
      <main>
        <Hero />
        <Poster />
        <div className="layout">
          <SideNav />
          <div className="main">
            <section className="section" id="work">
              {work.map(g => (
                <div className="work-group" key={g.id} id={g.id}>
                  <div className="wg-head rv-rise"><h3>{g.title}</h3><span className="hand">{g.kicker}</span></div>
                  <div className="tiles">{g.tiles.map(t => <WorkTile key={t.org + t.title} t={t} />)}</div>
                </div>
              ))}
            </section>

            <section className="section" id="builds">
              <div className="sec-head big">
                <BigHeading words={[{ t: 'Things' }, { t: 'I’ve', indent: 1.1 }, { t: 'built', indent: 2.2, em: true }]} />
                <div className="rv-rise"><span className="hand">On my own time</span><Lines>A nonprofit, toolkits, a book and a few keepsakes. Each one started as a problem I kept running into.</Lines></div>
              </div>
              <div className="builds">
                {builds.map(b => {
                  const body = (
                    <>
                      <span className="type">{b.type}</span>
                      <h3>{b.title}</h3>
                      <p>{b.body}</p>
                      {b.cta && <span className="more">{b.cta} <Arrow /></span>}
                    </>
                  );
                  const cls = `rv-rise build${b.feature ? ' feature' : ''}`;
                  return b.href
                    ? <a key={b.title} className={cls} href={b.href} target="_blank" rel="noopener">{body}</a>
                    : <div key={b.title} className={cls}>{body}</div>;
                })}
              </div>
            </section>

            <section className="section" id="writing">
              <div className="sec-head big">
                <BigHeading words={[{ t: 'Writing' }, { t: '& talks', indent: 1.6, em: true }]} />
                <div className="rv-rise"><span className="hand">Where I share what I learn</span><Lines>I write about AI, careers and money, and I have given more than 30 talks and workshops since 2022.</Lines></div>
              </div>
              <div className="channels rv-rise">
                {writing.map(w => {
                  const inner = <><b>{w.name}</b><span>{w.about}</span>{w.href && <span className="arr">↗</span>}</>;
                  return w.href
                    ? <a key={w.name} className="channel" href={w.href} target="_blank" rel="noopener">{inner}</a>
                    : <div key={w.name} className="channel">{inner}</div>;
                })}
              </div>
              <h3 className="talks-head rv-rise">Talks and workshops</h3>
              <Talks />
              <p className="talks-book rv-rise">Booking a talk or workshop? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
            </section>

            <section className="section" id="words">
              <div className="sec-head rv-rise"><h2>Kind <em>words</em></h2><div><span className="hand">From people I’ve worked with</span></div></div>
              <div className="voices">
                {voices.map(v => (
                  <figure className="voice rv-rise" key={v.name}>
                    <blockquote>“{v.quote}”</blockquote>
                    <figcaption><b>{v.name}</b><span>{v.role}</span></figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="contact" id="contact">
              <span className="hand">Working on a hard problem?</span>
              <h2 className="rv-rise"><a href={`mailto:${site.email}`}>Let’s <em>talk</em></a></h2>
              <p style={{ marginTop: 14, color: 'var(--muted)' }}>{site.email}</p>
              <ul className="reach rv-rise">
                {reach.map(r => {
                  const face = <><span className="glyph">{r.glyph}</span><span className="lbl">{r.label}</span><span className="arr">↗</span></>;
                  return (
                    <li key={r.label}>
                      <a href={r.href} {...(r.ext ? { target: '_blank', rel: 'noopener' } : {})}>
                        <span className="face">{face}</span>
                        <span className={`fill c-${r.hue}`} aria-hidden="true">{face}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="pn" style={{ paddingTop: 'clamp(40px,6vw,64px)' }}>
                <Link className="next solo" href="/about/"><div><span className="kick">Next</span><b>About me</b></div><span className="arrow"><Arrow /></span></Link>
              </div>
              <Footer />
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
