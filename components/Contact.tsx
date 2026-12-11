/* Contact: one block used at the end of the home page and on /contact.
   Links show a short summary of what you'll find there on hover or focus. */
import { site } from '@/lib/content';



const elsewhere: { name: string; handle: string; hover?: string; href: string }[] = [
  { name: 'LinkedIn', handle: 'Semira Yesufu', hover: 'Notes from business school, product and applied AI', href: site.linkedin },
  { name: 'Medium', handle: '@semirayesufu', hover: 'Essays on AI, careers and personal growth', href: site.medium },
  { name: 'GitHub', handle: '@semiraayesufu', hover: 'Prototypes, experiments and more', href: site.github },
];

export default function Contact({ as = 'h2' }: { as?: 'h1' | 'h2' }) {
  const H = as;
  return (
    <div className="ct">
      <p className="ct-kick">Let’s work together</p>
      <H className="ct-head">Contact</H>
      <p className="ct-lede">Open to 2027 full-time roles across product, applied AI, business strategy and operations.</p>
      <div className="ct-cols">
        <div>
          <p className="ct-label">Email</p>
          <a className="ct-mail" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div>
          <p className="ct-label">Socials</p>
          <ul className="ct-list">
            {elsewhere.map(e => (
              <li key={e.name}>
                <a className="ct-link" href={e.href} target="_blank" rel="noopener">
                  <b>{e.name}</b>
                  {e.hover
                    ? <span className="ct-swap"><span className="ct-a">{e.handle}</span><span className="ct-b" aria-hidden="true">{e.hover}</span></span>
                    : <span className="ct-swap"><span className="ct-a">{e.handle}</span></span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
