'use client';
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ConstructionInquiryForm from './ConstructionInquiryForm';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function InquiryModal({ isOpen, onClose, defaultService }: InquiryModalProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    close.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const nodes = dialog.current?.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]');
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="inquiry-modal" onClick={onClose}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        onClick={event => event.stopPropagation()}
        className="inquiry-modal-card"
      >
        <button ref={close} aria-label="Close inquiry" onClick={onClose} className="inquiry-modal-close">
          <X size={20} aria-hidden="true" />
        </button>
        <p className="eyebrow">Start a project</p>
        <h2 id="inquiry-title">Let&rsquo;s talk about<br />your <em>build</em>.</h2>
        <p className="inquiry-modal-lead">Tell us about the site, the type of building and the support you need. The team replies directly, with no handoffs.</p>
        <ConstructionInquiryForm initialService={defaultService === 'engineering' ? '' : defaultService} />
      </div>
    </div>
  );
}
