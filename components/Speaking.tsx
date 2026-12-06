/* Speaking: five standout talks, the press kit and every talk in a dialog */
import TalksDialog from '@/components/TalksDialog';
import { talks, featuredTalks, pressKit } from '@/lib/content';

export default function Speaking() {
  return (
    <section className="ab3-sec ab5-ruled" aria-labelledby="speak-h">
    <div className="arch">
      <div className="arch-intro">
        <p className="ab3-k"><span className="hl hl-pink">Speaking</span></p>
        <h2 id="speak-h" className="arch-title sp-h">A committed<br />yapper</h2>
        <p className="arch-blurb">I’ve given 30+ talks on tech careers, personal finance and women in tech, at universities, tech conferences and communities across Africa and the US.</p>
        <p className="arch-blurb">Open to speaking at your event. My <a className="sp-link" href={pressKit} target="_blank" rel="noopener">press kit</a> has my bio, headshots and contact details.</p>
      </div>
      <div>
        <ul className="sp-list">
          {featuredTalks.map(n => talks.find(t => t.title === n)!).map(t => (
            <li key={t.title} className="sp-item"><span className="sp-title">{t.title}</span><span className="sp-meta">{t.host}, {t.year}</span></li>
          ))}
        </ul>
        <TalksDialog talks={talks} />
      </div>
    </div>
          </section>
  );
}
