/* Contact: one block used at the end of the home page and on /contact.
   Links show a short summary of what you'll find there on hover or focus. */
import { site } from '@/lib/content';

const CV_PDF = 'https://docs.google.com/document/d/1vtkdFNdGjAIQ-ZkoBs7pWNnW5DEOTHTKMo3Rb1MbFZQ/export?format=pdf';

const services = [
  { name: 'Product management', note: 'Discovery, roadmaps and shipping 0 to 1 and 1 to n products' },
  { name: 'AI strategy and enablement', note: 'AI use cases, context engineering and helping teams adopt AI tools' },
  { name: 'Business strategy and operations', note: 'Market sizing, due diligence and commercialisation' },
];

const elsewhere: { name: string; handle: string; hover?: string; href: string }[] = [
  { name: 'LinkedIn', handle: 'Semira Yesufu', hover: 'Notes from business school, product and applied AI', href: site.linkedin },
  { name: 'Medium', handle: '@semirayesufu', hover: 'Essays on AI, careers and personal growth', href: site.medium },
  { name: 'GitHub', handle: '@semiraayesufu', hover: 'Prototypes, AI tools and this website', href: site.github },
  { name: 'Press kit', handle: 'Bio and headshots', hover: 'For events and media', href: 'https://drive.google.com/drive/folders/1QfGub7SRknIdxdRsUIGR8Ppr9RnTDRyj' },
];

export default function Contact({ as = 'h2' }: { as?: 'h1' | 'h2' }) {
  const H = as;
  return (
    <div className="ct">
      <p className="ct-kick">Let’s work together</p>
      <H className="ct-head">Contact</H>
      <p className="ct-lede">Open to 2027 full-time roles across product, applied AI, strategy and operations.</p>
      <div className="ct-cols">
        <div>
          <p className="ct-label">Email</p>
          <a className="ct-mail" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="ct-cv" href={CV_PDF} target="_blank" rel="noopener">Download CV <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg></a>
        </div>
        <div>
          <p className="ct-label">What I do</p>
          <ul className="ct-list">
            {services.map(s => <li key={s.name}><b>{s.name}</b><span>{s.note}</span></li>)}
          </ul>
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
