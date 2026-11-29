/* Writing: same archive layout as Things I've built. Each row goes straight to the article. */
import { articles, site } from '@/lib/content';

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

export default function Writing() {
  return (
    <div className="arch">
      <div className="arch-intro">
        <h2 className="arch-title">Writing</h2>
        <p className="arch-blurb">I have <span className="hl hl-violet">over 7,000 followers</span> across LinkedIn and Medium, where I share insights on AI, financial literacy and personal growth.</p>
      </div>
      <div>
        <ul className="arch-list">
          {articles.map(a => (
            <li key={a.title} className="arch-row">
              <a className="arch-head wr-head" href={a.href} target="_blank" rel="noopener">
                <span className="arch-name">{a.title}</span>
                <span className="arch-what">{a.mins} min read</span>
                <span className="arch-tag">{a.year}</span>
                <Go />
              </a>
            </li>
          ))}
        </ul>
        <a className="arch-link wr-more" href={site.medium} target="_blank" rel="noopener">Read more on Medium <Go /></a>
      </div>
    </div>
  );
}
