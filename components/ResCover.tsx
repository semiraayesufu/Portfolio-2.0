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
  const slug = (n: string) => '/' + n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  return (
    <div className="rc rc-skills" aria-hidden="true">
      <span className="rk-top"><span>~/.claude/skills</span><span>free</span></span>
      <ul className="rk-list">{skills.map((s, i) => <li key={s.name} style={{ ['--i' as string]: i }}><span className="rk-p">&gt;</span>{slug(s.name)}</li>)}</ul>
      <b className="rk-big">Skills<i /></b>
    </div>
  );
}
