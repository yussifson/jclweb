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
  title: 'JCL Royal Group | Building & Construction in Ghana',
  description:
    'JCL Royal Group delivers architectural drawings, residential and commercial construction, bills of quantities, project management and land surveying across Ghana.',
  path: '/',
});

export default function Home() {
  const hasProjects = completedProjects.some(project => project.photos.length > 0);
  const recentWork = [
    galleryItems.find(item => item.id === 'bungalow-black-roof'),
    galleryItems.find(item => item.id === 'drawing-to-reality'),
    galleryItems.find(item => item.id === 'townhouse-row-completed'),
  ].filter(Boolean) as typeof galleryItems;

  return (
    <ConstructionLayout>
      {/* 1. Arrival hero */}
      <section className="arrival-hero" aria-labelledby="arrival-title">
        <HeroMedia />
        <div className="arrival-shade" />
        <div className="content-width arrival-copy">
          <p className="eyebrow">JCL Real Estate / Construction in Ghana</p>
          <h1 id="arrival-title">Precision in<br />every <em>structure</em>.</h1>
          <p className="arrival-description">From your first drawing to construction. Plan your next building project with the JCL team in Ghana.</p>
          <div className="arrival-actions">
            <Link href="/contact" className="button">Start your project</Link>
            <Link href="/simulator" className="arrival-secondary">Estimate your build</Link>
            <a href="tel:+233552666222" className="arrival-secondary">Call 055 266 6222</a>
          </div>
        </div>
        {heroMedia.credit && <p className="arrival-credit">{heroMedia.credit}</p>}
      </section>

      {/* 2. Who we are */}
      <section className="company-introduction">
        <div className="content-width company-introduction-grid">
          <figure>
            <Image src="/images/office/office-building-1.jpg" alt="JCL Real Estate office in New Bortiano, Ghana" width={900} height={600} sizes="(max-width: 767px) 100vw, 45vw" />
            <figcaption>JCL office / New Bortiano, Ghana</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Who we are</p>
            <h2>A clear plan.<br />A place to <em>begin</em>.</h2>
            <p>We work with clients on residential and commercial construction across Ghana. Our services connect architectural drawings, bills of quantities, land surveying and project management with the work on site.</p>
            <p>Led by Mr. Eric Kwaw, founder and managing director, the team works directly with each client from first conversation to handover.</p>
            <Link href="/about" className="button">Get to know JCL</Link>
          </div>
        </div>
      </section>

      {/* 3. What we do (services) */}
      <section className="services-section home-services content-width" aria-labelledby="home-services-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="home-services-heading">Support at every stage<br />of your building project.</h2>
          </div>
          <Link href="/services" className="text-link">View all services</Link>
        </div>
        <div className="home-service-grid">
          {constructionServices.map((service) => (
            <article className="home-service" key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={'/services#' + service.id} className="text-link">Explore service</Link>
            </article>
          ))}
        </div>
      </section>

      {/* 3b. Recent work preview */}
      <section className="home-recent-work content-width" aria-labelledby="home-recent-heading">
        <div className="home-recent-work-head">
          <div>
            <p className="eyebrow">Recent work</p>
            <h2 id="home-recent-heading">A sample from current<br />and finished <em>builds</em>.</h2>
          </div>
          <Link href="/projects" className="text-link">See the full gallery</Link>
        </div>
        <div className="home-recent-grid">
          {recentWork.map(item => (
            <Link key={item.id} href="/projects">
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
            <h2 id="visit-heading">New Bortiano, <em>West Hills</em>.</h2>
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
            <Image src="/images/office/office-building-2.jpg" alt="JCL office at New Bortiano, near West Hills Mall" width={900} height={1100} sizes="(max-width: 767px) 100vw, 45vw" />
          </figure>
        </div>
      </section>

      {hasProjects && <CompletedProjects preview />}
    </ConstructionLayout>
  );
}
