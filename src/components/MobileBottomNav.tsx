'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Layers, Building2, Phone, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, PARTNERSHIP_CONTACT } from '@/data/mockData';
export default function MobileBottomNav() {
 const pathname=usePathname();
 return <nav className="mobile-nav" aria-label="Mobile navigation">
 {[{label:'Home',href:'/',icon:Home},{label:'Services',href:'/services',icon:Layers},{label:'Gallery',href:'/projects',icon:Building2},{label:'Contact',href:'/contact',icon:Phone}].map(({label,href,icon:Icon})=><Link key={href} href={href} aria-current={pathname===href?'page':undefined}><Icon size={20} strokeWidth={1.6}/><span>{label}</span></Link>)}
 <a className="mobile-chat" href={pathname === '/partnerships' ? PARTNERSHIP_CONTACT.whatsapp : COMPANY_INFO.social.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with JCL on WhatsApp">
   <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
   <span>Chat</span>
 </a>
 </nav>;
}
