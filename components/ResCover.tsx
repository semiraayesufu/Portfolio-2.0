/* Typographic covers for resources that have no picture of their own */
import { articles } from '@/lib/content';
import { skillBoxSvg } from '@/lib/skill-cover';

export default function ResCover({ kind }: { kind: 'writing' | 'workflows' }) {
  if (kind === 'writing') return (
    <div className="rc rc-writing" aria-hidden="true">
      <span className="rc-k">Latest on Medium</span>
      <b>{articles[0].title}</b>
      <span className="rc-foot">{articles[0].mins} min read</span>
    </div>
  );
  return (
    <div className="rc rc-box" aria-hidden="true">
      <span className="rb-art" dangerouslySetInnerHTML={{ __html: skillBoxSvg }} />
      <b className="rb-title">Tools for the busywork</b>
      <span className="rb-sub">AI-enabled workflows, free to use</span>
    </div>
  );
}
