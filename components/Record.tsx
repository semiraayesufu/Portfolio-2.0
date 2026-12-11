/* The numbers behind the work: one result for each of the three lenses in the intro. Sits between the hero and the projects. */

const record = [
  { lens: 'Builder', tone: 'green', n: '100x', d: 'User growth from 500 to 50,000 as founding PM of a peer-to-peer payments platform' },
  { lens: 'Designer', tone: 'pink', n: '$7M', d: 'In creator earnings at Selar, through experiences I designed for 240,000 African creators' },
  { lens: 'Strategist', tone: 'violet', n: '50%', d: 'Faster AI workflow setup at The New York Times, as AI Strategist' },
];

export default function Record() {
  return (
    <div className="rec">
      <p className="rec-k" id="record-h">The record</p>
      <ul className="rec-grid" aria-labelledby="record-h">
        {record.map(r => <li key={r.n} className={`rec-${r.tone}`}><em className="rec-lens">{r.lens}</em><b>{r.n}</b><span>{r.d}</span></li>)}
      </ul>
    </div>
  );
}
