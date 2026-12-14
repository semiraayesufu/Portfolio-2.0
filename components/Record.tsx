/* The numbers behind the work, one per lens in the intro, coloured to match. Sits between the hero and the projects. */

const record = [
  { tone: 'green', n: '100x', d: 'User growth. As founding PM, I grew a peer-to-peer payments product from 500 to 50,000 active users in the six months after launch' },
  { tone: 'pink', n: '$7M', d: 'In creator sales on Selar, driven by product experiences I designed for 240,000 creators across Africa' },
  { tone: 'violet', n: '50%', d: 'Faster AI workflow setup at The New York Times, by structuring institutional knowledge for teams to reuse' },
];

export default function Record() {
  return (
    <div className="rec">
      <p className="rec-k" id="record-h">Track record</p>
      <ul className="rec-grid" aria-labelledby="record-h">
        {record.map(r => <li key={r.n} className={`rec-${r.tone}`}><b>{r.n}</b><span>{r.d}</span></li>)}
      </ul>
    </div>
  );
}
