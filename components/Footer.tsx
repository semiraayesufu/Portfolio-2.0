'use client';
import { useEffect, useState } from 'react';

/* the year is read in the browser, so the copyright rolls over on its own each January */
export default function Footer({ style }: { style?: React.CSSProperties }) {
  const [year, setYear] = useState(2026);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return (
    <footer className="foot" style={style}>
      <span>© {year} Semira Yesufu</span>
      <span className="foot-motion">Animations play on desktop.</span>
    </footer>
  );
}
