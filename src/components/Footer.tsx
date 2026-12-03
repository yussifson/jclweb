import Link from 'next/link';
import { COMPANY_INFO } from '@/data/mockData';
export default function Footer() {
 return <footer className="site-footer">
   <div className="content-width footer-top"><div><p className="eyebrow">Build with JCL</p><h2>Good buildings begin<br />with a conversation.</h2><Link href="/contact" className="button button-light">Tell us about your project</Link></div><div className="footer-contact"><p className="eyebrow">Find us in Ghana</p><p>New Bortiano, near West Hills Mall.<br />GCB Bank building, adjacent to GRA.</p><a href={'tel:'+COMPANY_INFO.phones[0].clean}>{COMPANY_INFO.phones[0].number}</a><a href={'mailto:'+COMPANY_INFO.email}>{COMPANY_INFO.email}</a></div></div>
   <div className="content-width footer-bottom"><Link href="/" className="footer-brand">JCL REAL ESTATE</Link><nav aria-label="Footer navigation">{[['Services','/services'],['Packages','/packages'],['Projects','/projects'],['About','/about'],['Contact','/contact'],['Tonefo','/tonefo']].map(([title,url])=><Link key={url} href={url}>{title}</Link>)}</nav><p>© {new Date().getFullYear()} JCL Real Estate</p></div>
 </footer>;
}
