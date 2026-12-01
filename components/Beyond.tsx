/* Home: Beyond the 9 to 5. One tile per kind of resource, each opening its section on the Resources page */
import Link from 'next/link';
import { beyond } from '@/lib/content';
import ResCover from '@/components/ResCover';

const Go = () => <svg className="wr-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>;

export default function Beyond() {
  return (
    <div className="by">
      <div className="by-head">
        <h2 className="arch-title">Beyond the 9 to 5</h2>
        <p className="arch-blurb">Beyond building products and processes, I want to be a beacon of hope for others to do more and be more. These are the ways I share what I know.</p>
      </div>
      <ul className="by-grid">
        {beyond.map(b => (
          <li key={b.id}>
            <Link className="by-tile" href={`/resources/#${b.id}`}>
              <span className={`by-media${'fit' in b && b.fit === 'contain' ? ' contain' : ''}`}>{b.image ? <img src={b.image} alt="" loading="lazy" /> : <ResCover kind={b.cover as 'writing' | 'workflows'} />}</span>
              <b className="by-name">{b.name}</b>
              <span className="by-line">{b.line}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className="arch-link wr-more by-all" href="/resources/">See all resources <Go /></Link>
    </div>
  );
}
