import Link from 'next/link';
import FAQAccordion from '@/components/FAQAccordion';
import ConstructionLayout from '@/components/ConstructionLayout';
import { constructionServices } from '@/data/construction';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Construction Services | JCL Royal Group',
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
  let counter = 0;

  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">Our expertise</p>
          <h1>From the first drawing.<br /><em>To the final detail.</em></h1>
          <p>Six connected services for your building project. Start with the support you need today and discuss how we can take the work forward together.</p>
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
                  counter += 1;
                  const number = counter.toString().padStart(2, '0');
                  return (
                    <article className="service-row" key={service.id} id={service.id}>
                      <div className="service-row-marker" aria-hidden="true">
                        <span className="service-row-number">{number}</span>
                      </div>
                      <div className="service-row-body">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <Link className="text-link" href={'/contact?service=' + service.id}>
                          Discuss this service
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
