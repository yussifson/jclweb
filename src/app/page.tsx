import { ArrowUpRight, Building2, Calculator, ClipboardList, DraftingCompass, House, LandPlot, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
import HeroMedia from '@/components/HeroMedia';
import CompletedProjects from '@/components/CompletedProjects';
import { constructionServices } from '@/data/construction';
import { completedProjects, heroMedia } from '@/data/projectMedia';
import { galleryItems } from '@/data/gallery';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Real Estate & Construction Company in Ghana | JCL Royal Group',
  description:
    'JCL Royal Group is a real estate and construction company based in Greater Accra, Ghana. Explore building services, local projects and partnership opportunities.',
  path: '/',
});

const serviceIcons = {
  'architectural-drawings': DraftingCompass,
  'residential-construction': House,
  'commercial-construction': Building2,
  'bill-of-quantities': Calculator,
  'project-management': ClipboardList,
  'land-surveying': LandPlot,
};

export default function Home() {
  const hasProjects = completedProjects.some(project => project.photos.length > 0);
  const recentWork = [
    galleryItems.find(item => item.id === 'bungalow-black-roof'),
    galleryItems.find(item => item.id === 'drawing-to-reality'),
    galleryItems.find(item => item.id === 'kasoa-homes'),
  ].filter(Boolean) as typeof galleryItems;

  return (
    <ConstructionLayout>
      {/* 1. Arrival hero */}
      <section className="arrival-hero" aria-labelledby="arrival-title">
        <HeroMedia />
        <div className="arrival-shade" />
        <div className="content-width arrival-copy">
          <p className="eyebrow">Real estate &amp; construction in Ghana</p>
          <h1 id="arrival-title">Precision in<br />every <em>structure</em>.</h1>
          <p className="arrival-description">We design and build homes and commercial spaces across Ghana, from the first drawing to handover.</p>
          <div className="arrival-actions">
            <Link href="/contact" className="button">Start your project <ArrowUpRight size={19} /></Link>
            <Link href="/simulator" className="arrival-secondary"><Calculator size={18} /> Estimate your build</Link>
          </div>
          <div className="film-action">
            <Link href="/projects#company-film"><span><Play size={15} fill="currentColor" /></span>Watch our company film</Link>
          </div>
        </div>
        {heroMedia.credit && <p className="arrival-credit">{heroMedia.credit}</p>}
      </section>

      <section className="expertise content-width" aria-labelledby="home-services-heading">
        <div className="expertise-heading">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="home-services-heading">Our services</h2>
          </div>
          <Link href="/services" className="service-link">View all services <ArrowUpRight size={18} /></Link>
        </div>
        <div className="expertise-grid">
          {constructionServices.map(service => {
            const Icon = serviceIcons[service.id];
            return (
              <Link href={'/services/' + service.id} className="expertise-card" key={service.id}>
                <Image src={service.image} alt="" fill sizes="(max-width: 640px) 95vw, (max-width: 980px) 46vw, 32vw" />
                <span className="expertise-icon"><Icon aria-hidden="true" size={24} /></span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <span className="explore">Explore service <ArrowUpRight size={17} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="company-introduction">
        <div className="content-width company-introduction-grid">
          <figure>
            <Image src="/images/office/office-building-1.jpg" alt="JCL Real Estate office in New Bortianor, Ghana" width={900} height={600} sizes="(max-width: 767px) 100vw, 45vw" />
            <figcaption>JCL office / New Bortianor, Ghana</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Who we are</p>
            <h2>A clear plan.<br />A place to <em>begin</em>.</h2>
            <p>JCL Royal Group is a Ghanaian company based in New Bortianor, Greater Accra. Our <Link href="/properties">real estate development team</Link> works with landowners and businesses across Ghana, from site surveys and cost planning to construction and handover.</p>
            <p>Led by Mr. Eric Kwaw, founder and managing director, the team works directly with each client from first conversation to handover.</p>
            <Link href="/about" className="button">Get to know JCL</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="group-opportunities" className="content-width partner-invite">
        <Image src="/images/projects/tarkwa-masonry.jpg" alt="Masonry work on a JCL building site in Tarkwa" width={1080} height={620} sizes="(max-width: 760px) 94vw, 45vw" />
        <div>
          <p className="eyebrow">JCL Royal Group</p>
          <h2 id="group-opportunities">Partner with <em>JCL</em>.</h2>
          <p>We welcome proposals from Ghana and abroad, from property development and mining support to electrical supply, energy, travel and tours.</p>
          <Link href="/partnerships" className="button">Explore partnerships <ArrowUpRight size={18} /></Link>
        </div>
      </section>

      {/* 3b. Recent work preview */}
      <section className="home-recent-work content-width" aria-labelledby="home-recent-heading">
        <div className="home-recent-work-head">
          <div>
            <p className="eyebrow">Recent work</p>
            <h2 id="home-recent-heading">Projects across Ghana</h2>
          </div>
          <Link href="/projects" className="text-link">See the full gallery</Link>
        </div>
        <div className="home-recent-grid">
          {recentWork.map(item => (
            <Link key={item.id} href={`/projects#${item.id}`}>
              <figure>
                <div className="gallery-tile-photo">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                  />
                </div>
                <figcaption>{item.caption}</figcaption>
              </figure>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. How we work */}
      <section className="process-section">
        <div className="content-width process-grid">
          <div>
            <p className="eyebrow">How we work</p>
            <h2>Start with the<br /><em>right conversation</em>.</h2>
            <p>Share the basics of your project. We discuss which services and next steps fit the work before anything is quoted.</p>
            <Link href="/contact" className="text-link">Start a project inquiry</Link>
          </div>
          <div className="process-list">
            <article>
              <h3>1 / Share your plans</h3>
              <p>Tell us the site location, building type and support you are looking for.</p>
            </article>
            <article>
              <h3>2 / Define the scope</h3>
              <p>We agree on drawings, quantities, surveying and the construction scope with you.</p>
            </article>
            <article>
              <h3>3 / Agree next steps</h3>
              <p>You review the scope, quotation and payment arrangement directly with the team.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Visit us: ported local specifics from the live site */}
      <section className="visit-section content-width" aria-labelledby="visit-heading">
        <div className="visit-grid">
          <div>
            <p className="eyebrow">Visit us</p>
            <h2 id="visit-heading">New Bortianor, <em>West Hills</em>.</h2>
            <p className="visit-motto">&ldquo;Get us your land and we pre-finance your building.&rdquo;</p>
            <p>You can find the JCL office in the GCB Bank building near West Hills Mall, on the top floor, adjacent to Ghana Revenue Authority (GRA). Walk in for site consultations or call the team directly.</p>
            <ul className="visit-contact">
              <li><span>Phone</span><a href="tel:+233552666222">055 266 6222</a></li>
              <li>
                <span>Also</span>
                <span className="visit-contact-inline">
                  <a href="tel:+233552622226">055 262 2226</a>
                  <a href="tel:+233552666266">055 266 6266</a>
                </span>
              </li>
              <li><span>Email</span><a href="mailto:info@jclroyalgh.com">info@jclroyalgh.com</a></li>
            </ul>
            <div className="visit-actions">
              <Link href="/contact" className="button">Plan a visit</Link>
              <a href="https://wa.me/233552666222?text=Hello%20JCL%2C%20I%20would%20like%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer" className="text-link">Message on WhatsApp</a>
            </div>
          </div>
          <figure className="visit-figure">
            <Image src="/images/office/office-building-2.jpg" alt="JCL office at New Bortianor, near West Hills Mall" width={900} height={1100} sizes="(max-width: 767px) 100vw, 45vw" />
          </figure>
        </div>
      </section>

      {hasProjects && <CompletedProjects preview />}
    </ConstructionLayout>
  );
}
