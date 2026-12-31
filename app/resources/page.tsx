import type { Metadata } from 'next';
import SideNav from '@/components/SideNav';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ResCover from '@/components/ResCover';
import { Carousel } from '@/components/Builds';
import { articles, builds, resourceGroups, site } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Resources | Semira Yesufu',
  description: 'Path4Her, free Claude skills and Semira’s Notes, the communities, tools and notes I’m building to help others grow.',
  alternates: { canonical: '/resources/' },
  openGraph: { title: 'Resources | Semira Yesufu', description: 'Path4Her, free Claude skills and Semira’s Notes, the communities, tools and notes I’m building to help others grow.', url: 'https://semirayesufu.com/resources/', images: ['/og.jpg'] },
};

const Go = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;
const Down = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v12M7 12l5 5 5-5M6 20h12" /></svg>;

/* Each resource is one calm entry, after sheistheaisha.com/resources: a picture, a name, a line or two and plain links */
export default function ResourcesPage() {
  const p4h = builds.find(b => b.name === 'Path4Her');
  const g = (id: string) => resourceGroups.find(x => x.id === id)!;
  const links = (id: string) => (
    <ul className="rs-links">
      {g(id).items.map(r => (
        <li key={r.name}>{r.href.startsWith('/download/')
          ? <a href={r.href} aria-label={`Download ${r.name}`}><span><b>{r.name}</b><em>{r.body}</em></span><Down /></a>
          : <a href={r.href} target="_blank" rel="noopener"><span><b>{r.name}</b><em>{r.body}</em></span><Go /></a>}</li>
      ))}
    </ul>
  );
  return (
    <>
      <SiteHeader current="Resources" />
      <SideNav items={[{ id: 'workflows', label: 'AI-enabled workflows' }, { id: 'path4her', label: 'Path4Her' }, { id: 'writing', label: "Semira’s Notes" }]} />
      <main id="main" className="ct-page res-page">
        <div className="wrap">
          <header className="ab5-hero pp-hero">
            <p className="ab5-kick">Resources</p>
            <h1 className="ab5-name ab5-roles"><span className="r-build">Do more,</span> <span className="r-design">be more</span></h1>
            <p className="pp-desc">The communities, tools and notes I’m actively building to help others grow.</p>
          </header>

          <section id="workflows" className="rs-entry" aria-labelledby="workflows-h">
            <div className="rs-media"><ResCover kind="workflows" /><p className="res-note rs-install">Download a skill as a .zip file. In Claude, open Plugins in the sidebar, click Add, then Upload and choose the file.</p></div>
            <div className="rs-text">
              <p className="ab3-k">{g('workflows').kicker}</p>
              <h2 id="workflows-h" className="arch-title">{g('workflows').title}</h2>
              {links('workflows')}
            </div>
          </section>

          <section id="path4her" className="rs-entry" aria-labelledby="path4her-h">
            <div className="rs-media">{p4h?.shots && <Carousel shots={p4h.shots} name="Path4Her" stickers={p4h.stickers} />}{p4h?.credit && <p className="arch-credit">{p4h.credit}</p>}</div>
            <div className="rs-text">
              <p className="ab3-k">{g('path4her').kicker}</p>
              <h2 id="path4her-h" className="arch-title">Path4Her</h2>
              <p className="arch-blurb">A nonprofit that equips young women and girls with AI and tech literacy skills. It has reached more than 2,000 women and girls across five locations in Africa.</p>
              <div className="rs-more-row">
                {g('path4her').items.map(r => r.cta === 'Subscribe'
                  ? <a key={r.name} className="res-btn solid" href={r.href} target="_blank" rel="noopener">Subscribe to the newsletter <Go /></a>
                  : <a key={r.name} className="rs-more" href={r.href} target="_blank" rel="noopener">{r.cta} <Go /></a>)}
              </div>
            </div>
          </section>
          <section id="writing" className="rs-entry" aria-labelledby="writing-h">
            <div className="rs-media"><img src="/assets/builds/notes-polaroids.webp" alt="Three instant photos of Semira laughing and posing in a checked cardigan" loading="lazy" /></div>
            <div className="rs-text">
              <p className="ab3-k">Writing</p>
              <h2 id="writing-h" className="arch-title">Semira’s Notes</h2>
              <p className="arch-blurb">On finance, AI and personal growth. Personal essays and practical notes I share with more than 7,000 followers across LinkedIn and Medium.</p>
              <ul className="rs-links">
                {articles.slice(0, 3).map(a => (
                  <li key={a.title}><a href={a.href} target="_blank" rel="noopener"><span><b>{a.title}</b><em>{a.mins} min read</em></span><Go /></a></li>
                ))}
              </ul>
              <a className="rs-more" href={site.medium} target="_blank" rel="noopener">Read more on Medium <Go /></a>
            </div>
          </section>



        </div>
        <SiteFooter />
      </main>
    </>
  );
}
