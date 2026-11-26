'use client';
import { useState } from 'react';
import { talks } from '@/lib/content';

const SHOW = 8;

export default function Talks() {
  const [all, setAll] = useState(false);
  const list = all ? talks : talks.slice(0, SHOW);
  return (
    <div className="talks">
      <ol className="talk-list">
        {list.map((t, i) => (
          <li key={t.title} className="talk">
            <span className="talk-yr">{i === 0 || list[i - 1].year !== t.year ? `’${t.year.slice(2)}` : ''}</span>
            <span className="talk-title">{t.title}</span>
            <span className="talk-host">{t.host}</span>
          </li>
        ))}
      </ol>
      <button className="btn talk-more" type="button" onClick={() => setAll(v => !v)} aria-expanded={all}>
        {all ? 'Show fewer' : `Show all ${talks.length} talks`}
      </button>
    </div>
  );
}
