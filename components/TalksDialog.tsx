'use client';
/* Every talk in a dialog over the page, so the About page shows five and the rest stay one click away */
import { useRef } from 'react';

type Talk = { year: string; title: string; host: string };

export default function TalksDialog({ talks }: { talks: Talk[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const years = [...new Set(talks.map(t => t.year))];
  const open = () => { ref.current?.showModal(); document.documentElement.classList.add('dlg-open'); };
  const close = () => { ref.current?.close(); };
  return (
    <>
      <button type="button" className="sp-all" onClick={open}>View all {talks.length} talks <span aria-hidden="true">→</span></button>
      <dialog ref={ref} className="sp-dlg" aria-labelledby="sp-dlg-h" onClose={() => document.documentElement.classList.remove('dlg-open')}
        onClick={e => { if (e.target === ref.current) close(); }}>
        <div className="sp-dlg-in">
          <header className="sp-dlg-head">
            <h2 id="sp-dlg-h">Every talk since 2022</h2>
            <button type="button" className="sp-dlg-x" onClick={close} aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          </header>
          <div className="sp-dlg-body" data-lenis-prevent>
            {years.map(y => (
              <section key={y} className="sp-yr">
                <h3>{y}</h3>
                <ul>{talks.filter(t => t.year === y).map(t => <li key={t.title}><span className="sp-title">{t.title}</span><span className="sp-meta">{t.host}</span></li>)}</ul>
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
