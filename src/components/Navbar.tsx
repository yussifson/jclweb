'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, PARTNERSHIP_CONTACT } from '@/data/mockData';
import MobileBottomNav from './MobileBottomNav';

const NAV_ITEMS: [string, string][] = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Tonefo', '/tonefo'],
  ['Gallery', '/projects'],
  ['Packages', '/packages'],
  ['Partnerships', '/partnerships'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

export default function Navbar({ onOpenInquiry }: { onOpenInquiry?: () => void }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const partnerships = pathname === '/partnerships';
  const tonefo = pathname === '/tonefo';
  const contactTarget = partnerships ? '#enquiry' : tonefo ? '#tonefo-contact' : null;
  const navigating = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    navigating.current = false;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const close = () => setOpen(false);
    const media = window.matchMedia('(min-width: 1024px)');
    function keys(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const elements = panel.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', keys);
    media.addEventListener('change', close);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', keys);
      media.removeEventListener('change', close);
      if (!navigating.current) trigger.current?.focus();
    };
  }, [open]);

  const followMenuLink = () => {
    navigating.current = true;
    setOpen(false);
  };

  const inquiry = () => {
    setOpen(false);
    if (onOpenInquiry) onOpenInquiry();
    else window.location.href = '/contact';
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="JCL Royal Group home">
          <Image
            src="/images/jcl-real-estate-logo.jpg"
            alt="JCL Real Estate"
            width={56}
            height={56}
            priority
            className="company-logo"
          />
          <span>
            <strong>JCL <span>Royal Group</span></strong>
            <small>Bortianor · Ghana</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(([label, href]) => (
            <Link href={href} key={href} aria-current={pathname === href ? 'page' : href === '/services' && pathname.startsWith('/services/') ? 'location' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="mobile-partner" href="/partnerships" aria-current={partnerships ? 'page' : undefined}>Partnerships</Link>
        {contactTarget ? (
          <a className="button header-inquiry" href={contactTarget}>Get in touch <ArrowUpRight size={17} /></a>
        ) : (
          <button className="button header-inquiry" onClick={inquiry}>Get in touch <ArrowUpRight size={17} /></button>
        )}

        <button
          ref={trigger}
          className="menu-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="company-menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} />
          <span>Menu</span>
        </button>
      </header>

      {open && (
        <div className="menu-backdrop" onClick={() => setOpen(false)}>
          <div
            ref={panel}
            id="company-menu"
            className="company-menu"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-title"
            onClick={e => e.stopPropagation()}
          >
            <div className="menu-top">
              <span id="menu-title" className="eyebrow">Discover JCL</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)}><X /></button>
            </div>
            <nav aria-label="Company navigation">
              {NAV_ITEMS.map(([label, href]) => (
                <Link key={href} href={href} aria-current={pathname === href ? 'page' : href === '/services' && pathname.startsWith('/services/') ? 'location' : undefined} onClick={followMenuLink}>{label}</Link>
              ))}
            </nav>
            <div className="menu-contact">
              <p>Something in mind?<br />{partnerships ? 'Talk to our partnership team.' : tonefo ? 'Ask about a product.' : "Let's talk about your build."}</p>
              {contactTarget ? (
                <a className="button" href={contactTarget} onClick={followMenuLink}>{tonefo ? 'Contact Tonefo' : 'Discuss a partnership'}</a>
              ) : (
                <button className="button" onClick={inquiry}>Start a project</button>
              )}
              <a href={'tel:' + COMPANY_INFO.phones[0].clean}>{COMPANY_INFO.phones[0].number}</a>
              <a href={partnerships ? PARTNERSHIP_CONTACT.whatsapp : COMPANY_INFO.social.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      )}
      <MobileBottomNav />
    </>
  );
}
