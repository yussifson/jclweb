'use client';
import { useState } from 'react';
import { paymentPackages } from '@/data/paymentPackages';
import { constructionServices } from '@/data/construction';
import { COMPANY_INFO } from '@/data/mockData';

const WA_NUMBER = COMPANY_INFO.phones[0].clean.replace('+', '');
const serviceOptions = [
  { id: '', title: 'General construction inquiry' },
  ...constructionServices,
  { id: 'payment-packages', title: 'Payment packages' },
  ...paymentPackages.map(pkg => ({ id: pkg.id, title: 'Payment package: ' + pkg.title })),
];

export default function ConstructionInquiryForm({ initialService = '' }: { initialService?: string }) {
  const [draft, setDraft] = useState<'whatsapp' | 'email' | null>(null);

  function buildMessage(data: FormData) {
    const service = serviceOptions.find(option => option.id === data.get('service'));
    return [
      'New project inquiry from the JCL website.',
      '',
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'Phone: ' + data.get('phone'),
      'Service: ' + (service ?? serviceOptions[0]).title,
      '',
      String(data.get('message')),
    ].join('\n');
  }

  function openWhatsAppDraft(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = encodeURIComponent(buildMessage(data));
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + text, '_blank', 'noopener');
    setDraft('whatsapp');
  }

  function openEmailDraft(event: React.MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.closest('form');
    if (!form) return;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = encodeURIComponent(buildMessage(data));
    const subject = encodeURIComponent('JCL construction project inquiry');
    window.location.href = 'mailto:' + COMPANY_INFO.email + '?subject=' + subject + '&body=' + body;
    setDraft('email');
  }

  return (
    <form onSubmit={openWhatsAppDraft} onChange={() => setDraft(null)} className="inquiry-form">
      <div className="inquiry-form-row">
        <label>
          <span>Full name <em>required</em></span>
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span>Email address <em>required</em></span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="inquiry-form-row">
        <label>
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="055 000 0000" />
        </label>
        <label>
          <span>Service of interest</span>
          <select name="service" defaultValue={initialService}>
            {serviceOptions.map(s => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>Tell us about your project <em>required</em></span>
        <textarea
          name="message"
          required
          rows={4}
          maxLength={2000}
          placeholder="Site location, type of building and the support you need…"
        />
      </label>
      <p className="inquiry-form-note">
        Choose WhatsApp or email to prepare a draft. Review it and press Send in the app to reach JCL.
      </p>
      <div className="inquiry-form-actions">
        <button type="submit" className="button">Open WhatsApp draft</button>
        <button type="button" className="text-link" onClick={openEmailDraft}>
          Open email draft
        </button>
      </div>
      {draft === 'whatsapp' && (
        <p role="status" className="inquiry-form-status">
          WhatsApp should have opened with your message ready to send. Tap send there to reach the JCL team.
        </p>
      )}
      {draft === 'email' && (
        <p role="status" className="inquiry-form-status">
          Your email app was requested. Review and send the draft there, or email <a href={'mailto:' + COMPANY_INFO.email}>{COMPANY_INFO.email}</a> directly.
        </p>
      )}
    </form>
  );
}
