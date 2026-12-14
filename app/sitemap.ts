import type { MetadataRoute } from 'next';
import { cases } from '@/lib/cases';
import { projects } from '@/lib/content';

export const dynamic = 'force-static';

const site = 'https://semirayesufu.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${site}/about/`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site}/projects/`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...cases.filter(c => !c.locked && projects.some(p => p.href === `/projects/${c.slug}/`)).map(c => ({ url: `${site}/projects/${c.slug}/`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.7 })),
    { url: `${site}/resources/`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${site}/fun/`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
