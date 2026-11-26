import { site } from '@/lib/content';
export default function Footer({ style }: { style?: React.CSSProperties }) {
  return (
    <footer className="foot" style={style}>
      <span>© {new Date().getFullYear()} Semira Yesufu. Built with Claude.</span>
      <span className="hand" style={{ fontSize: 19, color: 'var(--c-green)' }}>{site.mantra}</span>
    </footer>
  );
}
