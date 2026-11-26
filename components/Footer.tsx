export default function Footer({ style }: { style?: React.CSSProperties }) {
  return (
    <footer className="foot" style={style}>
      <span>© {new Date().getFullYear()} Semira Yesufu. Built with Claude.</span>
    </footer>
  );
}
