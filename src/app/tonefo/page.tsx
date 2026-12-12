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
  { title: 'Electronics & mobile devices', icon: Smartphone, description: 'Genuine branded electronics sourced for your everyday needs, with help choosing suitable devices.', items: ['Branded electronics and mobile devices', 'Product selection and sourcing', 'Manufacturer warranty support'] },
  { title: 'Solar & backup power', icon: Sun, description: 'Solar power systems and battery backup, from discussing your requirements to on-site installation.', items: ['Solar power systems', 'Backup battery installation', 'System specification and setup'] },
  { title: 'Smart home systems', icon: House, description: 'Connected technology to manage security, lighting and climate within your home.', items: ['CCTV and home security', 'Climate control', 'Remote lighting and automation'] },
  { title: 'Installation & after-sales care', icon: Wrench, description: 'Professional setup and ongoing local technical assistance for Tonefo products and systems.', items: ['On-site installation', 'Manufacturer warranty service', 'Local repair and technical support'] },
];
const enquiry = 'https://wa.me/233552666222?text=' + encodeURIComponent('Hello Tonefo team, I would like to discuss your gadgets, solar or smart electrical services.');

export default function TonefoPage() {
  return <ConstructionLayout><div className="content-width">
    <header className="tonefo-intro"><p className="eyebrow">Tonefo / A separate JCL business</p><h1>Gadgets, solar &amp; smart electricals.</h1><p>Tonefo is JCL Real Estate’s electronics retail and distribution business. Explore branded devices, renewable energy systems and smart home technology, supported by delivery, installation and local after-sales care.</p><a href="#tonefo-offerings" className="button">Explore Tonefo services</a></header>
    <section id="tonefo-offerings" className="scroll-mt-32" aria-labelledby="tonefo-heading"><h2 id="tonefo-heading" className="tonefo-heading">Technology for your home and everyday life</h2><div className="tonefo-services">{offerings.map(({ title, icon: Icon, description, items }) => <article className="tonefo-service" key={title}><Icon size={32} aria-hidden="true" /><h3>{title}</h3><p>{description}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="tonefo-catalogue" aria-labelledby="tonefo-catalogue-heading">
      <p className="eyebrow">Product catalogue</p>
      <h2 id="tonefo-catalogue-heading">What Tonefo stocks.</h2>
      <p className="tonefo-catalogue-intro">A selection of the appliances, gadgets and electrical products Tonefo supplies to homes and businesses across Ghana. Full catalogue imagery is being added as stock arrives. Call or message the team for current availability and pricing.</p>
      <div className="tonefo-catalogue-grid">
        {[
          { category: 'Home appliances', examples: 'Refrigerators, washing machines, air conditioners, cookers, microwaves' },
          { category: 'Televisions & audio', examples: 'Smart TVs, sound systems, home entertainment setups' },
          { category: 'Mobile devices & accessories', examples: 'Smartphones, tablets, chargers, power banks' },
          { category: 'Solar & backup power', examples: 'Solar panels, inverters, battery storage, standby systems' },
          { category: 'Smart home & security', examples: 'CCTV, smart lighting, climate control, remote monitoring' },
          { category: 'Small electronics', examples: 'Kettles, fans, blenders, irons and other everyday gadgets' },
        ].map(block => (
          <article key={block.category} className="tonefo-catalogue-card">
            <div className="tonefo-catalogue-placeholder" aria-hidden="true">Photo coming soon</div>
            <h3>{block.category}</h3>
            <p>{block.examples}</p>
          </article>
        ))}
      </div>
      <p className="tonefo-catalogue-note">Looking for a specific brand or model? <a href={enquiry} target="_blank" rel="noopener noreferrer" className="text-link">Ask Tonefo on WhatsApp</a>.</p>
    </section>
    <section className="tonefo-process" aria-labelledby="tonefo-process-heading"><h2 id="tonefo-process-heading">From choosing to using</h2><div className="tonefo-process-grid"><div><h3>Discuss your requirements</h3><p>Choose gadget models or discuss the specifications for a solar or smart home system with the Tonefo team.</p></div><div><h3>Delivery &amp; setup</h3><p>Tonefo offers nationwide dispatch and professional on-site installation. Arrange delivery and setup with the team when placing your order.</p></div><div><h3>Warranty &amp; support</h3><p>Access manufacturer warranty service and ongoing local technical support. Confirm the coverage for your selected product or system with Tonefo.</p></div></div></section>
    <section className="service-aside"><div><h2>Speak with the Tonefo team</h2><p>Ask about product options, availability, installation or support.</p><a href={'tel:' + COMPANY_INFO.phones[0].clean} className="text-link inline-block mt-4">Call {COMPANY_INFO.phones[0].number}</a></div><a href={enquiry} className="button" target="_blank" rel="noopener noreferrer">Message Tonefo on WhatsApp</a></section>
    <p className="mb-16 text-slate-600">Planning a building project? <Link href="/services" className="text-link">Explore JCL construction services</Link>.</p>
  </div></ConstructionLayout>;
}
