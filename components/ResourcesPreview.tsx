/* Home: "Beyond the 9 to 5" now previews the Resources page, in the same archive layout as Writing. */
import Link from 'next/link';
import { resourceGroups } from '@/lib/content';

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

const picks: [string, string][] = [
  ['workflows', 'Deck builder'], ['workflows', 'Scroll storytelling'], ['workflows', 'Weekly report'],
  ['templates', 'Job search tracker'], ['templates', 'The MBA Playbook'], ['path4her', 'Path4HerHQ newsletter'],
];

export default function ResourcesPreview() {
  const rows = picks.map(([g, n]) => { const grp = resourceGroups.find(x => x.id === g)!; return { g, grp, r: grp.items.find(i => i.name === n)! }; });
  return (
    <div className="arch">
      <div className="arch-intro">
        <h2 className="arch-title">Beyond the 9 to 5</h2>
        <p className="arch-blurb">Beyond building products and processes, I want to help others do more and be more. Today, that looks like <span className="hl">free tools for your work</span> and a nonprofit for young women and girls in tech.</p>
      </div>
      <div>
        <ul className="arch-list">
          {rows.map(({ g, r }) => (
            <li key={r.name} className="arch-row">
              <Link className="arch-head wr-head" href={`/resources/#${g}`}>
                <span className="arch-name">{r.name}</span>
                <span className="arch-what">{r.type}</span>
                <span className="arch-tag">{r.price ?? ''}</span>
                <Go />
              </Link>
            </li>
          ))}
        </ul>
        <Link className="arch-link wr-more" href="/resources/">Explore all resources <Go /></Link>
      </div>
    </div>
  );
}
