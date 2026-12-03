'use client';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/data/mockData';
export default function FloatingActions(_props: { onOpenInquiry: () => void }) {
 return <a className="whatsapp-action" href={COMPANY_INFO.social.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with JCL on WhatsApp"><MessageCircle size={23} strokeWidth={1.7}/><span>Let’s talk</span></a>;
}
