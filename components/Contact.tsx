/* Contact: one block used at the end of the home page and on /contact.
   Links show a short summary of what you'll find there on hover or focus. */
import type React from 'react';
import { site } from '@/lib/content';



/* four tiles at the foot of the page, each with the service's own mark */
const tiles: { name: string; handle: string; href: string; icon: React.ReactNode; line?: boolean; brand: string }[] = [
  { name: 'Email', brand: '#EA4335', handle: site.email, href: `mailto:${site.email}`, line: true, icon: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></> },
  { name: 'LinkedIn', brand: '#0A66C2', handle: 'Semira Yesufu', href: site.linkedin, icon: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" /> },
  { name: 'Medium', brand: 'currentColor', handle: '@semirayesufu', href: site.medium, icon: <><ellipse cx="6.6" cy="12" rx="5.6" ry="5.8" /><ellipse cx="16.1" cy="12" rx="2.8" ry="5.4" /><ellipse cx="21.1" cy="12" rx="1" ry="4.9" /></> },
  { name: 'GitHub', brand: 'currentColor', handle: '@semiraayesufu', href: site.github, icon: <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /> },
];


export default function Contact({ as = 'h2' }: { as?: 'h1' | 'h2' }) {
  const H = as;
  return (
    <div className="ct">
      <p className="ct-kick">Let’s work together</p>
      <H className="ct-head">Contact</H>
      <p className="ct-lede">Open to 2027 full-time roles across applied AI, product, strategy and operations.</p>
      <ul className="ct-tiles">
        {tiles.map(x => (
          <li key={x.name}>
            <a className="ct-tile" style={{ ['--brand' as string]: x.brand }} href={x.href} {...(x.line ? {} : { target: '_blank', rel: 'noopener' })} aria-label={`${x.name}, ${x.handle}`}>
              <svg className="ct-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
              <svg className={`ct-ico${x.line ? ' line' : ''}`} viewBox="0 0 24 24" aria-hidden="true">{x.icon}</svg>
              <span className="ct-name">{x.name}<small>{x.handle}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
