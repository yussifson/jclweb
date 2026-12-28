import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Public pages are available to search engines, including OAI-SearchBot.
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: SITE_URL + '/sitemap.xml',
  };
}
