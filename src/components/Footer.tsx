import Link from 'next/link';
import { Linkedin, Music2, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/data/mockData';

const FOOTER_NAV: [string, string][] = [
  ['Services', '/services'],
  ['Packages', '/packages'],
  ['Gallery', '/projects'],
  ['Cost Estimator', '/simulator'],
  ['Building from Abroad', '/building-from-abroad'],
  ['Tonefo', '/tonefo'],
  ['About', '/about'],
  ['How to verify us', '/verify'],
  ['Contact', '/contact'],
];

const SOCIAL_LINKS = [
  { title: 'LinkedIn', href: COMPANY_INFO.social.linkedin, Icon: Linkedin },
  { title: 'TikTok', href: COMPANY_INFO.social.tiktok, Icon: Music2 },
  { title: 'WhatsApp', href: COMPANY_INFO.social.whatsapp, Icon: MessageCircle },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-top">
        <div className="footer-pitch">
          <p className="eyebrow">Build with JCL</p>
          <h2>Good buildings begin<br />with a <em>conversation</em>.</h2>
          <Link href="/contact" className="button button-light">Tell us about your project</Link>
        </div>
        <div className="footer-contact">
          <p className="eyebrow">Find us in Ghana</p>
          <p className="footer-address">
            New Bortiano, near West Hills Mall.<br />
            GCB Bank building (top floor), adjacent to GRA.
          </p>
          <ul className="footer-contact-list">
            {COMPANY_INFO.phones.map(phone => (
              <li key={phone.clean}>
                <a href={'tel:' + phone.clean}>{phone.number}</a>
              </li>
            ))}
            <li><a href={'mailto:' + COMPANY_INFO.email}>{COMPANY_INFO.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="content-width footer-bottom">
        <div className="footer-bottom-brand">
          <Link href="/" className="footer-brand">JCL Real Estate</Link>
          <ul className="footer-socials" aria-label="JCL social accounts">
            {SOCIAL_LINKS.map(({ title, href, Icon }) => (
              <li key={title}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={'JCL on ' + title + ' (opens in a new tab)'}>
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer navigation">
          {FOOTER_NAV.map(([title, url]) => (
            <Link key={url} href={url}>{title}</Link>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} JCL Real Estate · Construction in Ghana</p>
      </div>
    </footer>
  );
}
