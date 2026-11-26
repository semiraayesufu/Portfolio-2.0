import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SoundProvider } from '@/components/Sound';
import SmoothScroll from '@/components/SmoothScroll';
import Progress from '@/components/Progress';
import Reveal from '@/components/Reveal';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  metadataBase: new URL('https://semirayesufu.com'),
  title: 'Semira Yesufu',
  description: "Semira Yesufu works across product, strategy and operations. MBA candidate at Indiana University's Kelley School of Business.",
  openGraph: { title: 'Semira Yesufu', description: 'Builder, designer and strategist.', images: ['/assets/slot-1.jpg'] },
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
