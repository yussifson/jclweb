import Image from 'next/image';
import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Gallery | Completed and in-progress JCL projects in Ghana',
  description:
    'Browse completed and in-progress residential and commercial builds by JCL Royal Group across Ghana — shared with each client’s permission.',
  path: '/projects',
});
import { COMPANY_INFO } from '@/data/mockData';
import { galleryItems, galleryCategories, GalleryItem } from '@/data/gallery';

function itemsIn(category: string): GalleryItem[] {
  return galleryItems.filter(item => item.category === category);
}

export default function ProjectsPage() {
  return (
    <ConstructionLayout>
      <div className="content-width projects-page">
        <header className="projects-heading">
          <p className="eyebrow">Gallery</p>
          <h1>Work built around<br />the <em>needs of each project</em>.</h1>
          <p>A selection of JCL builds across Ghana: completed homes, live sites, and the moments between the first drawing and handover. Shared with each client&rsquo;s permission.</p>
        </header>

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
                  <figure className={'gallery-tile' + (item.featured ? ' gallery-tile-featured' : '')} key={item.id}>
                    <div className="gallery-tile-photo">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes={item.featured ? '(max-width: 767px) 100vw, 60vw' : '(max-width: 767px) 100vw, 33vw'}
                        className="object-cover"
                      />
                    </div>
                    <figcaption>{item.caption}</figcaption>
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
            <h2>Meet us in<br /><em>New Bortiano</em>.</h2>
            <p>{COMPANY_INFO.address}</p>
            <p className="projects-office-building">{COMPANY_INFO.locationDetails.building}</p>
            <Link href="/contact" className="text-link">Get directions and contact details</Link>
          </div>
        </section>
      </div>
    </ConstructionLayout>
  );
}
