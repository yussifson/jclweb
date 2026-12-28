import { ArrowUpRight, Play } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import ConstructionLayout from '@/components/ConstructionLayout';
import { COMPANY_INFO } from '@/data/mockData';
import { constructionIntro } from '@/data/construction';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'About JCL Royal Group | Building Ghana for 20+ years',
  description:
    'Meet JCL Royal Group, a Ghanaian family business working in property, construction, mining support, electronics and travel, led by Eric Kwaw in Bortianor.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="story-intro">
          <div>
            <p className="eyebrow">About JCL Royal Group</p>
            <h1>Building in <em>Ghana</em>.</h1>
            <p>{constructionIntro}</p>
            <p>Our team works with you from the first site visit to handover, preparing drawings, estimating costs and managing the work on site.</p>
            <Link href="/services" className="button">Explore our services <ArrowUpRight size={18} /></Link>
          </div>
          <Link className="story-film" href="/projects#company-film">
            <Image src="/images/projects/jcl-site-team.jpg" alt="JCL team discussing plans on site" width={1280} height={720} sizes="(max-width: 850px) 95vw, 52vw" priority />
            <span><Play size={17} fill="currentColor" aria-hidden="true" /> Watch the film</span>
          </Link>
        </header>

        <section className="about-group">
          <p className="eyebrow">The group</p>
          <h2>From Tarkwa to <em>Accra</em>.</h2>
          <p>Our family business began more than 20 years ago in a small shop in Tarkwa. We supplied local businesses and took on welding, fabrication and engineering work. Today, JCL Royal Group brings together teams in property, construction, mining support, electronics and travel.</p>
          <Link href="/partnerships" className="text-link">Explore partnerships with JCL</Link>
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
