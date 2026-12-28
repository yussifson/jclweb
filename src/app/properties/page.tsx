import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ConstructionLayout from '@/components/ConstructionLayout';
import SearchPage from '@/components/seo/SearchPage';
import { galleryItems } from '@/data/gallery';
import { pageMetadata } from '@/lib/seo/site';

const cover = '/images/projects/bortianor-redtop.jpg';
const description = 'JCL Real Estate works with landowners and developers in Ghana on homes, estates and commercial buildings. Explore our projects and how to start with your land.';

export const metadata = pageMetadata({
  title: 'Real Estate Development in Ghana | JCL Royal Group',
  description, path: '/properties', image: cover,
});

const examples = [
  { id: 'dawhenya', stage: 'Architectural design' },
  { id: 'kasoa-homes', stage: 'Residential construction' },
  { id: 'adenta', stage: 'Commercial construction' },
];

export default function PropertiesPage() {
  return (
    <ConstructionLayout>
      <div className="content-width project-guide">
        <SearchPage trail={[{ label: 'Real estate', path: '/properties' }]} description={description} image={cover} />
        <header className="guide-opening">
          <div>
            <p className="eyebrow">JCL Royal Group</p>
            <h1>Real estate development <em>in Ghana</em></h1>
            <p>JCL Real Estate is the property and construction business of JCL Royal Group. Based in New Bortianor, Greater Accra, we work with landowners, families and developers on homes, estates and commercial buildings.</p>
            <Link href="/contact?service=residential-construction#project-inquiry" className="button">Discuss a home project <ArrowUpRight size={18} /></Link>
          </div>
          <figure>
            <Image src={cover} alt="Architectural visualisation of homes with balconies at dusk" width={1800} height={1012} sizes="(max-width: 800px) 95vw, 45vw" priority />
            <figcaption>Bortianor Redtop, Greater Accra. Architectural visualisation.</figcaption>
          </figure>
        </header>
        <section className="guide-notes">
          <div>
            <h2>Have land you want to develop?</h2>
            <p>Start with the site location, a plan if available and how you want to use the plot. Our <Link href="/services/land-surveying">land surveying team</Link> can check measurements and access before you commission <Link href="/services/architectural-drawings">architectural drawings</Link>.</p>
            <p>For a shared development, bring your proposed contribution and preferred role. We can discuss site checks, valuation, funding stages and reporting with you.</p>
            <Link className="text-link" href="/partnerships#enquiry">Propose a development partnership</Link>
          </div>
          <div>
            <h2>How much will the build cost?</h2>
            <p>For early planning, our <Link href="/simulator">building cost estimator</Link> uses local Greater Accra rates to suggest a range. A <Link href="/services/bill-of-quantities">bill of quantities</Link> breaks down the work using your drawings and site details.</p>
            <p>Compare <Link href="/packages">payment options</Link> for your project. If you live abroad, agree how you will review site progress before work begins.</p>
            <Link className="text-link" href="/building-from-abroad">Building in Ghana from abroad</Link>
          </div>
        </section>
        <section aria-labelledby="property-work" className="property-work">
          <h2 id="property-work">Projects in <em>Ghana</em></h2>
          <p>These examples show our design and construction work. For current property availability, <Link href="/contact">contact the team</Link>.</p>
          <div className="home-recent-grid">
            {examples.map(({ id, stage }) => {
              const item = galleryItems.find(entry => entry.id === id);
              if (!item) throw Error('Missing property example ' + id);
              return (
                <Link key={id} href={'/projects#' + id}>
                  <figure>
                    <div className="gallery-tile-photo"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 767px) 94vw, 32vw" /></div>
                    <figcaption><strong>{item.caption}</strong><br />{stage}</figcaption>
                  </figure>
                </Link>
              );
            })}
          </div>
        </section>
        <nav aria-label="Property services" className="portfolio-links">
          <Link href="/services/residential-construction">Residential construction</Link>
          <Link href="/services/commercial-construction">Commercial construction</Link>
          <Link href="/services/project-management">Project management</Link>
          <Link href="/verify">Verify JCL</Link>
        </nav>
      </div>
    </ConstructionLayout>
  );
}
