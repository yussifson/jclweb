'use client';
import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingActions from './FloatingActions';
import InquiryModal from './InquiryModal';
import PrivacyControls from './PrivacyControls';

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  return <div className="jcl-site min-h-screen flex flex-col bg-white">
    <Navbar onOpenInquiry={() => setInquiryOpen(true)} />
    <main id="main-content" className="site-main">{children}</main>
    <Footer />
    <FloatingActions onOpenInquiry={() => setInquiryOpen(true)} />
    <PrivacyControls />
    <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} defaultService="engineering" />
  </div>;
}
