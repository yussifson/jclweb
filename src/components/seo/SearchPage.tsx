import Link from 'next/link';
import { SITE_URL } from '@/lib/seo/site';

type Crumb = { label: string; path: string };

export default function SearchPage({ trail, description, image, service }: {
  trail: Crumb[];
  description: string;
  image: string;
  service?: string;
}) {
  const crumbs = [{ label: 'Home', path: '/' }, ...trail];
  const current = trail[trail.length - 1];
  const url = SITE_URL + current.path;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(({ label, path }, i) => ({
          '@type': 'ListItem', position: i + 1, name: label, item: SITE_URL + path,
        })),
      },
      {
        '@type': service ? 'Service' : 'CollectionPage',
        '@id': url + (service ? '#service' : '#page'),
        url, name: current.label, description, image: SITE_URL + image,
        ...(service ? {
          serviceType: service,
          provider: { '@id': SITE_URL + '/#real-estate' },
          areaServed: { '@type': 'Country', name: 'Ghana' },
        } : { publisher: { '@id': SITE_URL + '/#organization' } }),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <nav className="guide-path" aria-label="Breadcrumb">
        {crumbs.map(({ label, path }, index) => (
          index === crumbs.length - 1
            ? <span key={path} aria-current="page">{label}</span>
            : <Link key={path} href={path}>{label}</Link>
        ))}
      </nav>
    </>
  );
}
