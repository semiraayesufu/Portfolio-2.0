/* "Worked With" logo row above the introduction. A still row, left-aligned with the text.
   Logos are drawn as one-colour silhouettes so they sit evenly on the dark page. */
import { workedWith } from '@/lib/content';

export default function WorkedWith() {
  return (
    <div className="worked">
      <p className="ww-label" id="ww-label">Worked With</p>
      <ul className="ww-row" aria-labelledby="ww-label">
        {workedWith.map((l, i) => (
          <li key={l.name} style={{ ['--h' as string]: `${l.h}px`, ['--ar' as string]: l.ar, ['--i' as string]: i }}>
            {l.mask
              ? <span className="ww-logo" role="img" aria-label={l.name} style={{ WebkitMaskImage: `url(${l.src})`, maskImage: `url(${l.src})` }} />
              : <img className="ww-img" src={l.src} alt={l.name} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
