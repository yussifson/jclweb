import { COMPANY_INFO } from '@/data/mockData';
import { SITE_NAME, SITE_URL } from '@/lib/seo/site';

type PostalAddress = {
  '@type': 'PostalAddress';
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  addressCountry: string;
};

type OrganizationNode = {
  '@context': 'https://schema.org';
  '@type': ['GeneralContractor', 'HomeAndConstructionBusiness'];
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
    COMPANY_INFO.social.whatsapp,
  ].filter((v): v is string => typeof v === 'string' && v.length > 0);

  const logoPath = COMPANY_INFO.logo;
  const absoluteLogo = logoPath
    ? logoPath.startsWith('http')
      ? logoPath
      : SITE_URL + logoPath
    : undefined;

  const node: OrganizationNode = {
    '@context': 'https://schema.org',
    '@type': ['GeneralContractor', 'HomeAndConstructionBusiness'],
    '@id': SITE_URL + '/#organization',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'JCL Royal Group is a Ghanaian construction and real estate team delivering architectural drawings, bills of quantities, land surveying, residential and commercial construction, and full project management.',
    telephone: telephones,
    email: COMPANY_INFO.email,
    address: buildAddress(),
    areaServed: 'Greater Accra, Ghana',
    sameAs,
  };

  if (absoluteLogo) {
    node.logo = absoluteLogo;
    node.image = absoluteLogo;
  }

  return node;
}

export default function OrganizationJsonLd() {
  const json = JSON.stringify(buildNode());
  return (
    <script
      type="application/ld+json"
      // Static, server-rendered JSON. No user input flows into this string.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
