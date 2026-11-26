/* "I've worked with" logo strip under the introduction, after ajanwachuku.work.
   Logos are drawn as one-colour silhouettes so they sit evenly on the dark page. */
import { workedWith } from '@/lib/content';

export default function WorkedWith() {
  const row = (hidden: boolean) => (
    <ul className="ww-row" aria-hidden={hidden || undefined}>
      {workedWith.map(l => (
        <li key={l.name} style={{ ['--h' as string]: `${l.h}px`, ['--ar' as string]: l.ar }}>
          {l.mask
            ? <span className="ww-logo" role={hidden ? undefined : 'img'} aria-label={hidden ? undefined : l.name} style={{ WebkitMaskImage: `url(${l.src})`, maskImage: `url(${l.src})` }} />
            : <img className="ww-img" src={l.src} alt={hidden ? '' : l.name} />}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="worked" aria-label="Organisations I have worked with">
      <p className="ww-label">I’ve worked with</p>
      <div className="ww-view"><div className="ww-track">{row(false)}{row(true)}</div></div>
    </div>
  );
}
