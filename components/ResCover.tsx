/* Typographic covers for resources that have no picture of their own */
import { articles } from '@/lib/content';

export default function ResCover({ kind }: { kind: 'writing' | 'workflows' }) {
  if (kind === 'writing') return (
    <div className="rc rc-writing" aria-hidden="true">
      <span className="rc-k">Latest on Medium</span>
      <b>{articles[0].title}</b>
      <span className="rc-foot">{articles[0].mins} min read</span>
    </div>
  );
  return (
    <div className="rc rc-recipe" aria-hidden="true">
      <div className="rr-card"><b className="rr-title">AI-enabled workflows</b></div>
    </div>
  );
}
