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
  description: "I'm Semira, a builder, designer and strategist working across product, AI and strategy.",
  openGraph: {
    type: 'website',
    url: 'https://semirayesufu.com',
    siteName: 'Semira Yesufu',
    title: 'Semira Yesufu | Builder, Designer and Strategist',
    description: "I'm Semira, a builder, designer and strategist.",
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Semira Yesufu, builder, designer and strategist' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Semira Yesufu | Builder, Designer and Strategist',
    description: "I'm Semira, a builder, designer and strategist.",
    images: ['/og.jpg'],
  },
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
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..700,0..100;1,9..144,400..700,0..100&family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&family=Anton&family=Inter:wght@400;500&display=swap"
        />
      </head>
      <body>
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
