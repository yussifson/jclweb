import Image from 'next/image';
import Link from 'next/link';
import ContractAwards from '@/components/ContractAwards';
import ConstructionLayout from '@/components/ConstructionLayout';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Construction Projects & Property Designs in Ghana | JCL Royal Group',
  description:
    'Watch architectural walkthroughs and explore JCL designs, construction sites and completed homes in Ghana.',
  path: '/projects',
  image: '/images/projects/adenta.webp',
});
import { COMPANY_INFO } from '@/data/mockData';
import { companyFilm, galleryVideos, galleryItems, galleryCategories, GalleryItem } from '@/data/gallery';

function itemsIn(category: string): GalleryItem[] {
  return galleryItems.filter(item => item.category === category);
}

export default function ProjectsPage() {
  return (
    <ConstructionLayout>
      <div className="content-width projects-page">
        <header className="portfolio-intro">
          <div>
            <p className="eyebrow">Project gallery</p>
            <h1>From drawings<br />to <em>buildings</em>.</h1>
            <p>Explore our work across Ghana through architectural models, site visits and finished homes.</p>
          </div>
          <figure>
            <Image src="/images/architecture/concept-plan.svg" width={720} height={460} priority alt="Illustrative residential floor plan with a living area, bedrooms and a terrace" />
            <figcaption>Concept plan</figcaption>
          </figure>
        </header>
        <nav className="portfolio-links" aria-label="Browse the gallery">
          <a href="#company-film">Company film</a>
          <a href="#contract-awards">Contract awards</a>
          {galleryVideos.length > 0 && <a href="#gallery-videos">Walkthroughs</a>}
          {galleryCategories.filter(cat => itemsIn(cat.id).length).map(cat => (
            <a key={cat.id} href={'#gallery-' + cat.id}>{cat.eyebrow}</a>
          ))}
        </nav>

        <section className="gallery-group company-film" id="company-film" aria-labelledby="film-heading">
          <div className="gallery-group-head" id="partnerships">
            <p className="eyebrow">Company film · 2 min 23 sec</p>
            <h2 id="film-heading">{companyFilm.title}</h2>
            <p>{companyFilm.description}</p>
          </div>
          <video
            aria-labelledby="film-heading"
            controls
            playsInline
            preload="none"
            poster={companyFilm.poster}
            src={companyFilm.src}
          >
            <a href={companyFilm.src}>Watch {companyFilm.title}</a>
          </video>
        </section>

        <ContractAwards />

        {galleryVideos.length > 0 && (
          <section className="gallery-group" aria-labelledby="gallery-videos">
            <div className="gallery-group-head">
              <p className="eyebrow">Video gallery</p>
              <h2 id="gallery-videos">Project walkthroughs</h2>
              <p>Take a short, silent tour of each proposed design.</p>
            </div>
            <div className="gallery-grid gallery-grid-many">
              {galleryVideos.map(video => (
                <figure className="gallery-tile" key={video.src}>
                  <video
                    aria-label={video.title}
                    controls
                    playsInline
                    preload="none"
                    poster={video.poster}
                    src={video.src}
                  >
                    <a href={video.src}>Watch {video.title}</a>
                  </video>
                  <figcaption>
                    <strong>{video.title}</strong>
                    {video.description}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {galleryCategories.map(cat => {
          const items = itemsIn(cat.id);
          if (items.length === 0) return null;
          return (
            <section className={'gallery-group gallery-group-' + cat.id} key={cat.id} aria-labelledby={'gallery-' + cat.id}>
              <div className="gallery-group-head">
                <p className="eyebrow">{cat.eyebrow}</p>
                <h2 id={'gallery-' + cat.id} dangerouslySetInnerHTML={{ __html: cat.title }} />
                <p>{cat.description}</p>
              </div>
              <div className={'gallery-grid gallery-grid-' + (items.length === 1 ? 'one' : items.length === 2 ? 'two' : 'many')}>
                {items.map(item => (
                  <figure className={'gallery-tile' + (item.featured ? ' gallery-tile-featured' : '')} key={item.id} id={item.id}>
                    <div className="gallery-tile-photo">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes={items.length === 1 || item.featured ? '(max-width: 767px) 100vw, 60vw' : '(max-width: 767px) 100vw, 33vw'}
                        className="object-cover"
                      />
                    </div>
                    <figcaption>
                      <strong>{item.caption}</strong>
                      {item.description}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}

        <aside className="gallery-conversation">
          <div>
            <p className="eyebrow">Planning something similar?</p>
            <h2>Tell us about<br />your <em>site</em>.</h2>
            <p>Share the plot location, the kind of building you&rsquo;re planning, and the stage you&rsquo;re at. We&rsquo;ll walk you through what a build like this would involve and what the first steps look like for your project.</p>
          </div>
          <div className="gallery-conversation-actions">
            <Link href="/contact" className="button">Discuss a project</Link>
            <a href={COMPANY_INFO.social.whatsapp} target="_blank" rel="noopener noreferrer" className="text-link">Message on WhatsApp</a>
          </div>
        </aside>

        <section className="projects-office">
          <div className="projects-office-photo">
            <Image
              src={COMPANY_INFO.officeImages[0].src}
              alt={COMPANY_INFO.officeImages[0].alt}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">Visit JCL</p>
            <h2>Meet us in<br /><em>New Bortianor</em>.</h2>
            <p>{COMPANY_INFO.address}</p>
            <p className="projects-office-building">{COMPANY_INFO.locationDetails.building}</p>
            <Link href="/contact" className="text-link">Get directions and contact details</Link>
          </div>
        </section>
      </div>
    </ConstructionLayout>
  );
}
