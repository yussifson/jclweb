import { Linkedin, MessageCircle, Music2 } from 'lucide-react';
import { COMPANY_INFO } from '@/data/mockData';

export default function SocialLinks() {
 const links = [
  { title: 'LinkedIn', detail: 'Company updates', href: COMPANY_INFO.social.linkedin, Icon: Linkedin },
  { title: 'TikTok', detail: 'Videos from JCL', href: COMPANY_INFO.social.tiktok, Icon: Music2 },
  { title: 'WhatsApp', detail: 'Talk to our team', href: COMPANY_INFO.social.whatsapp, Icon: MessageCircle },
 ];
 return <section className="social-section" aria-labelledby="social-title"><div className="content-width social-inner">
  <div><p className="eyebrow">Stay connected</p><h2 id="social-title">Follow JCL.</h2><p>Find our updates and connect with the team.</p></div>
  <nav className="social-links" aria-label="JCL social accounts">{links.map(({title,detail,href,Icon})=><a key={title} href={href} target="_blank" rel="noopener noreferrer"><Icon size={26} aria-hidden="true"/><span><strong>{title}</strong><small>{detail}</small><small className="social-window">Opens in a new tab</small></span></a>)}</nav>
 </div></section>;
}
