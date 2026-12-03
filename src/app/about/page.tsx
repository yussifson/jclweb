'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ConstructionLayout from '@/components/ConstructionLayout';
import AgentCard from '@/components/AgentCard';
import InquiryModal from '@/components/InquiryModal';
import { MOCK_AGENTS } from '@/data/mockData';
import { constructionIntro } from '@/data/construction';

export default function AboutPage() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  return <ConstructionLayout><div className="content-width py-14 sm:py-20">
    <header className="about-overview"><div><p className="eyebrow">About JCL Real Estate</p><h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Focused on building.</h1><p className="mt-6 text-lg text-slate-600 leading-relaxed">{constructionIntro}</p><p className="mt-5 text-base text-slate-600 leading-relaxed">We work with clients on residential and commercial construction, from architectural drawings and bills of quantities to project management and land surveying.</p><Link href="/services" className="inline-block mt-6 font-semibold text-[#102b3c] underline underline-offset-4">Explore our construction services</Link></div><figure className="about-office"><Image src="/images/office/office-building-1.jpg" alt="JCL office in New Bortiano" width={900} height={600} sizes="(max-width: 767px) 100vw, 45vw" /><figcaption>Our office in New Bortiano, Ghana</figcaption></figure></header>
    <section className="team-section"><div className="team-section-heading"><p className="eyebrow">The people at JCL</p><h2>Meet our team</h2><p>Contact our team about your construction plans and the support you need.</p></div><div className="team-grid">{MOCK_AGENTS.filter(agent => ['agent-ceo', 'agent-account-manager'].includes(agent.id)).map(agent => <AgentCard key={agent.id} agent={agent} onContact={() => setInquiryOpen(true)} />)}</div></section>
    <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} defaultService="engineering" />
  </div></ConstructionLayout>;
}
