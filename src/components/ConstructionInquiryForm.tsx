'use client';

import { useEffect, useRef, useState } from 'react';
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
  const [copyNotice, setCopyNotice] = useState('');
  const requestId = useRef('');
  const locked = useRef(false);
  const preview = useRef<HTMLTextAreaElement>(null);
  const feedback = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
    if (error || draft || accepted) feedback.current?.focus();
  }, [error, draft, accepted]);

  function resetFeedback() {
    requestId.current = '';
    setDraft('');
    setError('');
    setCopyNotice('');
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current || available === null) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const inquiry = projectInquiry(fields);
    if (!inquiry) {
      setError('Check your name, email address, project description and permission to share.');
      return;
    }
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (!available || submitter?.getAttribute('value') === 'draft') {
      setDraft(inquiry.body);
      return;
    }
    locked.current = true;
    setPending(true);
    setError('');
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

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyNotice('Message copied. Paste it into an email to ' + email + '.');
    } catch {
      preview.current?.select();
      setCopyNotice('Message selected. Use Copy on your device.');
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
        {available === null ? 'Checking delivery options...' : available
          ? 'Submit directly to JCL by email through Resend, or choose a messaging app to send it yourself.'
          : 'Choose an email app or WhatsApp below, then press Send in that app to reach JCL.'}
        {' '}Leave out sensitive documents and bank details. <a href="/privacy#enquiries" target="_blank" rel="noopener noreferrer">Privacy policy</a>
      </p>
      <label className="enquiry-permission">
        <input name="consent" type="checkbox" required />
        <span>I agree to share my details through the selected service so JCL can respond to my enquiry.</span>
      </label>
      <div className="inquiry-form-actions">
        {available && <button type="submit" value="direct" className="button">{pending ? 'Submitting...' : 'Submit enquiry'}</button>}
        <button type="submit" value="draft" disabled={available === null} className={available ? 'text-link' : 'button'}>
          {available ? 'Other ways to send' : 'Choose email or WhatsApp'}
        </button>
      </div>
      </fieldset>
      <div ref={feedback} tabIndex={-1} hidden={!error && !draft} className="inquiry-options">
        {error && <p role="alert">{error}</p>}
        {draft && <>
          <strong>Send to {email}</strong>
          <p>Opening an app shares this draft with its provider. Review it and press Send there.</p>
          <textarea ref={preview} aria-label="Enquiry draft" readOnly value={draft} rows={6} />
          <div className="inquiry-channels">
            <a target="_blank" rel="noopener noreferrer" href={'https://mail.google.com/mail/?view=cm&fs=1&to=' + email + '&su=' + subject + '&body=' + body}>Gmail</a>
            <a target="_blank" rel="noopener noreferrer" href={'https://outlook.live.com/mail/0/deeplink/compose?to=' + email + '&subject=' + subject + '&body=' + body}>Outlook.com</a>
            <a target="_blank" rel="noopener noreferrer" href={whatsapp + '?text=' + body}>WhatsApp</a>
            <button type="button" onClick={copy}>Copy message</button>
            <a href={'mailto:' + email + '?subject=' + subject + '&body=' + body}>Default email app</a>
          </div>
          <span role="status">{copyNotice}</span>
        </>}
      </div>
    </form>
  );
}
