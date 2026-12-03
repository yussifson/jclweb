'use client';
import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import SocialLinks from './SocialLinks';
import FloatingActions from './FloatingActions';
import InquiryModal from './InquiryModal';

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  return <div className="min-h-screen flex flex-col bg-white">
    <Navbar onOpenInquiry={() => setInquiryOpen(true)} />
    <main id="main-content" className="site-main">{children}</main>
    <SocialLinks />
    <Footer />
    <FloatingActions onOpenInquiry={() => setInquiryOpen(true)} />
    <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} defaultService="engineering" />
  </div>;
}
