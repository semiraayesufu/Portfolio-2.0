import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import StartDownload from '@/components/StartDownload';
import { resourceGroups } from '@/lib/content';

/* One page per skill download. Each visit counts as a page view in Vercel Analytics,
   which is how downloads are tracked on the free plan. The page then starts the .zip download. */
const skills = resourceGroups.find(g => g.id === 'workflows')!.items
  .filter(r => r.href.startsWith('/download/'))
  .map(r => ({ slug: r.href.split('/')[2], name: r.name }));

export function generateStaticParams() { return skills.map(s => ({ skill: s.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ skill: string }> }): Promise<Metadata> {
  const { skill } = await params;
  const s = skills.find(x => x.slug === skill)!;
  return { title: `Download ${s.name} | Semira Yesufu`, robots: { index: false, follow: true } };
}

export default async function DownloadPage({ params }: { params: Promise<{ skill: string }> }) {
  const { skill } = await params;
  const s = skills.find(x => x.slug === skill)!;
  const file = `/downloads/${s.slug}.zip`;
  return (
    <>
      <SiteHeader current="Resources" />
      <main id="main" className="ct-page dl-page">
        <div className="wrap">
          <header className="ab5-hero pp-hero">
            <p className="ab5-kick">Claude skill</p>
            <h1 className="ab5-name">{s.name}</h1>
            <p className="pp-desc">Your download should start on its own. If it doesn’t, <a href={file} download>download the .zip file</a>.</p>
          </header>
          <ol className="dl-steps">
            <li><span>Open Claude and choose <b>Plugins</b> in the sidebar.</span></li>
            <li><span>Click <b>Add</b>, then <b>Upload</b>.</span></li>
            <li><span>Choose the .zip file you just downloaded. Keep it zipped.</span></li>
            <li><span>Start a chat and ask for the task. Claude uses the skill on its own.</span></li>
          </ol>
          <p className="dl-back"><a href="/resources/#workflows">Back to all workflows</a></p>
        </div>
      </main>
      <StartDownload file={file} />
      <SiteFooter />
    </>
  );
}
