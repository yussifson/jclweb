import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Payment Packages | JCL Royal Group',
  description:
    'Three ways to pay for your Ghana build with JCL Royal Group: a 40/60 split, pay-as-you-go stage payments, or full payment. Scope and milestones agreed first.',
  path: '/packages',
});

const packages = [
  {
    id: '40-60',
    label: 'Split payment',
    title: '40 / 60',
    summary: 'Forty per cent at commencement, sixty per cent against agreed milestones.',
    description: 'Useful when you want to begin work after a defined deposit and settle the balance as the build reaches agreed stages. Milestones are set from the drawings and BOQ.',
    bestFor: 'Clients with the deposit ready and a clear project timeline.',
  },
  {
    id: 'pay-as-you-go',
    label: 'Stage payments',
    title: 'Pay as you go',
    summary: 'Payments broken into stages that follow the schedule of work.',
    description: 'A rolling arrangement where each stage of construction is funded as it is reached. Suits clients who want to move in step with the site rather than commit a large amount up-front.',
    bestFor: 'Clients funding the build gradually or managing cash flow.',
  },
  {
    id: 'full-payment',
    label: 'Complete payment',
    title: 'Full payment',
    summary: 'One payment up front against the agreed scope and quotation.',
    description: 'For clients who prefer to settle the project cost in a single payment after the scope, drawings and quotation are agreed. Terms and schedule of work are set in writing.',
    bestFor: 'Clients with the full budget ready and a fixed-scope build.',
  },
];

export default function PackagesPage() {
  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">Construction packages</p>
          <h1>Your project.<br /><em>Your way forward</em>.</h1>
          <p>Three common payment arrangements. Each one is a starting point for a conversation. The scope, milestones and schedule are agreed directly with the JCL team before any work begins.</p>
        </header>

        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <article className="package-choice" key={pkg.id}>
              <div className="package-choice-head">
                <p className="eyebrow">{pkg.label}</p>
                <span className="package-choice-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h2>{pkg.title}</h2>
              <p className="package-choice-summary">{pkg.summary}</p>
              <p className="package-choice-description">{pkg.description}</p>
              <dl className="package-choice-detail">
                <dt>Best for</dt>
                <dd>{pkg.bestFor}</dd>
              </dl>
              <Link href={'/contact?service=payment-packages#' + pkg.id} className="text-link">Discuss this package</Link>
            </article>
          ))}
        </div>

        <section className="packages-footnote">
          <p className="eyebrow">Before agreeing a package</p>
          <h2>Scope first,<br />then the <em>payment</em>.</h2>
          <p>No package replaces the conversation. Drawings, bill of quantities and project scope are agreed with the team first. Only once those are clear does a payment arrangement get chosen and signed.</p>
          <div className="packages-footnote-actions">
            <Link href="/contact" className="button">Start a conversation</Link>
            <Link href="/services" className="text-link">See our services</Link>
          </div>
        </section>
      </div>
    </ConstructionLayout>
  );
}
