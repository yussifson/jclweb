import Image from 'next/image';
import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
import CompletedProjects from '@/components/CompletedProjects';
import { completedProjects } from '@/data/projectMedia';
import { COMPANY_INFO } from '@/data/mockData';

export default function ProjectsPage() {
  const hasProjects = completedProjects.some(project => project.photos.length > 0);
  return <ConstructionLayout><div className="content-width projects-page">
    <header className="projects-heading"><p className="eyebrow">JCL construction portfolio</p><h1>Work built around<br />the needs of each project.</h1><p>Explore completed construction work from JCL. For examples related to your project, contact the team.</p></header>
    {hasProjects ? <CompletedProjects /> : <section className="portfolio-empty"><div className="portfolio-empty-copy"><p className="eyebrow">Project information</p><h2>Ask us about relevant work.</h2><p>We are preparing the project gallery. In the meantime, tell us what you are planning and the team can share relevant examples of JCL’s completed construction work.</p><Link href="/contact" className="button">Request project examples</Link></div></section>}
    <section className="projects-office"><div className="projects-office-photo"><Image src={COMPANY_INFO.officeImages[0].src} alt={COMPANY_INFO.officeImages[0].alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div><p className="eyebrow">Visit JCL</p><h2>Meet us in<br />New Bortiano.</h2><p>{COMPANY_INFO.address}</p><p>{COMPANY_INFO.locationDetails.building}</p><Link href="/contact" className="text-link">Get directions and contact details</Link></div></section>
  </div></ConstructionLayout>;
}
