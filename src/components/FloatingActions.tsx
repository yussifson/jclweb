'use client';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO, PARTNERSHIP_CONTACT } from '@/data/mockData';

export default function FloatingActions(_props: { onOpenInquiry: () => void }) {
  const pathname = usePathname();
  return (
    <a
      className="whatsapp-action"
      href={pathname === '/partnerships' ? PARTNERSHIP_CONTACT.whatsapp : COMPANY_INFO.social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with JCL on WhatsApp"
    >
      <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
      <span>Message on WhatsApp</span>
    </a>
  );
}
