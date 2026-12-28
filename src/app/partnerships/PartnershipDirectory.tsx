'use client';

import { PARTNERSHIP_CONTACT } from '@/data/mockData';
import credits from '../../../public/images/partnerships/credits.json';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDownRight, Mail, MessageCircle, X } from 'lucide-react';

const opportunities = [
  {
    title: 'Real estate & land development', image: '/images/projects/bortianor.webp',
    text: 'JCL Real Estate works with landowners and developers on homes and estates. Bring a site for a survey, cost plan or discussion about phased development.',
  },
  {
    title: 'Civil construction & infrastructure', image: '/images/partnerships/civil.jpg',
    text: 'We welcome contractors, architects and engineers with building, drainage, road or estate infrastructure projects. Share drawings or quantities for a defined package of work.',
  },
  {
    title: 'Mining & industrial supply', image: '/images/partnerships/mining.jpg',
    text: 'JCL Mining welcomes mine operators, industrial suppliers and joint venture partners for site preparation, supplies and larger mining proposals, subject to site checks and approvals.',
  },
  {
    title: 'Heavy equipment & machinery', image: '/images/partnerships/equipment.jpg',
    text: 'We arrange machine hire and want to work with manufacturers and dealers on earthmoving equipment, spare parts, maintenance and local warranty support.',
  },
  {
    title: 'Steelwork, welding & fabrication', image: '/images/partnerships/steel.jpg',
    text: 'Our civil teams work with specialist fabricators. We welcome partners for structural steel, safety tanks, rubber lining and heavy machinery repairs.',
  },
  {
    title: 'Electronics & appliances', image: '/images/partnerships/appliances.jpg',
    text: 'JCL Electronics supplies electrical goods, including Tonefo products. We invite brands and distributors to discuss appliances, gadgets, installation and after-sales service.',
  },
  {
    title: 'Solar energy & smart homes', image: '/images/partnerships/solar.jpg',
    text: 'We welcome solar suppliers, installers and automation specialists who can help design, commission and support energy and smart-home systems in Ghana.',
  },
  {
    title: 'Travel, tours & hospitality', image: '/images/partnerships/mole-safari.jpg',
    text: 'JCL Travel and Tour invites agencies, tour operators, hotels and transport providers to propose itineraries, accommodation and local travel arrangements.',
  },
  {
    title: 'Vehicles & electric mobility', image: '/images/partnerships/kantanka-otumfo.jpg',
    text: 'We invite vehicle manufacturers, fleet operators and dealers to test a model on a specific route in Ghana and plan servicing, parts and technical support.',
  },
  {
    title: 'Technical training & maintenance', image: '/images/partnerships/ghana-car-repair.jpg',
    text: 'We welcome training institutions and technical partners for supervised training in mechanics, welding, equipment servicing and property maintenance.',
  },
  {
    title: 'Investment & joint ventures', image: '/images/partnerships/investment.jpg',
    text: 'Landowners, investors and project sponsors can bring a specific opportunity. Together we can review the site, costs, contributions and reporting before agreeing terms.',
  },
  {
    title: 'Regional projects & logistics', image: '/images/partnerships/logistics.jpg',
    text: 'We’re exploring future projects across Africa. Local contractors, logistics providers and engineering teams can propose a first assignment in their market.',
  },
];

const { email, whatsapp, number } = PARTNERSHIP_CONTACT;

export default function PartnershipDirectory({ children }: { children: React.ReactNode }) {
  const [sector, setSector] = useState('');
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState('');
  const [permission, setPermission] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const subject = sector || 'General partnership enquiry';
  const introduction = 'Hello JCL Royal Group, I would like to discuss ' +
    (sector ? 'a partnership in ' + sector : 'a partnership opportunity') + '.';
  const template = introduction + '\n\nName and organisation: \nCountry and project location: \nWhat we can offer: \nWhat we would like to explore with JCL: ';
  const body = drafts[sector] ?? template;
  const topic = 'JCL partnership | ' + subject;
  const fields = 'subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
  const mailto = 'mailto:' + email + '?' + fields;
  const webFields = 'to=' + encodeURIComponent(email) + '&' + fields;

  function openDraft() {
    setNotice('');
    setPermission(false);
    dialog.current?.showModal();
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(body);
      setNotice('Message copied.');
    } catch {
      editor.current?.focus();
      editor.current?.select();
      setNotice('Message selected. Use your device’s Copy command.');
    }
  }

  return (
    <>
      <div className="partner-grid">
        {opportunities.map(({ title, image, text }) => (
          <article key={title}>
            <div className="sector-photo">
              <Image src={image} alt="" fill sizes="(max-width: 700px) 94vw, (max-width: 1023px) 46vw, (max-width: 1400px) 31vw, 420px" />
              <h3>{title}</h3>
            </div>
            <p>{text}</p>
            <a href="#enquiry" onClick={() => setSector(title)}>
              Discuss this area<span className="sr-only">{' — ' + title}</span> <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
      <div className="sector-note">
        <span>Photos illustrate partnership areas. <a href="/projects">See JCL projects</a></span>
        <details>
          <summary>Photo credits</summary>
          <ul>
            <li><a href={credits['mole-safari.jpg']}>Safari vehicle in Mole National Park</a> by Matti Blume</li>
            <li><a href={credits['kantanka-otumfo.jpg']}>Kantanka Otumfo</a> by Zyfloss</li>
            <li><a href={credits['ghana-car-repair.jpg']}>Car Repair 1</a> by SAgbley</li>
          </ul>
          These three photos are from Wikimedia Commons under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. They are cropped and shaded for display.
        </details>
      </div>
      {children}
      <section className="partner-contact" id="enquiry" tabIndex={-1} aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">Partnership enquiries</p>
          <h2 id="contact-title">Tell us about <em>your idea</em>.</h2>
          <p>Introduce your organisation, where you work and what you’d like to do together. Our Accra team can then identify the right company and the next step.</p>
          <address>
            <strong>Mubarik Yussif</strong> · Partnership &amp; Research Lead
            <a href={'mailto:' + email}>{email}</a>
            <a href="tel:+233552666222">Office · +233 55 266 6222</a>
          </address>
        </div>
        <div className="partner-compose">
          <label htmlFor="sector">Partnership area</label>
          <select id="sector" value={sector} onChange={event => setSector(event.target.value)}>
            <option value="">General or multiple areas</option>
            {opportunities.map(({ title }) => <option key={title}>{title}</option>)}
          </select>
          <p>Your chosen app receives the draft when it opens. Send it to let JCL use your details to respond. <a href="/privacy#enquiries" target="_blank" rel="noopener noreferrer">Privacy policy</a></p>
          <div>
            <a className="button" href={body === template ? mailto : '#enquiry'} onClick={event => {
              if (body === template && window.matchMedia('(max-width: 767px) and (pointer: coarse)').matches) return;
              event.preventDefault();
              openDraft();
            }}><Mail size={18} /> Open email draft</a>
            <button type="button" className="draft-mobile" onClick={openDraft}>View draft on this page</button>
            <a className="button partner-chat" href={whatsapp + '?text=' + encodeURIComponent(template)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp {number}</a>
          </div>
          <dialog className="partner-draft" aria-labelledby="draft-title" ref={dialog}>
            <div className="draft-heading">
              <h3 id="draft-title">Partnership email</h3>
              <button type="button" aria-label="Close draft" onClick={() => dialog.current?.close()}><X size={22} /></button>
            </div>
            <dl>
              <dt>To</dt><dd>{email}</dd>
              <dt>Subject</dt><dd>{topic}</dd>
            </dl>
            <label htmlFor="draft-body">Message</label>
            <textarea ref={editor} id="draft-body" value={body} onChange={event => {
              setDrafts({ ...drafts, [sector]: event.target.value });
              setNotice('');
            }} />
            <label className="enquiry-permission">
              <input type="checkbox" checked={permission} onChange={e => setPermission(e.target.checked)} />
              <span>I agree to share this draft with my email provider and allow JCL to respond when I send it. <a href="/privacy#enquiries" target="_blank" rel="noopener noreferrer">Privacy policy</a></span>
            </label>
            <p>Choose an app to share your draft, or copy the message yourself.</p>
            <div className="draft-actions">
              <a aria-disabled={!permission} href={permission ? 'https://mail.google.com/mail/?view=cm&fs=1&' + webFields.replace('subject=', 'su=') : undefined} target="_blank" rel="noopener noreferrer">Gmail</a>
              <a aria-disabled={!permission} href={permission ? 'https://outlook.live.com/mail/0/deeplink/compose?' + webFields : undefined} target="_blank" rel="noopener noreferrer">Outlook.com</a>
              <a aria-disabled={!permission} href={permission ? mailto : undefined}>Email app</a>
              <button type="button" onClick={copyMessage}>Copy message</button>
            </div>
            <div role="status">{notice}</div>
          </dialog>
        </div>
      </section>
    </>
  );
}
