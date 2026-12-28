import type { MetadataRoute } from 'next';
import { constructionServices } from '@/data/construction';
import { SITE_URL } from '@/lib/seo/site';

type Entry = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

const ENTRIES: Entry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/properties', changeFrequency: 'monthly', priority: 0.9 },
  ...constructionServices.map(({ id }) => ({
    path: '/services/' + id, changeFrequency: 'monthly' as const, priority: 0.8,
  })),
  { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/partnerships', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/simulator', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/building-from-abroad', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/packages', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/verify', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/tonefo', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ENTRIES.map(entry => ({
    url: SITE_URL + entry.path,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
