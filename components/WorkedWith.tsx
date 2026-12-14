/* "Worked With" logo row under the name. A still row of one-colour silhouettes.
   On hover each logo shows its own brand colour. */
import { workedWith } from '@/lib/content';

export default function WorkedWith() {
  return (
    <div className="worked">
      <p className="ww-label" id="ww-label">Worked With</p>
      <ul className="ww-row" aria-labelledby="ww-label">
        {workedWith.map((l, i) => (
          <li key={l.name} className={l.hover ? 'has-hover' : undefined}
            style={{ ['--h' as string]: `${l.h}px`, ['--ar' as string]: l.ar, ['--i' as string]: i, ['--brand' as string]: l.brand ?? 'var(--ink)', ['--brand-l' as string]: l.brandLight ?? l.brand ?? 'var(--ink)' }}>
            {l.mask
              ? <span className="ww-logo" role="img" aria-label={l.name} style={{ WebkitMaskImage: `url(${l.src})`, maskImage: `url(${l.src})` }} />
              : <img className="ww-img" src={l.src} alt={l.name} />}
            {l.hover && <img className={`ww-color${l.hoverLight ? ' on-dark' : ''}`} src={l.hover} alt={`${l.name} logo in colour`} aria-hidden="true" loading="lazy" />}
            {l.hoverLight && <img className="ww-color on-light" src={l.hoverLight} alt={`${l.name} logo in colour`} aria-hidden="true" loading="lazy" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
