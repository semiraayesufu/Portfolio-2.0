import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { Carousel } from '@/components/Builds';
import { builds, resourceGroups, p4hReasons } from '@/lib/content';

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
            <p className="res-lede">Five Claude skills that turn hours of repeat work into one request. The Notion templates I built to prepare for the GRE, pack for Umrah and run a job search. The MBA Playbook, my business school toolkit. And Path4Her, the community helping women and girls into tech.</p>
            <nav className="res-jump" aria-label="Resource categories">
              {resourceGroups.map(g => <a key={g.id} href={`#${g.id}`} className="pbar-tab">{g.title}</a>)}
            </nav>
          </header>

          {resourceGroups.map(g => (
            <section key={g.id} id={g.id} className="res-sec" aria-labelledby={`${g.id}-h`}>
              <div className="res-intro">
                <p className="ab3-k">{g.kicker}</p>
                <h2 id={`${g.id}-h`} className="arch-title">{g.title}</h2>
                <p className="arch-blurb">{g.blurb}</p>
                {g.id === 'workflows' && <p className="res-note">To install one, download its folder from GitHub and upload it under Skills in Claude’s settings, or place it in <code>~/.claude/skills</code> for Claude Code.</p>}
              </div>
              {g.id === 'path4her' && p4h?.shots && (
                <div className="res-p4h">
                  <div className="res-p4h-car">
                    <Carousel shots={p4h.shots} name="Path4Her" stickers={p4h.stickers} />
                    {p4h.credit && <p className="arch-credit">{p4h.credit}</p>}
                  </div>
                  <div className="res-why">
                    <h3>Why join the newsletter</h3>
                    <ul>{p4hReasons.map(r => <li key={r.t}><b>{r.t}</b><span>{r.d}</span></li>)}</ul>
                  </div>
                </div>
              )}
              <ul className={`res-grid${g.items.length === 2 ? ' two' : ''}`}>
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
              </ul>
            </section>
          ))}
        </div>
        <SiteFooter />
      </main>
    </>
  );
}
