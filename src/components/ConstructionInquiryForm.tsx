'use client';
import { useState } from 'react';
import { constructionServices } from '@/data/construction';
import { COMPANY_INFO } from '@/data/mockData';

export default function ConstructionInquiryForm({ initialService = '' }: { initialService?: string }) {
  const [prepared, setPrepared] = useState(false);
  const field = 'mt-2 w-full rounded-none border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700';
  function prepareEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = ['Name: ' + data.get('name'), 'Email: ' + data.get('email'), 'Phone: ' + data.get('phone'), 'Service: ' + data.get('service'), '', String(data.get('message'))].join('\n');
    window.location.href = 'mailto:' + COMPANY_INFO.email + '?subject=' + encodeURIComponent('JCL construction project inquiry') + '&body=' + encodeURIComponent(body);
    setPrepared(true);
  }
  return <form onSubmit={prepareEmail} className="space-y-5">
    <div className="grid sm:grid-cols-2 gap-5">
      <label className="block text-sm font-semibold">Full name (required)<input name="name" autoComplete="name" required maxLength={120} className={field} /></label>
      <label className="block text-sm font-semibold">Email address (required)<input name="email" type="email" autoComplete="email" required className={field} /></label>
    </div>
    <div className="grid sm:grid-cols-2 gap-5">
      <label className="block text-sm font-semibold">Phone number (optional)<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
      <label className="block text-sm font-semibold">Service<select name="service" defaultValue={initialService} className={field}><option value="">General construction inquiry</option>{constructionServices.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}<option value="payment-packages">Payment packages</option></select></label>
    </div>
    <label className="block text-sm font-semibold">Tell us about your project (required)<textarea name="message" required rows={4} maxLength={2000} placeholder="Location, type of building and the support you need…" className={field} /></label>
    <p className="text-sm text-slate-600 leading-relaxed">This opens a draft in your email app. Review and send it there to contact JCL. You can also email {COMPANY_INFO.email} directly.</p>
    <button type="submit" className="button">Prepare email inquiry</button>
    {prepared && <p role="status" className="text-sm text-slate-700">Your email app was requested. Your inquiry has not been sent by this website. If no app opened, use the email address above or contact us on WhatsApp.</p>}
  </form>;
}
