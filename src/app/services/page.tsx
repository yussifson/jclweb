import { ArrowUpRight } from 'lucide-react';
import './services.css';
import Image from 'next/image';
import Link from 'next/link';
import FAQAccordion from '@/components/FAQAccordion';
import ConstructionLayout from '@/components/ConstructionLayout';
import { constructionServices } from '@/data/construction';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Building & Construction Services in Ghana | JCL Royal Group',
  description:
    'Six connected services for your Ghana building project: architectural drawings, bills of quantities, land surveying, residential and commercial construction, and project management.',
  path: '/services',
});

type Service = (typeof constructionServices)[number];

const PHASES: { id: string; eyebrow: string; title: string; description: string; serviceIds: Service['id'][] }[] = [
  {
    id: 'plan',
    eyebrow: 'Phase one',
    title: 'Before you build',
    description: 'Understand the site, agree the drawings and know the costs before any block is laid.',
    serviceIds: ['architectural-drawings', 'bill-of-quantities', 'land-surveying'],
  },
  {
    id: 'build',
    eyebrow: 'Phase two',
    title: 'On your site',
    description: 'Construction coordinated around your drawings and the scope you agreed with the team.',
    serviceIds: ['residential-construction', 'commercial-construction'],
  },
  {
    id: 'manage',
    eyebrow: 'Phase three',
    title: 'Through the whole project',
    description: 'A single point of contact who keeps the people, the activities and the schedule aligned.',
    serviceIds: ['project-management'],
  },
];

export default function ServicesPage() {
  const byId = new Map(constructionServices.map(s => [s.id, s]));

  return (
    <ConstructionLayout>
      <div className="content-width construction-services">
        <header className="service-intro">
          <div className="page-heading">
            <p className="eyebrow">Our expertise</p>
            <h1>From the first drawing.<br /><em>To the final detail.</em></h1>
            <p>Choose the support you need, from surveying your land and estimating costs to building and managing your project.</p>
          </div>
          <Link className="service-preview" href="/projects">
            <Image src="/images/projects/jcl-estate-aerial.jpg" width={1280} height={720}
              alt="Aerial view of rows of homes in Ghana" sizes="(min-width: 960px) 46vw, 1px" />
            <span>Explore the gallery <ArrowUpRight size={18} /></span>
          </Link>
        </header>

        <div className="service-phases">
          {PHASES.map(phase => (
            <section className="service-phase" key={phase.id} id={phase.id} aria-labelledby={'phase-' + phase.id + '-title'}>
              <header className="service-phase-head">
                <p className="eyebrow">{phase.eyebrow}</p>
                <h2 id={'phase-' + phase.id + '-title'}>{phase.title}</h2>
                <p>{phase.description}</p>
              </header>
              <div className="service-phase-list">
                {phase.serviceIds.map(id => {
                  const service = byId.get(id);
                  if (!service) return null;

                  return (
                    <article className="service-row" key={service.id} id={service.id}>
                      <div className="service-row-marker" aria-hidden="true">
                        <Image src={service.image} alt="" fill sizes={phase.id === 'plan' ? '(max-width: 700px) 90vw, 30vw' : '(max-width: 700px) 90vw, 46vw'} />
                      </div>
                      <div className="service-row-body">
                        <h3><Link href={'/services/' + service.id}>{service.title}</Link></h3>
                        <p>{service.description}</p>
                        <Link className="text-link" href={'/contact?service=' + service.id + '#project-inquiry'}>
                          Discuss this service<span className="sr-only">{' — ' + service.title}</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="service-conversation">
          <div>
            <p className="eyebrow">Not sure where to start?</p>
            <h2>Share what you have.<br /><em>We&rsquo;ll point to the right first step.</em></h2>
            <p>Tell us about the site, the type of building and the timing you have in mind. We&rsquo;ll walk through which services fit and what should happen next.</p>
          </div>
          <div className="service-conversation-actions">
            <Link href="/contact" className="button">Start a conversation</Link>
            <Link href="/packages" className="text-link">See payment packages</Link>
          </div>
        </aside>

        <FAQAccordion />
      </div>
    </ConstructionLayout>
  );
}
