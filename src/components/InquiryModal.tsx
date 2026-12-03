'use client';
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ConstructionInquiryForm from './ConstructionInquiryForm';

interface InquiryModalProps { isOpen: boolean; onClose: () => void; defaultService?: string; }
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
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKey); previousFocus?.focus(); };
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4" onClick={onClose}>
    <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="inquiry-title" onClick={event => event.stopPropagation()} className="relative bg-white rounded-lg max-w-2xl w-full max-h-[90dvh] overflow-y-auto p-6 sm:p-8">
      <button ref={close} aria-label="Close inquiry" onClick={onClose} className="absolute right-4 top-4 p-2 rounded-md hover:bg-slate-100"><X className="w-5 h-5" /></button>
      <h2 id="inquiry-title" className="text-2xl font-semibold pr-10">Discuss your construction project</h2>
      <p className="text-base text-slate-600 mt-3 mb-7">Tell us what you would like to build and the support you need.</p>
      <ConstructionInquiryForm initialService={defaultService === 'engineering' ? '' : defaultService} />
    </div>
  </div>;
}
