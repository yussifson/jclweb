import type { Metadata } from 'next';

export const SITE_URL = 'https://www.jclroyalgh.com';
export const SITE_NAME = 'JCL Royal Group';
export const SITE_LOCALE = 'en_GH';
export const DEFAULT_OG_IMAGE = '/images/projects/bortianor-redtop.jpg';

export type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  const canonicalPath = path === '/' ? '/' : path.replace(/\/$/, '');
  const ogImage = image ?? DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    robots: { index: process.env.VERCEL_ENV !== 'preview', follow: true, 'max-image-preview': 'large' },
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: 'website',
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
