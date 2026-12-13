/* Typographic covers for resources that have no picture of their own */
import { articles, resourceGroups } from '@/lib/content';

export default function ResCover({ kind }: { kind: 'writing' | 'workflows' }) {
  if (kind === 'writing') return (
    <div className="rc rc-writing" aria-hidden="true">
      <span className="rc-k">Latest on Medium</span>
      <b>{articles[0].title}</b>
      <span className="rc-foot">{articles[0].mins} min read</span>
    </div>
  );
  const skills = resourceGroups.find(g => g.id === 'workflows')?.items ?? [];
  const tones = ['green', 'pink', 'violet', 'sun'];
  const icons: Record<string, React.ReactNode> = {
    'Deck builder': <><rect x="3" y="5" width="18" height="12" rx="1.5" /><path d="M12 17v3M8 20h8M7 13l3-3 2 2 4-4" /></>,
    'Scroll storytelling': <><path d="M4 17c3-6 6-6 8-2s5 4 8-4" /><path d="M16 7h4v4" /></>,
    'Weekly report': <><path d="M6 3h9l3 3v15H6z" /><path d="M9 10h6M9 14h6M9 18h3" /></>,
    'File cleanup': <><path d="M3 7h6l2 2h10v10H3z" /><path d="M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /></>,
  };
  return (
    <div className="rc rc-skills" aria-hidden="true">
      <span className="rk-top"><span>Claude skills</span><span>Free to use</span></span>
      <ul className="rk-grid">{skills.map((s, i) => (
        <li key={s.name} className={`rk-${tones[i % tones.length]}`} style={{ ['--i' as string]: i }}>
          <svg viewBox="0 0 24 24">{icons[s.name]}</svg>
          <b>{s.name}</b>
        </li>
      ))}</ul>
      <span className="rk-ask"><span className="rk-txt">Turn my notes into a pitch deck<i /></span><span className="rk-send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></svg></span></span>
    </div>
  );
}
