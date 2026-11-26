/* Who I am right now, then the numbers behind the work. Sits between the hero and the projects. */
const now = [
  { k: 'Currently', v: 'MBA candidate at Kelley School of Business' },
  { k: 'Previously', v: 'AI Strategist at The New York Times' },
  { k: 'Founder', v: 'Path4Her, a tech and AI literacy nonprofit' },
];

const record = [
  { n: '4+ yrs', d: 'Building products across media, fintech, healthcare and enterprise' },
  { n: '100x', d: 'User growth from 500 to 50,000 as founding PM of a peer-to-peer payments platform' },
  { n: '$7M', d: 'Platform revenue at Selar, tripled with product experiences I helped launch' },
  { n: '$6.5B', d: 'Government investment portfolio moved onto digital workflows' },
  { n: '50%', d: 'Faster AI workflow setup at The New York Times' },
  { n: '5M+', d: 'Residents given secure digital ID access in a Gates Foundation-supported programme' },
  { n: '2,000+', d: 'Women and girls reached by Path4Her across five locations' },
  { n: '7,000+', d: 'Followers across LinkedIn and Medium' },
];

export default function Record() {
  return (
    <div className="rec">
      <dl className="rec-now">
        {now.map(x => <div key={x.k}><dt>{x.k}</dt><dd>{x.v}</dd></div>)}
      </dl>
      <p className="rec-k" id="record-h">The record</p>
      <ul className="rec-grid" aria-labelledby="record-h">
        {record.map(r => <li key={r.n}><b>{r.n}</b><span>{r.d}</span></li>)}
      </ul>
    </div>
  );
}
