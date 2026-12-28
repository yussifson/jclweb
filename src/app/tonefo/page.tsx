import TonefoCatalogue from '@/components/TonefoCatalogue';
import {
  hostedWithoutCatalogue,
  usingCloud,
  client,
  cloudProducts,
} from '@/lib/tonefo/cloud';
import { products } from '@/lib/tonefo/store';
import { Suspense } from 'react';
import './catalogue.css';
export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { Smartphone, Sun, House, Wrench } from 'lucide-react';
import ConstructionLayout from '@/components/ConstructionLayout';
import { COMPANY_INFO } from '@/data/mockData';

import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Tonefo | Gadgets, Solar & Smart Electricals | JCL Royal Group',
  description:
    'Explore Tonefo electronics, solar and backup power, smart home systems, installation and local after-sales support from JCL Royal Group in Ghana.',
  path: '/tonefo',
});

const offerings = [
  {
    title: 'Electronics & mobile devices',
    icon: Smartphone,
    description:
      'Genuine branded electronics sourced for your everyday needs, with help choosing suitable devices.',
    items: [
      'Branded electronics and mobile devices',
      'Product selection and sourcing',
      'Manufacturer warranty support',
    ],
  },
  {
    title: 'Solar & backup power',
    icon: Sun,
    description:
      'Solar power systems and battery backup, from discussing your requirements to on-site installation.',
    items: [
      'Solar power systems',
      'Backup battery installation',
      'System specification and setup',
    ],
  },
  {
    title: 'Smart home systems',
    icon: House,
    description:
      'Connected technology to manage security, lighting and climate within your home.',
    items: [
      'CCTV and home security',
      'Climate control',
      'Remote lighting and automation',
    ],
  },
  {
    title: 'Installation & after-sales care',
    icon: Wrench,
    description:
      'Professional setup and ongoing local technical assistance for Tonefo products and systems.',
    items: [
      'On-site installation',
      'Manufacturer warranty service',
      'Local repair and technical support',
    ],
  },
];
const enquiry =
  'https://wa.me/233552666222?text=' +
  encodeURIComponent(
    'Hello Tonefo team, I would like to discuss your gadgets, solar or smart electrical services.',
  );

async function PublicCatalogue() {
  try {
    const items = hostedWithoutCatalogue()
      ? []
      : usingCloud()
        ? await cloudProducts(await client())
        : products();
    return <TonefoCatalogue items={items} />;
  } catch (error) {
    // An unavailable catalogue is different from a store with no listings.
    console.error('Tonefo public catalogue unavailable', error instanceof Error ? error.name : 'Data access error');
    return (
      <section className="tf tonefo-catalogue">
        <p className="eyebrow">Tonefo catalogue</p>
        <h2>Products are temporarily unavailable</h2>
        <p role="status">We couldn’t load the catalogue. Try again or ask the Tonefo team about availability.</p>
        <div className="flex flex-wrap items-center gap-5 mt-5">
          <a className="button" href="/tonefo">Retry catalogue</a>
          <a className="text-link" href={enquiry} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </div>
      </section>
    );
  }
}

export default function TonefoPage() {
  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="tonefo-intro">
          <p className="eyebrow">Tonefo / A separate JCL business</p>
          <h1>Gadgets, solar &amp; smart electricals.</h1>
          <p>
            Tonefo is JCL Royal Group’s electronics retail and distribution
            business. Explore branded devices, renewable energy systems and
            smart home technology, supported by delivery, installation and local
            after-sales care.
          </p>
          <a href="#catalogue" className="button">
            Browse catalogue
          </a>
        </header>
        <div id="catalogue" tabIndex={-1}>
          <Suspense fallback={<p role="status">Loading the Tonefo catalogue…</p>}>
            <PublicCatalogue />
          </Suspense>
        </div>
        <section
          id="tonefo-offerings"
          className="scroll-mt-32"
          aria-labelledby="tonefo-heading"
        >
          <h2 id="tonefo-heading" className="tonefo-heading">
            Technology for your home and everyday life
          </h2>
          <div className="tonefo-services">
            {offerings.map(({ title, icon: Icon, description, items }) => (
              <article className="tonefo-service" key={title}>
                <Icon size={32} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section
          className="tonefo-process"
          aria-labelledby="tonefo-process-heading"
        >
          <h2 id="tonefo-process-heading">From choosing to using</h2>
          <div className="tonefo-process-grid">
            <div>
              <h3>Discuss your requirements</h3>
              <p>
                Choose gadget models or discuss the specifications for a solar
                or smart home system with the Tonefo team.
              </p>
            </div>
            <div>
              <h3>Delivery &amp; setup</h3>
              <p>
                Tonefo offers nationwide dispatch and professional on-site
                installation. Arrange delivery and setup with the team when
                placing your order.
              </p>
            </div>
            <div>
              <h3>Warranty &amp; support</h3>
              <p>
                Access manufacturer warranty service and ongoing local technical
                support. Confirm the coverage for your selected product or
                system with Tonefo.
              </p>
            </div>
          </div>
        </section>
        <section className="service-aside" id="tonefo-contact" tabIndex={-1}>
          <div>
            <h2>Speak with the Tonefo team</h2>
            <p>
              Ask about product options, availability, installation or support.
            </p>
            <a
              href={'tel:' + COMPANY_INFO.phones[0].clean}
              className="text-link inline-block mt-4"
            >
              Call {COMPANY_INFO.phones[0].number}
            </a>
          </div>
          <a
            href={enquiry}
            className="button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Message Tonefo on WhatsApp
          </a>
        </section>
        <p className="mb-16 text-slate-600">
          Planning a building project?{' '}
          <Link href="/services" className="text-link">
            Explore JCL construction services
          </Link>
          .
        </p>
      </div>
    </ConstructionLayout>
  );
}
