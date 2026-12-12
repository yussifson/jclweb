import Link from 'next/link';
import Image from 'next/image';
import ConstructionLayout from '@/components/ConstructionLayout';
import { COMPANY_INFO } from '@/data/mockData';
import { constructionIntro } from '@/data/construction';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'About JCL Royal Group | Building Ghana for 20+ years',
  description:
    'Meet JCL Royal Group — a multi-sector Ghanaian conglomerate covering real estate, construction, hospitality and more, led by Eric Kwaw from our New Bortianor office.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">About JCL Royal Group</p>
          <h1>Focused on <em>building</em>.</h1>
          <p>{constructionIntro}</p>
          <p>We work with clients on residential and commercial construction across Ghana, from architectural drawings and bills of quantities to project management and land surveying.</p>
          <Link href="/services" className="text-link">Explore our construction services</Link>
        </header>

        <section className="about-group">
          <p className="eyebrow">The group</p>
          <h2>A multi-sector conglomerate serving Ghana.</h2>
          <p>{COMPANY_INFO.groupOverview}</p>
          <p className="about-experience">{COMPANY_INFO.experience}.</p>
          <div className="about-divisions">
            {COMPANY_INFO.divisions.map(division => (
              <article key={division.name} className="about-division">
                <h3>{division.name}</h3>
                <p>{division.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-overview">
          <div>
            <p className="eyebrow">Leadership</p>
            <h2>{COMPANY_INFO.ceo.name}</h2>
            <p className="about-ceo-title">{COMPANY_INFO.ceo.title}</p>
            <p>{COMPANY_INFO.ceo.bio}</p>
            <p className="about-motto">&ldquo;{COMPANY_INFO.motto}.&rdquo;</p>
            <Link href="/contact" className="button">Talk to the team</Link>
          </div>
          <figure className="about-office">
            <Image
              src={COMPANY_INFO.ceo.image}
              alt={COMPANY_INFO.ceo.name + ', ' + COMPANY_INFO.ceo.title + ', JCL Real Estate'}
              width={900}
              height={1100}
              sizes="(max-width: 767px) 100vw, 45vw"
            />
            <figcaption>{COMPANY_INFO.ceo.tagline}</figcaption>
          </figure>
        </section>

        <section className="about-purpose">
          <article className="about-purpose-card">
            <p className="eyebrow">Mission</p>
            <h2>What we do, every day.</h2>
            <p>{COMPANY_INFO.mission}</p>
          </article>
          <article className="about-purpose-card">
            <p className="eyebrow">Vision</p>
            <h2>Where we are going.</h2>
            <p>{COMPANY_INFO.vision}</p>
          </article>
        </section>

        <section className="about-values" aria-labelledby="values-heading">
          <p className="eyebrow">Core values</p>
          <h2 id="values-heading">The principles behind every project.</h2>
          <div className="about-values-grid">
            {COMPANY_INFO.coreValues.map(value => (
              <article key={value.title} className="about-value">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-culture" aria-labelledby="culture-heading">
          <p className="eyebrow">Our culture</p>
          <h2 id="culture-heading">{COMPANY_INFO.culture.headline}</h2>
          <ul className="about-culture-pillars">
            {COMPANY_INFO.culture.pillars.map(pillar => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </section>
      </div>
    </ConstructionLayout>
  );
}
