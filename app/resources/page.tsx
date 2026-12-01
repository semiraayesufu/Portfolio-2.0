import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ResCover from '@/components/ResCover';
import { Carousel } from '@/components/Builds';
import { articles, builds, resourceGroups, site } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Resources | Semira Yesufu',
  description: 'Path4Her, my writing, free Claude skills, Notion templates and The MBA Playbook, the tools behind my work, shared for yours.',
  alternates: { canonical: '/resources/' },
  openGraph: { title: 'Resources | Semira Yesufu', description: 'Path4Her, my writing, free Claude skills, Notion templates and The MBA Playbook, the tools behind my work, shared for yours.', url: 'https://semirayesufu.com/resources/', images: ['/og.jpg'] },
};

const Go = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

/* Each resource is one calm entry, after sheistheaisha.com/resources: a picture, a name, a line or two and plain links */
export default function ResourcesPage() {
  const p4h = builds.find(b => b.name === 'Path4Her');
  const g = (id: string) => resourceGroups.find(x => x.id === id)!;
  const links = (id: string) => (
    <ul className="rs-links">
      {g(id).items.map(r => (
        <li key={r.name}><a href={r.href} target="_blank" rel="noopener"><span><b>{r.name}</b><em>{r.body}</em></span><Go /></a></li>
      ))}
    </ul>
  );
  return (
    <>
      <SiteHeader current="Resources" />
      <main id="main" className="ct-page res-page">
        <div className="wrap">
          <header className="ab5-hero pp-hero">
            <p className="ab5-kick"><span className="hl">Resources</span></p>
            <h1 className="ab5-name ab5-roles"><span className="r-build">Do more,</span> <span className="r-design">be more</span></h1>
            <p className="pp-desc">The community, writing, workflows and templates behind my work, shared for yours.</p>
          </header>

          <section id="path4her" className="rs-entry" aria-labelledby="path4her-h">
            <div className="rs-media">{p4h?.shots && <Carousel shots={p4h.shots} name="Path4Her" stickers={p4h.stickers} />}{p4h?.credit && <p className="arch-credit">{p4h.credit}</p>}</div>
            <div className="rs-text">
              <p className="ab3-k">{g('path4her').kicker}</p>
              <h2 id="path4her-h" className="arch-title">Path4Her</h2>
              <p className="arch-blurb">The nonprofit I founded to equip young women and girls with AI and tech literacy skills. It has reached <span className="hl hl-pink">more than 2,000 women and girls</span> across five locations in Africa.</p>
              <div className="res-btns">
                {[...g('path4her').items].reverse().map(r => <a key={r.name} className={`res-btn${r.cta === 'Subscribe' ? ' solid' : ''}`} href={r.href} target="_blank" rel="noopener">{r.cta === 'Subscribe' ? 'Subscribe to the newsletter' : r.cta} <Go /></a>)}
              </div>
            </div>
          </section>

          <section id="writing" className="rs-entry" aria-labelledby="writing-h">
            <div className="rs-media"><ResCover kind="writing" /></div>
            <div className="rs-text">
              <p className="ab3-k">Writing</p>
              <h2 id="writing-h" className="arch-title">Notes on AI, money and careers</h2>
              <p className="arch-blurb">I have <span className="hl hl-violet">over 7,000 followers</span> across LinkedIn and Medium, where I share insights on AI, financial literacy and personal growth.</p>
              <ul className="rs-links">
                {articles.slice(0, 3).map(a => (
                  <li key={a.title}><a href={a.href} target="_blank" rel="noopener"><span><b>{a.title}</b><em>{a.mins} min read, {a.year}</em></span><Go /></a></li>
                ))}
              </ul>
              <a className="rs-more" href={site.medium} target="_blank" rel="noopener">Read more on Medium <Go /></a>
            </div>
          </section>

          <section id="workflows" className="rs-entry" aria-labelledby="workflows-h">
            <div className="rs-media"><ResCover kind="workflows" /></div>
            <div className="rs-text">
              <p className="ab3-k">{g('workflows').kicker}</p>
              <h2 id="workflows-h" className="arch-title">{g('workflows').title}</h2>
              <p className="arch-blurb">{g('workflows').blurb}</p>
              {links('workflows')}
              <p className="res-note">To install one, download its folder from GitHub and upload it under Skills in Claude’s settings, or place it in <code>~/.claude/skills</code> for Claude Code.</p>
            </div>
          </section>

          <section id="templates" className="rs-entry" aria-labelledby="templates-h">
            <div className="rs-media"><img src="/assets/builds/job-bundle.webp" alt="The job search bundle in Notion" loading="lazy" /></div>
            <div className="rs-text">
              <p className="ab3-k">{g('templates').kicker}</p>
              <h2 id="templates-h" className="arch-title">{g('templates').title}</h2>
              <p className="arch-blurb">{g('templates').blurb}</p>
              {links('templates')}
            </div>
          </section>

          <section id="playbook" className="rs-entry" aria-labelledby="playbook-h">
            <div className="rs-media"><img src="/assets/builds/mba-playbook.webp" alt="The MBA Playbook, business school sketched out" loading="lazy" /></div>
            <div className="rs-text">
              <p className="ab3-k">{g('playbook').kicker}</p>
              <h2 id="playbook-h" className="arch-title">{g('playbook').title}</h2>
              <p className="arch-blurb">{g('playbook').blurb}</p>
              <a className="rs-more" href={g('playbook').items[0].href} target="_blank" rel="noopener">Open the playbook <Go /></a>
            </div>
          </section>
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
