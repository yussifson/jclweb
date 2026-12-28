import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import ConstructionLayout from '@/components/ConstructionLayout';
import SearchPage from '@/components/seo/SearchPage';
import { constructionServices } from '@/data/construction';
import { serviceGuides } from '@/data/serviceGuides';
import { galleryItems } from '@/data/gallery';
import { pageMetadata } from '@/lib/seo/site';

type Props = { params: Promise<{ service: string }> };

export function generateStaticParams() {
  return constructionServices.map(({ id }) => ({ service: id }));
}

export const dynamicParams = false;

function details(slug: string) {
  const service = constructionServices.find(item => item.id === slug);
  if (!service) notFound();
  const guide = serviceGuides[service.id];
  const example = galleryItems.find(item => item.id === guide.example);
  if (!example) throw Error('Missing gallery example for ' + slug);
  return { service, guide, example, path: '/services/' + service.id };
}

export async function generateMetadata({ params }: Props) {
  const { guide, path, example } = details((await params).service);
  return pageMetadata({
    title: guide.heading + ' in Ghana | JCL Royal Group',
    description: guide.summary, path, image: example.src,
  });
}

export default async function ServicePage({ params }: Props) {
  const { service, guide, example, path } = details((await params).service);
  return (
    <ConstructionLayout>
      <div className="content-width project-guide">
        <SearchPage
          trail={[{ label: 'Services', path: '/services' }, { label: service.title, path }]}
          service={service.title} description={guide.summary} image={example.src}
        />
        <header className="guide-opening">
          <div>
            <p className="eyebrow">JCL Real Estate · Greater Accra</p>
            <h1>{guide.heading} <em>in Ghana</em></h1>
            <p>{guide.summary}</p>
            <Link href={'/contact?service=' + service.id + '#project-inquiry'} className="button">
              Discuss this service <ArrowUpRight size={18} />
            </Link>
          </div>
          <figure>
            <Image src={example.src} width={1000} height={680} priority sizes="(max-width: 800px) 95vw, 45vw" alt={example.alt} />
            <figcaption>{guide.exampleNote} <Link href={'/projects#' + example.id}>View in gallery</Link></figcaption>
          </figure>
        </header>
        <section className="guide-notes">
          <div><h2>What to share with JCL</h2><p>{guide.bring}</p></div>
          <div><h2>{guide.question}</h2><p>{guide.answer}</p></div>
        </section>
        <nav aria-label="Related guidance" className="portfolio-links">
          <Link href={'/services/' + guide.next}>{serviceGuides[guide.next].heading}</Link>
          <Link href="/properties">Real estate development</Link>
          <Link href="/simulator">Estimate building costs</Link>
          <Link href="/building-from-abroad">Building from abroad</Link>
        </nav>
      </div>
    </ConstructionLayout>
  );
}
