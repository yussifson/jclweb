import Link from 'next/link';
import FAQAccordion from '@/components/FAQAccordion';
import ConstructionLayout from '@/components/ConstructionLayout';
import { constructionServices } from '@/data/construction';
export default function ServicesPage() {
return <ConstructionLayout><div className="content-width"><header className="page-heading"><p className="eyebrow">Our expertise</p><h1>From the first drawing.<br /><em>To the final detail.</em></h1><p>Six connected services for your building project. Start with the support you need today, and discuss how we can take the work forward together.</p></header><div className="service-list">{constructionServices.map(service=><section className="service-row" key={service.id} id={service.id}><h2>{service.title}</h2><div><p>{service.description}</p><Link className="text-link" href={'/contact?service='+service.id}>Discuss this service</Link></div></section>)}</div><aside className="service-aside"><div><h2>A plan for the work.<br />A plan for the payments.</h2><p>Explore our three construction payment approaches.</p></div><Link href="/packages" className="button">Explore packages</Link></aside><FAQAccordion /></div></ConstructionLayout>;
}
