'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { projectInquiry, serviceOptions } from '@/lib/projectInquiry';
import { COMPANY_INFO } from '@/data/mockData';

const endpoint = '/api/project-inquiry';
const email = COMPANY_INFO.email;
const subject = encodeURIComponent('JCL construction project inquiry');
const whatsapp = 'https://wa.me/' + COMPANY_INFO.phones[0].clean.replace('+', '');

export default function ConstructionInquiryForm({ initialService = '' }: { initialService?: string }) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [pending, setPending] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState('');
  const [ready, setReady] = useState(false);
  const requestId = useRef('');
  const locked = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReady(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    fetch(endpoint, { signal: controller.signal, cache: 'no-store' })
      .then(response => response.ok ? response.json() : null)
      .then(data => setAvailable(data?.available === true))
      .catch(() => setAvailable(false))
      .finally(() => window.clearTimeout(timeout));
    return () => { controller.abort(); window.clearTimeout(timeout); };
  }, []);

  useEffect(() => {
    if (error || accepted) feedback.current?.focus();
  }, [error, accepted]);

  function resetFeedback() {
    requestId.current = '';
    setDraft('');
    setError('');
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value');
    if (locked.current || !ready || !channel) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const inquiry = projectInquiry(fields);
    if (!inquiry) {
      setError('Check your name, email address, project description and permission to share.');
      return;
    }
    setError('');
    if (channel === 'whatsapp') {
      setDraft('');
      window.open(whatsapp + '?text=' + encodeURIComponent(inquiry.body), '_blank', 'noopener,noreferrer');
      document.dispatchEvent(new Event('jcl:whatsapp-draft'));
      return;
    }
    if (channel === 'email') {
      setDraft(inquiry.body);
      document.dispatchEvent(new Event('jcl:email-draft'));
      window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + encodeURIComponent(inquiry.body);
      return;
    }
    if (channel !== 'direct' || !available) return;
    locked.current = true;
    setPending(true);
    setDraft('');
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, requestId: requestId.current }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 202 && (await response.json()).accepted === true) {
        setAccepted(true);
        document.dispatchEvent(new Event('jcl:inquiry-accepted'));
        return;
      }
      if (response.status === 503) setAvailable(false);
      setError(response.status === 429
        ? 'Please wait a minute before trying again, or use one of the options below.'
        : 'We could not confirm submission. Your details are still here. Please retry or use another option below.');
      setDraft(inquiry.body);
    } catch {
      setError('We could not confirm submission. Retry with the same details or use an option below.');
      setDraft(inquiry.body);
    } finally {
      setPending(false);
      locked.current = false;
    }
  }

  if (accepted) return (
    <div className="inquiry-form-status" role="status" tabIndex={-1} ref={feedback}>
      <strong>Enquiry submitted</strong>
      <p>Our email service accepted your message for {email}. You do not need to send another copy.</p>
      <button type="button" className="text-link" onClick={() => { resetFeedback(); setAccepted(false); }}>Start another enquiry</button>
    </div>
  );

  const body = encodeURIComponent(draft);
  return (
    <form method="post" onSubmit={submit} onChange={resetFeedback} className="inquiry-form">
      <fieldset disabled={pending} className="inquiry-fields">
        <input type="text" hidden name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" />
        <div className="inquiry-form-row">
          <label>
            <span>Full name <em>required</em></span>
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            <span>Email address <em>required</em></span>
            <input name="email" type="email" maxLength={254} autoComplete="email" required />
          </label>
        </div>
        <div className="inquiry-form-row">
          <label>
            <span>Phone number</span>
            <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="055 000 0000" />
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
          {available
            ? 'Send email submits directly to JCL. WhatsApp opens a draft for you to send.'
            : 'Choose WhatsApp or Email to open your enquiry in that app. Review it and press Send.'}
          {' '}<a href="/privacy#enquiries" target="_blank" rel="noopener noreferrer">Privacy policy</a>
        </p>
        <label className="enquiry-permission">
          <input name="consent" type="checkbox" required />
          <span>I agree to share my details through the selected service so JCL can respond to my enquiry.</span>
        </label>
        <div className="inquiry-form-actions">
          <button type="submit" value="whatsapp" disabled={!ready}>
            <MessageCircle size={19} aria-hidden="true" /> WhatsApp
          </button>
          <button type="submit" value={available ? 'direct' : 'email'} disabled={!ready || available === null}>
            <Mail size={19} aria-hidden="true" /> {pending ? 'Sending...' : available ? 'Send email' : 'Email'}
          </button>
        </div>
      </fieldset>
      <div ref={feedback} tabIndex={-1} hidden={!error && !draft} className="inquiry-help">
        {error && <p role="alert">{error}</p>}
        {draft && <p role="status">
          {error ? 'Send manually with ' : 'No email app? Open your draft in '}
          <a target="_blank" rel="noopener noreferrer" href={'https://mail.google.com/mail/?view=cm&fs=1&to=' + email + '&su=' + subject + '&body=' + body}>Gmail</a>
          {' or '}
          <a target="_blank" rel="noopener noreferrer" href={'https://outlook.live.com/mail/0/deeplink/compose?to=' + email + '&subject=' + subject + '&body=' + body}>Outlook</a>.
        </p>}
      </div>
    </form>
  );
}
