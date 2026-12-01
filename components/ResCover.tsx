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
  return (
    <div className="rc rc-workflows" aria-hidden="true">
      <span className="rc-k">Claude skills</span>
      <ul>{skills.map(s => <li key={s.name}>{s.name}</li>)}</ul>
    </div>
  );
}
