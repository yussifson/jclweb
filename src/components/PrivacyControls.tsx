'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { X } from 'lucide-react';
import { clearAnalyticsCookies, configured, lifetime, measurePage } from '@/lib/analytics';

const key = 'jcl.cookies.v1';
type Choice = { allowed: boolean; expires: number };
function read(): Choice | null {
  try {
    const data = JSON.parse(localStorage.getItem(key) || 'null');
    if (typeof data?.allowed === 'boolean' && Number.isFinite(data.expires) && data.expires > Date.now()) return data;
    if (data) localStorage.removeItem(key);
  } catch { /* A blocked browser store leaves analytics off. */ }
  return null;
}

export function PreferencesButton() {
  return <button type="button" className="cookie-trigger" onClick={() => window.dispatchEvent(new Event('jcl:preferences'))}>Cookie preferences</button>;
}

export default function PrivacyControls() {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined);
  const [enabled, setEnabled] = useState(false);
  const [warning, setWarning] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const sync = () => setChoice(read());
    sync();
    const open = () => {
      setEnabled(read()?.allowed === true);
      dialog.current?.showModal();
    };
    const storage = (event: StorageEvent) => { if (!event.key || event.key === key) sync(); };
    window.addEventListener('storage', storage);
    window.addEventListener('pageshow', sync);
    window.addEventListener('jcl:preferences', open);
    return () => {
      window.removeEventListener('jcl:preferences', open);
      window.removeEventListener('pageshow', sync);
      window.removeEventListener('storage', storage);
    };
  }, []);
  useEffect(() => {
    if (!choice) return;
    // Browser timers have a maximum delay shorter than the preference lifetime.
    const timer = window.setInterval(() => {
      if (Date.now() >= choice.expires) setChoice(null);
    }, 60000);
    return () => window.clearInterval(timer);
  }, [choice]);
  useEffect(() => {
    if (choice === undefined) return;
    if (!choice?.allowed || choice.expires <= Date.now()) {
      clearAnalyticsCookies();
      return;
    }
    return measurePage(path);
  }, [choice, path]);

  function save(allowed: boolean) {
    const next = { allowed, expires: Date.now() + lifetime * 1000 };
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setChoice(next);
      setWarning('');
    } catch {
      try { localStorage.removeItem(key); } catch {}
      setChoice({ ...next, allowed: false });
      setWarning('Your browser could not save your choice. Analytics is off for this visit.');
    }
    dialog.current?.close();
  }
  return <>
    {choice === null && path !== '/privacy' && (
      <aside className="cookie-banner" aria-label="Cookie choices">
        <div>
          <strong>Your cookie choices</strong>
          <p>We use essential storage to remember your choices. May we use Google Analytics to see which pages and features people use? You can change your mind in <PreferencesButton />. <Link href="/privacy">Privacy policy</Link></p>
        </div>
        <div className="cookie-actions">
          <button type="button" onClick={() => save(false)}>Reject optional</button>
          <button type="button" onClick={() => save(true)}>Allow analytics</button>
        </div>
      </aside>
    )}
    <dialog ref={dialog} className="cookie-panel" aria-labelledby="cookie-title">
      <div className="cookie-top">
        <h2 id="cookie-title">Cookie preferences</h2>
        <button type="button" aria-label="Close preferences" onClick={() => dialog.current?.close()}><X size={22} /></button>
      </div>
      <strong>Essential storage · Always on</strong>
      <p>We remember this choice for 180 days on this browser. Staff sign-in also needs session cookies.</p>
      <label><input type="checkbox" checked={enabled} onChange={e => setEnabled(e.target.checked)} /> Google Analytics</label>
      <p>Allow Google to measure page views and actions such as opening an enquiry. Turning this off stops future tracking and removes this site's analytics cookies.</p>
      {choice !== undefined && !configured() && <p>Analytics is currently inactive. If you allow it, measurement can start once JCL enables it.</p>}
      <div className="cookie-actions">
        <button type="button" onClick={() => save(false)}>Reject optional</button>
        <button type="button" onClick={() => save(enabled)}>Save choices</button>
      </div>
    </dialog>
    {warning && <p role="status" className="cookie-banner">{warning}</p>}
  </>;
}
