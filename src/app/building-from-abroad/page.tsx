import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
import { COMPANY_INFO } from '@/data/mockData';

export const metadata = {
  title: 'Building from Abroad | JCL Royal Group',
  description:
    'Build in Ghana from wherever you are. JCL handles land verification, drawings, costing and construction, with geotagged photo, video and written updates at every stage.',
};

const FEARS: { title: string; body: string }[] = [
  {
    title: 'Is the land real and clear?',
    body: 'Before any money moves, our surveyor confirms the boundaries and title. You, your lawyer, or a trusted relative can verify it independently — we build the check in, not around it.',
  },
  {
    title: 'Will it actually get built?',
    body: 'You watch it rise. Geotagged photos, video and a written update at every stage, so a project in Accra is as visible from London or New York as if you were standing on site.',
  },
  {
    title: 'Is it safe to pay from abroad?',
    body: 'A transparent Bill of Quantities is agreed up front, and payments are tied to verified, completed stages — 40/60 or pay-as-you-go — never everything up front.',
  },
];

const STEPS: { title: string; body: string }[] = [
  {
    title: 'Share your plot and plans',
    body: 'Tell us the location, the building type, and what you want to build.',
  },
  {
    title: 'We verify the land and design it',
    body: 'Boundary and title checks, architectural drawings, and a transparent BOQ.',
  },
  {
    title: 'Agree scope and a staged payment plan',
    body: 'You review the drawings, the costs and the schedule, and choose a payment package.',
  },
  {
    title: 'We build — and you follow it',
    body: 'Construction with geotagged photo, video and written updates at every stage.',
  },
  {
    title: 'Handover',
    body: 'A finished, quality-assured building, documented from first drawing to final key.',
  },
];

type FaqNode =
  | { kind: 'text'; value: string }
  | { kind: 'link'; href: string; label: string };

const FAQ: { question: string; answer: FaqNode[] }[] = [
  {
    question: 'Can I build in Ghana while I live abroad?',
    answer: [
      {
        kind: 'text',
        value:
          'Yes — this is exactly who we build for. You share your plot and plans, we verify the land, produce the drawings and Bill of Quantities, agree a staged payment plan, and build while sending you updates at every stage.',
      },
    ],
  },
  {
    question: 'How do I know the land is really mine and free of disputes?',
    answer: [
      {
        kind: 'text',
        value:
          'Our surveyor checks the boundaries and title before any construction money moves, and you or your lawyer can verify the documents independently. We would rather find a problem before you build than after.',
      },
    ],
  },
  {
    question: 'Do I have to pay everything up front?',
    answer: [
      {
        kind: 'text',
        value:
          'No. Payments are tied to verified, completed stages — 40/60 or pay-as-you-go — so you never hand over the full amount before the work is done.',
      },
    ],
  },
  {
    question: 'How will I see progress from abroad?',
    answer: [
      {
        kind: 'text',
        value:
          'Geotagged photos, video and a written update at each stage, so you can follow the build from anywhere in the world.',
      },
    ],
  },
  {
    question: 'What will it cost, and in what currency?',
    answer: [
      {
        kind: 'text',
        value:
          'Use our cost estimator for an indicative figure in Cedis, Dollars, Pounds or Euros; the exact cost is confirmed in your Bill of Quantities after a site assessment. ',
      },
      { kind: 'link', href: '/simulator', label: 'Open the cost estimator' },
    ],
  },
  {
    question: 'Can non-Ghanaians build or own property in Ghana?',
    answer: [
      {
        kind: 'text',
        value:
          'Non-citizens typically hold property through a long-term leasehold rather than freehold. The rules depend on your situation, so we will explain the current position and connect you with a qualified lawyer — we do not give legal advice ourselves.',
      },
    ],
  },
  {
    question: 'How do I know JCL is not a scam?',
    answer: [
      {
        kind: 'text',
        value:
          'A fair question, and we answer it in full on our How to verify us page: visit our office in the GCB Bank building, check our registration and licensed professionals, and confirm our official channels. ',
      },
      { kind: 'link', href: '/verify', label: 'How to verify us' },
    ],
  },
];

const REASONS: { title: string; body: string; link?: { href: string; label: string } }[] = [
  {
    title: 'One accountable team',
    body: 'Surveying, drawings, BOQ, project management and construction under one roof, so there is one team responsible from start to finish.',
  },
  {
    title: 'A real office you can verify',
    body: 'JCL works from the GCB Bank building in New Bortianor (top floor), near West Hills Mall. Visit, or send family or a lawyer to confirm we are exactly who we say we are.',
  },
  {
    title: 'Real projects, shown',
    body: 'See completed and in-progress builds across Ghana in the gallery.',
    link: { href: '/projects', label: 'See our work' },
  },
];

export default function BuildingFromAbroadPage() {
  const whatsapp = COMPANY_INFO.social.whatsapp;

  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">Building from abroad</p>
          <h1>
            Build in Ghana <em>from wherever you are</em>.
          </h1>
          <p>
            For Ghanaians and investors living abroad. JCL handles the whole build — land, drawings, costing,
            construction — and shows you every step, so you never have to wonder what is happening on your site.
          </p>
          <div className="packages-footnote-actions">
            <Link href="/simulator" className="button">Estimate your build</Link>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Talk to the team on WhatsApp
            </a>
          </div>
        </header>

        <section className="about-group" aria-labelledby="fears-heading">
          <p className="eyebrow">The three fears we remove</p>
          <h2 id="fears-heading">Verified land. Visible build. Safe payments.</h2>
          <p>
            Three honest answers to the questions that stop most diaspora builds before they start.
          </p>
          <div className="about-divisions">
            {FEARS.map(fear => (
              <article key={fear.title} className="about-division">
                <h3>{fear.title}</h3>
                <p>{fear.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="service-phases" aria-labelledby="steps-heading">
          <header className="service-phase-head">
            <p className="eyebrow">How a build works from abroad</p>
            <h2 id="steps-heading">Five steps, from your screen to your keys.</h2>
            <p>The same process we run with clients on the ground, adapted so distance never means doubt.</p>
          </header>
          <div className="service-phase-list">
            {STEPS.map((step, index) => {
              const number = (index + 1).toString().padStart(2, '0');
              return (
                <article className="service-row" key={step.title}>
                  <div className="service-row-marker" aria-hidden="true">
                    <span className="service-row-number">{number}</span>
                  </div>
                  <div className="service-row-body">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about-values" aria-labelledby="why-heading">
          <p className="eyebrow">Why build with JCL</p>
          <h2 id="why-heading">One team. One office. Projects you can see.</h2>
          <div className="about-values-grid">
            {REASONS.map(reason => (
              <article key={reason.title} className="about-value">
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
                {reason.link ? (
                  <p>
                    <Link className="text-link" href={reason.link.href}>
                      {reason.link.label}
                    </Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="service-conversation" aria-labelledby="costs-heading">
          <div>
            <p className="eyebrow">Costs in your currency</p>
            <h2 id="costs-heading">Cedis, dollars, pounds or euros.</h2>
            <p>
              See indicative costs in Ghana Cedis, US Dollars, Pounds or Euros, then request your exact Bill of
              Quantities.
            </p>
          </div>
          <div className="service-conversation-actions">
            <Link href="/simulator" className="button">Open the cost estimator</Link>
          </div>
        </section>

        <section className="faq-section" aria-labelledby="diaspora-faq-heading">
          <p className="eyebrow">Diaspora questions</p>
          <h2 id="diaspora-faq-heading">What people ask before they start.</h2>
          <div className="faq-list">
            {FAQ.map(item => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>
                  {item.answer.map((node, i) =>
                    node.kind === 'text' ? (
                      <span key={i}>{node.value}</span>
                    ) : (
                      <Link key={i} href={node.href} className="text-link">
                        {node.label}
                      </Link>
                    ),
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="packages-footnote" aria-labelledby="closing-heading">
          <p className="eyebrow">Start where you are</p>
          <h2 id="closing-heading">
            Ready to start<br />from <em>where you are?</em>
          </h2>
          <p>
            Run the estimator for an indicative range, or send us a message and we will walk through the first
            steps together.
          </p>
          <div className="packages-footnote-actions">
            <Link href="/simulator" className="button">Estimate your build</Link>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Talk to the team on WhatsApp
            </a>
          </div>
        </section>
      </div>
    </ConstructionLayout>
  );
}
