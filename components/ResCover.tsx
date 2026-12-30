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
      <div className="rr-card">
        <b className="rr-title">Workflow recipes</b>
        <dl>
          <dt>Serves</dt><dd>anyone with repeat work</dd>
          <dt>Prep time</dt><dd>one request</dd>
          <dt>Method</dt><dd>add the skill, then ask</dd>
        </dl>
        <span className="rr-foot">New recipes added over time</span>
      </div>
    </div>
  );
}
