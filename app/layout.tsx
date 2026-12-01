import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SoundProvider } from '@/components/Sound';
import SmoothScroll from '@/components/SmoothScroll';
import Progress from '@/components/Progress';
import Reveal from '@/components/Reveal';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL('https://semirayesufu.com'),
  title: 'Semira Yesufu | Builder, Designer and Strategist',
  description: "I bring a builder’s mindset, a designer’s touch and a strategist’s sense to every business problem. MBA candidate at Kelley School of Business and former AI Strategist at The New York Times.",
  alternates: { canonical: '/' },
  authors: [{ name: 'Semira Yesufu', url: 'https://semirayesufu.com' }],
  creator: 'Semira Yesufu',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    type: 'website',
    url: 'https://semirayesufu.com',
    siteName: 'Semira Yesufu',
    title: 'Semira Yesufu | Builder, Designer and Strategist',
    description: "I bring a builder’s mindset, a designer’s touch and a strategist’s sense to every business problem. MBA candidate at Kelley School of Business and former AI Strategist at The New York Times.",
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Semira Yesufu, builder, designer and strategist' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Semira Yesufu | Builder, Designer and Strategist',
    description: "I bring a builder’s mindset, a designer’s touch and a strategist’s sense to every business problem. MBA candidate at Kelley School of Business and former AI Strategist at The New York Times.",
    images: ['/og.jpg'],
  },
};

/* Tells search engines who this site is about, so a search for the name can show it as her profile. */
const personLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://semirayesufu.com/#semira',
      name: 'Semira Yesufu',
      url: 'https://semirayesufu.com',
      image: 'https://semirayesufu.com/assets/about-portrait.webp',
      description: 'Builder, designer and strategist working across AI, fintech and media.',
      jobTitle: 'MBA Candidate',
      affiliation: { '@type': 'CollegeOrUniversity', name: 'Kelley School of Business, Indiana University' },
      alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Kelley School of Business, Indiana University' }],
      knowsAbout: ['Product management', 'Artificial intelligence', 'AI strategy', 'Product design', 'Fintech', 'Business strategy', 'Venture capital'],
      founder: { '@type': 'Organization', name: 'Path4Her' },
      sameAs: [
        'https://www.linkedin.com/in/semirayesufu',
        'https://medium.com/@semirayesufu',
        'https://www.instagram.com/semira.yesufu',
        'https://github.com/semiraayesufu',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://semirayesufu.com/#site',
      url: 'https://semirayesufu.com',
      name: 'Semira Yesufu',
      publisher: { '@id': 'https://semirayesufu.com/#semira' },
    },
    {
      '@type': 'ProfilePage',
      url: 'https://semirayesufu.com/about/',
      mainEntity: { '@id': 'https://semirayesufu.com/#semira' },
    },
  ],
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0C0C0C' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js");try{var t=localStorage.getItem("sy-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}' }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..700,0..100;1,9..144,400..700,0..100&family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&family=DM+Mono:wght@400;500&family=Anton&family=Inter:wght@400;500&display=swap"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <a className="skip" href="#main">Skip to content</a>
        <SoundProvider>
          <Progress />
          <SmoothScroll />
          <Reveal />
          {children}
        </SoundProvider>
        <Analytics />
      </body>
    </html>
  );
}
