import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import ContractAwards from '@/components/ContractAwards';
import ConstructionLayout from '@/components/ConstructionLayout';
import { pageMetadata } from '@/lib/seo/site';
import PartnershipDirectory from './PartnershipDirectory';
import './partnerships.css';

const cover = '/images/projects/bortianor-redtop.jpg';

export const metadata = pageMetadata({
  title: 'Partner with JCL Royal Group | Ghana',
  description: 'Explore partnerships in Ghana across construction, real estate, mining, equipment, steel, energy, electronics, travel and tours. Contact JCL Royal Group in Accra.',
  path: '/partnerships',
  image: cover,
});

export default function PartnershipsPage() {
  return (
    <ConstructionLayout>
      <div className="partners content-width">
        <header className="partner-cover">
          <Image src={cover} alt="Architectural rendering of homes in Bortianor Redtop at dusk" fill priority sizes="(max-width: 1300px) 95vw, 1280px" />
          <div>
            <p className="eyebrow">JCL Royal Group · Ghana</p>
            <h1>Partner with <em>JCL</em>.</h1>
            <p>Have a site, a product or a project in mind? We welcome proposals from Ghana and around the world.</p>
            <a className="button" href="#enquiry">Propose a partnership <ArrowUpRight size={18} /></a>
          </div>
          <small>Bortianor Redtop · Design concept</small>
        </header>
        <section aria-labelledby="opportunities">
          <div className="partner-heading">
            <div>
              <p className="eyebrow">Opportunities</p>
              <h2 id="opportunities">Where we can <em>work together</em>.</h2>
            </div>
            <a className="service-link" href="#enquiry">Contact our team <ArrowDown size={17} /></a>
          </div>
          <p className="partner-context">Our family business began in Tarkwa with engineering and supply work. Today, our team in Accra connects partners with JCL companies and specialist contractors. The opportunities below include both existing services and new ventures we’d like to explore.</p>
          <PartnershipDirectory>
            <ContractAwards />
          </PartnershipDirectory>
        </section>
      </div>
    </ConstructionLayout>
  );
}
