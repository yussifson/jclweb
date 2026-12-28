import { COMPANY_INFO, PARTNERSHIP_CONTACT } from '@/data/mockData';
import { SITE_NAME, SITE_URL } from '@/lib/seo/site';

type PostalAddress = {
  '@type': 'PostalAddress';
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  addressCountry: string;
};

type OrganizationNode = {
  '@type': 'Organization';
  contactPoint: { '@type': 'ContactPoint'; contactType: string; email: string; url: string };
  '@id': string;
  name: string;
  url: string;
  description: string;
  telephone: string[];
  email: string;
  address: PostalAddress;
  areaServed: string;
  sameAs: string[];
  logo?: string;
  image?: string;
};

function buildAddress(): PostalAddress {
  return {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_INFO.locationDetails.building,
    addressLocality: COMPANY_INFO.locationDetails.town,
    addressRegion: 'Greater Accra',
    addressCountry: 'GH',
  };
}

function buildNode(): OrganizationNode {
  const telephones = COMPANY_INFO.phones.map(p => p.clean);
  const sameAs: string[] = [
    COMPANY_INFO.social.linkedin,
    COMPANY_INFO.social.tiktok,
  ].filter((v): v is string => typeof v === 'string' && v.length > 0);

  const logoPath = COMPANY_INFO.logo;
  const absoluteLogo = logoPath
    ? logoPath.startsWith('http')
      ? logoPath
      : SITE_URL + logoPath
    : undefined;

  const node: OrganizationNode = {
    '@type': 'Organization',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Partnership enquiries',
      email: PARTNERSHIP_CONTACT.email,
      url: SITE_URL + '/partnerships#enquiry',
    },
    '@id': SITE_URL + '/#organization',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'JCL Royal Group is a Ghanaian group active in construction, real estate, mining support, steel fabrication, electronics and travel.',
    telephone: telephones,
    email: COMPANY_INFO.email,
    address: buildAddress(),
    areaServed: 'Ghana',
    sameAs,
  };

  if (absoluteLogo) {
    node.logo = absoluteLogo;
    node.image = absoluteLogo;
  }

  return node;
}

export default function OrganizationJsonLd() {
  const group = buildNode();
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      group,
      {
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        name: SITE_NAME,
        url: SITE_URL + '/',
        inLanguage: 'en-GH',
        publisher: { '@id': group['@id'] },
      },
      {
        '@type': 'GeneralContractor',
        '@id': SITE_URL + '/#real-estate',
        name: COMPANY_INFO.name,
        parentOrganization: { '@id': group['@id'] },
        url: SITE_URL + '/properties',
        image: SITE_URL + '/images/office/office-building-1.jpg',
        telephone: COMPANY_INFO.phones[0].clean,
        email: COMPANY_INFO.email,
        address: group.address,
        areaServed: 'Ghana',
      },
    ],
  }).replace(/</g, '\\u003c');
  return (
    <script
      type="application/ld+json"
      // Static, server-rendered JSON. No user input flows into this string.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
