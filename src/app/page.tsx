import Image from 'next/image';
import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
import HeroMedia from '@/components/HeroMedia';
import CompletedProjects from '@/components/CompletedProjects';
import { constructionServices } from '@/data/construction';
import { completedProjects, heroMedia } from '@/data/projectMedia';

export default function Home() {
  const hasProjects = completedProjects.some(project => project.photos.length > 0);

  return <ConstructionLayout>
    <section className="arrival-hero" aria-labelledby="arrival-title">
      <HeroMedia />
      <div className="arrival-shade" />
      <div className="content-width arrival-copy">
        <p className="eyebrow">JCL Real Estate / Construction in Ghana</p>
        <h1 id="arrival-title">Precision in<br />every structure.</h1>
        <p className="arrival-description">From your first drawing to construction.<br />Plan your next building project with JCL.</p>
        <div className="arrival-actions"><Link href="/contact" className="button">Discuss your project</Link><Link href="/services" className="arrival-secondary">Explore our services</Link></div>
      </div>
      <p className="arrival-credit">{heroMedia.credit} / Illustrative image, not a JCL project</p>
    </section>

    <section className="company-introduction"><div className="content-width company-introduction-grid">
      <figure><Image src="/images/office/office-building-1.jpg" alt="JCL Real Estate office in New Bortiano" width={900} height={600} sizes="(max-width: 767px) 100vw, 45vw" /><figcaption>JCL office / New Bortiano, Ghana</figcaption></figure>
      <div><p className="eyebrow">Welcome to JCL Real Estate</p><h2>A clear plan.<br />A place to begin.</h2><p>We work with clients on residential and commercial construction in Ghana. Our services connect architectural drawings, bills of quantities, land surveying and project management with the work on site.</p><p>Tell us about your land, your plans and the support you need. We can discuss the scope and next steps together.</p><Link href="/about" className="button">Get to know JCL</Link></div>
    </div></section>

    <nav className="project-pathways content-width" aria-label="Plan your project">
      <Link href="/services#architectural-drawings"><strong>Plan a building</strong><span>Drawings, quantities and surveying</span></Link>
      <Link href="/services#residential-construction"><strong>Build on your land</strong><span>Residential and commercial construction</span></Link>
      <Link href="/contact"><strong>Discuss your next step</strong><span>Contact the team in Ghana</span></Link>
    </nav>

    <section className="services-section home-services content-width" aria-labelledby="home-services-heading">
      <div className="section-heading"><div><p className="eyebrow">Construction services</p><h2 id="home-services-heading">Support for each stage<br />of your building project.</h2></div><Link href="/services" className="text-link">View all services</Link></div>
      <div className="home-service-grid">{constructionServices.map((service) => <article className="home-service" key={service.id}><h3>{service.title}</h3><p>{service.description}</p><Link href={'/services#' + service.id} className="text-link">Explore service</Link></article>)}</div>
    </section>

    {hasProjects ? <CompletedProjects preview /> : <section className="portfolio-invitation"><div className="content-width portfolio-pending"><p className="eyebrow">JCL project portfolio</p><h2>Explore work relevant to your plans.</h2><p>Our online project collection is being prepared. Contact the team to ask about relevant construction work.</p><Link href="/projects" className="button">Explore projects</Link></div></section>}

    <section className="process-section"><div className="content-width process-grid"><div><p className="eyebrow">How to get started</p><h2>Start with the<br /><em>right conversation.</em></h2><p>Share the basics of your project. JCL can discuss which services and next steps fit the work.</p><Link href="/contact" className="text-link">Start a project inquiry</Link></div><div className="process-list"><article><h3>Share your plans</h3><p>Tell us the site location, building type and support you are looking for.</p></article><article><h3>Define the scope</h3><p>Discuss drawings, quantities, surveying and construction requirements.</p></article><article><h3>Agree next steps</h3><p>Review the scope, quotation and payment arrangement directly with the JCL team.</p></article></div></div></section>

    <section className="remote-inquiry content-width"><div><p className="eyebrow">Planning from abroad?</p><h2>Start the conversation<br />wherever you are.</h2></div><div><p>Share your site location, plans and preferred contact time by email or WhatsApp. Ask the team about consultation arrangements before making travel plans.</p><Link href="/contact" className="button">Contact JCL from abroad</Link></div></section>
    <section className="content-width payment-section"><div className="section-heading"><div><p className="eyebrow">Construction packages</p><h2>Discuss an approach<br />that suits your project.</h2></div><p>Review the package options<br />with the JCL team.</p></div><div className="payment-links">{[['40% / 60%','An agreed split-payment package.'],['Pay as you go','Payments planned around the work.'],['Full payment','One payment for the agreed scope.']].map(([title, desc]) => <article key={title}><h3>{title}</h3><p>{desc}</p><Link href="/packages" className="button" aria-label={'Explore the ' + title + ' package'}>View package details</Link></article>)}</div></section>
  </ConstructionLayout>;
}
