import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
import { COMPANY_INFO } from '@/data/mockData';
import { VERIFICATION } from '@/data/verification';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'How to verify us | JCL Royal Group',
  description:
    'Independently confirm JCL is real before you send a single cedi — visit the office, check the company registration, verify our professionals, and confirm official channels.',
  path: '/verify',
});

export default function VerifyPage() {
  const whatsapp = COMPANY_INFO.social.whatsapp;
  const directionsHref =
    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(COMPANY_INFO.address);

  const showRegistration = VERIFICATION.companyRegistration.number.trim().length > 0;
  const professionals = VERIFICATION.professionals.filter(
    p => p.name.trim().length > 0 || p.licenceNumber.trim().length > 0,
  );

  let stepNumber = 0;
  const nextNumber = () => {
    stepNumber += 1;
    return stepNumber.toString().padStart(2, '0');
  };

  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">How to verify us</p>
          <h1>
            Don&rsquo;t trust a logo. <em>Check us.</em>
          </h1>
          <p>
            The biggest fear in Ghanaian property is fraud — fake agents, cloned websites, contractors who vanish.
            So we don&rsquo;t ask for your trust. Here is how to confirm JCL is real, independently, before you
            send a single cedi.
          </p>
        </header>

        <section className="service-phases" aria-labelledby="verify-heading">
          <header className="service-phase-head">
            <p className="eyebrow">Five ways to check us</p>
            <h2 id="verify-heading">Verify, then decide.</h2>
            <p>Every item here is something you can confirm without taking our word for it.</p>
          </header>
          <div className="service-phase-list">
            <article className="service-row">
              <div className="service-row-marker" aria-hidden="true">
                <span className="service-row-number">{nextNumber()}</span>
              </div>
              <div className="service-row-body">
                <h3>Visit the office — or send someone.</h3>
                <p>
                  We work from the top floor of the GCB Bank building in New Bortianor, near West Hills Mall
                  (GCB Bank on the ground floor, StarLife on the first, JCL on the top). Walk in, or send a
                  trusted relative or lawyer. No fraudster can occupy a real bank building.
                </p>
                <p className="verify-address">{COMPANY_INFO.address}</p>
                <a
                  className="text-link"
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </div>
            </article>

            {showRegistration ? (
              <article className="service-row">
                <div className="service-row-marker" aria-hidden="true">
                  <span className="service-row-number">{nextNumber()}</span>
                </div>
                <div className="service-row-body">
                  <h3>Check our company registration.</h3>
                  <p>
                    We are registered with the {VERIFICATION.companyRegistration.registry}. Our registration
                    number is below — anyone can confirm it on the public register.
                  </p>
                  <dl className="verify-detail">
                    <dt>Registry</dt>
                    <dd>{VERIFICATION.companyRegistration.registry}</dd>
                    <dt>Registration number</dt>
                    <dd>{VERIFICATION.companyRegistration.number}</dd>
                  </dl>
                </div>
              </article>
            ) : null}

            {professionals.length > 0 ? (
              <article className="service-row">
                <div className="service-row-marker" aria-hidden="true">
                  <span className="service-row-number">{nextNumber()}</span>
                </div>
                <div className="service-row-body">
                  <h3>Check our professionals.</h3>
                  <p>
                    Each of the people responsible for the technical work on your project is listed below,
                    with the professional body they are registered with and their licence number. You are
                    welcome to confirm each one on that body&rsquo;s public register.
                  </p>
                  <ul className="verify-professionals">
                    {professionals.map(p => (
                      <li key={p.role + ':' + p.name}>
                        <p className="verify-professional-role">{p.role}</p>
                        <p className="verify-professional-name">{p.name}</p>
                        <dl className="verify-detail">
                          <dt>Professional body</dt>
                          <dd>{p.body}</dd>
                          <dt>Licence number</dt>
                          <dd>{p.licenceNumber}</dd>
                        </dl>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ) : null}

            <article className="service-row">
              <div className="service-row-marker" aria-hidden="true">
                <span className="service-row-number">{nextNumber()}</span>
              </div>
              <div className="service-row-body">
                <h3>Confirm our official channels.</h3>
                <p>
                  We operate only from jclroyalgh.com and the phone numbers and email on this site. If anyone
                  contacts you from another domain, number or account claiming to be JCL, it is not us — call
                  us on our listed number to confirm.
                </p>
                <dl className="verify-detail">
                  <dt>Website</dt>
                  <dd>jclroyalgh.com</dd>
                  <dt>Email</dt>
                  <dd>
                    <a href={'mailto:' + COMPANY_INFO.email}>{COMPANY_INFO.email}</a>
                  </dd>
                  <dt>Phone</dt>
                  <dd>
                    {COMPANY_INFO.phones.map((phone, i) => (
                      <span key={phone.clean}>
                        {i > 0 ? ' · ' : null}
                        <a href={'tel:' + phone.clean}>{phone.number}</a>
                      </span>
                    ))}
                  </dd>
                </dl>
              </div>
            </article>

            <article className="service-row">
              <div className="service-row-marker" aria-hidden="true">
                <span className="service-row-number">{nextNumber()}</span>
              </div>
              <div className="service-row-body">
                <h3>See real work.</h3>
                <p>
                  Our completed and in-progress builds are in the gallery, shared with each client&rsquo;s
                  permission.
                </p>
                <Link className="text-link" href="/projects">See our work</Link>
              </div>
            </article>
          </div>
        </section>

        <section className="service-conversation" aria-labelledby="verify-closing-heading">
          <div>
            <p className="eyebrow">Still unsure?</p>
            <h2 id="verify-closing-heading">Check before you wonder.</h2>
            <p>
              Call us and arrange to visit, or send someone you trust. We would rather you check than wonder.
            </p>
          </div>
          <div className="service-conversation-actions">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              Message us on WhatsApp
            </a>
            <a href={'tel:' + COMPANY_INFO.phones[0].clean} className="text-link">
              Call {COMPANY_INFO.phones[0].number}
            </a>
          </div>
        </section>
      </div>
    </ConstructionLayout>
  );
}
