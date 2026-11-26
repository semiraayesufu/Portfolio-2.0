/* "Worked with" strip, after ajanwachuku.work. Text wordmarks until logo files are added. */
import { workedWith } from '@/lib/content';

export default function WorkedWith() {
  const row = (hidden: boolean) => (
    <ul className="ww-row" aria-hidden={hidden || undefined}>
      {workedWith.map(n => <li key={n}>{n}</li>)}
    </ul>
  );
  return (
    <section className="worked" aria-label="Worked with">
      <p className="ww-label">Worked with</p>
      <div className="ww-view"><div className="ww-track">{row(false)}{row(true)}</div></div>
    </section>
  );
}
