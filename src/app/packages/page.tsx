import Link from 'next/link';
import ConstructionLayout from '@/components/ConstructionLayout';
const packages=[
{title:'40% / 60%',label:'Split payment',description:'Discuss the 40% / 60% construction package with our team and request the payment agreement for your project.'},
{title:'Pay as you go',label:'Stage payments',description:'Plan payments around stages of construction. Discuss the stage amounts and work schedule before agreeing your project.'},
{title:'Full payment',label:'Complete payment',description:'Choose full payment for the agreed construction work. Request a project scope and quotation from our team.'}];
export default function PackagesPage() {
return <ConstructionLayout><div className="content-width"><header className="page-heading"><p className="eyebrow">Construction packages</p><h1>Your project.<br /><em>Your way forward.</em></h1><p>Choose a starting point for the conversation. We’ll discuss the scope of your build, the quotation and the payment arrangement together.</p></header><div className="package-grid">{packages.map((item,index)=><article className={'package-card'+(index===0?' featured':'')} key={item.title}><span className="eyebrow" style={{color:index===0?'#dba17c':undefined}}>{item.label}</span><h2>{item.title}</h2><p>{item.description}</p><Link href="/contact?service=payment-packages" className="text-link">Discuss this package</Link></article>)}</div><p className="package-note">The scope of work and payment terms are agreed directly with JCL before construction begins.</p></div></ConstructionLayout>;
}
