/* The numbers behind the work. Sits between the hero and the projects. */

const record = [
  { n: '4+ yrs', d: 'Leading product development and service design across media, fintech, healthcare and ecommerce' },
  { n: '100x', d: 'User growth from 500 to 50,000 as founding PM of a peer-to-peer payments platform' },
  { n: '$7M', d: 'Platform revenue at Selar, tripled with product experiences I helped launch' },
  { n: '50%', d: 'Faster AI workflow setup at The New York Times' },
  { n: '$6.5B', d: 'Government investment portfolio moved onto digital workflows' },
  { n: '2,000+', d: 'Women and girls reached by Path4Her across five locations in Africa' },
];

export default function Record() {
  return (
    <div className="rec">
      <p className="rec-k" id="record-h">The record</p>
      <ul className="rec-grid" aria-labelledby="record-h">
        {record.map(r => <li key={r.n}><b>{r.n}</b><span>{r.d}</span></li>)}
      </ul>
    </div>
  );
}
