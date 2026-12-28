import Image from 'next/image';
import ConstructionLayout from '@/components/ConstructionLayout';
import ConstructionInquiryForm from '@/components/ConstructionInquiryForm';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Contact JCL Royal Group in New Bortianor, Greater Accra',
  description:
    'Reach JCL Royal Group by WhatsApp, phone or email, or visit our office at New Bortianor near West Hills Mall. Start a conversation about your Ghana build.',
  path: '/contact',
});
import SocialLinks from '@/components/SocialLinks';
import { COMPANY_INFO } from '@/data/mockData';
import { paymentPackages } from '@/data/paymentPackages';
import { constructionServices } from '@/data/construction';

export default async function ContactPage({
  searchParams: params,
}: {
  searchParams: Promise<{ service?: string | string[]; package?: string | string[] }>;
}) {
  const { service, package: packageId } = await params;
  const initialService = service === 'payment-packages'
    ? paymentPackages.find(pkg => pkg.id === packageId)?.id ?? 'payment-packages'
    : constructionServices.find(item => item.id === service)?.id ?? '';

  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">Contact JCL</p>
          <h1>
            Let&rsquo;s talk about
            <br />
            your <em>build</em>.
          </h1>
          <p>
            Contact the JCL team about drawings, site preparation, building
            work, project management or payment packages. We respond directly,
            with no handoffs.
          </p>
          <div className="contact-header-actions">
            <a className="button" href={'tel:' + COMPANY_INFO.phones[0].clean}>
              Call JCL
            </a>
            <a
              className="text-link"
              href={COMPANY_INFO.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </header>

        <div className="contact-grid">
          <section id="project-inquiry" className="contact-form-card" tabIndex={-1}>
            <h2>Project inquiry</h2>
            <ConstructionInquiryForm key={initialService} initialService={initialService} />
          </section>

          <section className="contact-side">
            <figure className="contact-office-figure">
              <Image
                src="/images/office/office-building-1.jpg"
                alt="JCL office at New Bortianor"
                width={900}
                height={600}
                sizes="(max-width: 767px) 100vw, 45vw"
              />
            </figure>

            <div>
              <h2>Visit our office</h2>
              <p>{COMPANY_INFO.address}</p>
              <p className="contact-building-note">
                {COMPANY_INFO.locationDetails.building}
              </p>
            </div>

            <div>
              <h3>Find us</h3>
              <p>{COMPANY_INFO.locationDetails.directions}</p>
              <a
                className="text-link"
                href={
                  'https://www.google.com/maps/search/?api=1&query=' +
                  encodeURIComponent('JCL Real Estate ' + COMPANY_INFO.address)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>

            <div>
              <h3>Call or email</h3>
              <ul className="contact-list">
                {COMPANY_INFO.phones.map((phone) => (
                  <li key={phone.clean}>
                    <span>{phone.label}</span>
                    <a href={'tel:' + phone.clean}>{phone.number}</a>
                  </li>
                ))}
                <li>
                  <span>Email</span>
                  <a href={'mailto:' + COMPANY_INFO.email}>
                    {COMPANY_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            <a
              href={COMPANY_INFO.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-whatsapp"
            >
              Chat on WhatsApp
            </a>
          </section>
        </div>

        <SocialLinks />

        <section
          className="office-gallery"
          aria-labelledby="office-gallery-heading"
        >
          <h2 id="office-gallery-heading">Recognise our office</h2>
          <div className="office-gallery-grid">
            {COMPANY_INFO.officeImages.slice(1).map((photo) => (
              <figure key={photo.src}>
                <a
                  href={photo.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={'View larger photo: ' + photo.title}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={480}
                    sizes="(max-width: 639px) 100vw, 33vw"
                  />
                </a>
                <figcaption>{photo.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </ConstructionLayout>
  );
}
