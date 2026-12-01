import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { Carousel } from '@/components/Builds';
import { builds, resourceGroups } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Resources | Semira Yesufu',
  description: 'Free Claude skills, Notion templates, The MBA Playbook and Path4Her, the tools behind my work, shared for yours.',
  alternates: { canonical: '/resources/' },
  openGraph: { title: 'Resources | Semira Yesufu', description: 'Free Claude skills, Notion templates, The MBA Playbook and Path4Her, the tools behind my work, shared for yours.', url: 'https://semirayesufu.com/resources/', images: ['/og.jpg'] },
};

const Go = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

export default function ResourcesPage() {
  const p4h = builds.find(b => b.name === 'Path4Her');
  return (
    <>
      <SiteHeader current="Resources" />
      <main id="main" className="ct-page res-page">
        <div className="wrap">
          <header className="res-cover">
            <p className="ct-kick">Resources</p>
            <h1 className="res-h1">The shortcuts behind my work, <span className="hl">free for yours</span></h1>
            <p className="res-lede">Path4Her, the community I founded to help women and girls into tech. Five Claude skills that turn hours of repeat work into one request. The Notion templates I built to prepare for the GRE, pack for Umrah and run a job search. And The MBA Playbook, my business school toolkit.</p>
            <nav className="res-jump" aria-label="Resource categories">
              {resourceGroups.map(g => <a key={g.id} href={`#${g.id}`} className="pbar-tab">{g.title}</a>)}
            </nav>
          </header>

          {resourceGroups.map(g => (
            <section key={g.id} id={g.id} className="res-sec" aria-labelledby={`${g.id}-h`}>
              <div className="res-intro">
                <p className="ab3-k">{g.kicker}</p>
                <h2 id={`${g.id}-h`} className="arch-title">{g.title}</h2>
                <p className="arch-blurb">{g.id === 'path4her' ? <>The nonprofit I founded to equip young women and girls with AI and tech literacy skills. It has reached <span className="hl hl-pink">more than 2,000 women and girls</span> across five locations in Africa.</> : g.blurb}</p>
                {g.id === 'workflows' && <p className="res-note">To install one, download its folder from GitHub and upload it under Skills in Claude’s settings, or place it in <code>~/.claude/skills</code> for Claude Code.</p>}
              </div>
              {g.id === 'path4her' && p4h?.shots && (
                <div className="res-p4h-car">
                  <Carousel shots={p4h.shots} name="Path4Her" stickers={p4h.stickers} />
                  {p4h.credit && <p className="arch-credit">{p4h.credit}</p>}
                  <div className="res-btns">
                    {[...g.items].reverse().map(r => <a key={r.name} className={`res-btn${r.cta === 'Subscribe' ? ' solid' : ''}`} href={r.href} target="_blank" rel="noopener">{r.cta === 'Subscribe' ? 'Subscribe to the newsletter' : r.cta} <Go /></a>)}
                  </div>
                </div>
              )}
              {g.id !== 'path4her' && <ul className={`res-grid${g.items.length === 2 ? ' two' : ''}`}>
                {g.items.map(r => (
                  <li key={r.name}>
                    <a className="res-card" href={r.href} target="_blank" rel="noopener">
                      <span className="res-type">{r.type}{r.price ? <em>{r.price}</em> : null}</span>
                      <b className="res-name">{r.name}</b>
                      <span className="res-body">{r.body}</span>
                      <span className="res-cta">{r.cta} <Go /></span>
                    </a>
                  </li>
                ))}
              </ul>}
            </section>
          ))}
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
