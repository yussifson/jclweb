'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PreferencesButton } from './PrivacyControls';
import { Linkedin, Music2, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, PARTNERSHIP_CONTACT } from '@/data/mockData';

const FOOTER_NAV: [string, string][] = [
  ['Real estate', '/properties'],
  ['Services', '/services'],
  ['Packages', '/packages'],
  ['Gallery', '/projects'],
  ['Cost Estimator', '/simulator'],
  ['Building from Abroad', '/building-from-abroad'],
  ['Tonefo', '/tonefo'],
  ['Partnerships', '/partnerships'],
  ['About', '/about'],
  ['How to verify us', '/verify'],
  ['Contact', '/contact'],
  ['Privacy policy', '/privacy'],
];

export default function Footer() {
  const pathname = usePathname();
  const partnerships = pathname === '/partnerships';
  const email = partnerships ? PARTNERSHIP_CONTACT.email : COMPANY_INFO.email;
  const socialLinks = [
    { title: 'LinkedIn', href: COMPANY_INFO.social.linkedin, Icon: Linkedin },
    { title: 'TikTok', href: COMPANY_INFO.social.tiktok, Icon: Music2 },
    { title: 'WhatsApp', href: partnerships ? PARTNERSHIP_CONTACT.whatsapp : COMPANY_INFO.social.whatsapp, Icon: MessageCircle },
  ];
  return (
    <footer className="site-footer">
      <div className="content-width footer-top">
        <div className="footer-pitch">
          {pathname === '/tonefo' ? (
            <>
              <p className="eyebrow">Tonefo</p>
              <h2>Looking for a <em>product</em>?</h2>
              <a href="#tonefo-contact" className="button button-light">Contact Tonefo</a>
            </>
          ) : partnerships ? (
            <>
              <p className="eyebrow">Partnerships</p>
              <h2>Let&rsquo;s work <em>together</em>.</h2>
              <a href="#enquiry" className="button button-light">Propose a partnership</a>
            </>
          ) : (
            <>
              <p className="eyebrow">Build with JCL</p>
              <h2>Good buildings begin<br />with a <em>conversation</em>.</h2>
              <Link href="/contact" className="button button-light">Tell us about your project</Link>
            </>
          )}
        </div>
        <div className="footer-contact">
          <p className="eyebrow">Find us in Ghana</p>
          <p className="footer-address">
            New Bortianor, near West Hills Mall.<br />
            GCB Bank building (top floor), adjacent to GRA.
          </p>
          <ul className="footer-contact-list">
            {(partnerships ? COMPANY_INFO.phones.slice(0, 1) : COMPANY_INFO.phones).map(phone => (
              <li key={phone.clean}>
                <a href={'tel:' + phone.clean}>{phone.number}</a>
              </li>
            ))}
            <li><a href={'mailto:' + email}>{email}</a></li>
          </ul>
        </div>
      </div>
      <div className="content-width footer-bottom">
        <div className="footer-bottom-brand">
          <Link href="/" className="footer-brand">JCL Royal Group</Link>
          <ul className="footer-socials" aria-label="JCL social accounts">
            {socialLinks.map(({ title, href, Icon }) => (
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
          <PreferencesButton />
        </nav>
        <p>© {new Date().getFullYear()} JCL Royal Group · Ghana</p>
      </div>
    </footer>
  );
}
