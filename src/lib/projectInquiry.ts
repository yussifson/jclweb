import { paymentPackages } from '@/data/paymentPackages';
import { constructionServices } from '@/data/construction';

export const serviceOptions = [
  { id: '', title: 'General construction inquiry' },
  ...constructionServices,
  { id: 'payment-packages', title: 'Payment packages' },
  ...paymentPackages.map(pkg => ({ id: pkg.id, title: 'Payment package: ' + pkg.title })),
];

export function projectInquiry(input: unknown) {
  if (!input || typeof input !== 'object') return null;
  const fields = input as Record<string, unknown>;
  const text = (key: string) => typeof fields[key] === 'string' ? fields[key].trim() : '';
  const service = serviceOptions.find(option => option.id === fields.service);
  const name = text('name');
  const email = text('email');
  const phone = text('phone');
  const message = text('message');
  if (!service || fields.consent !== 'on' || !name || name.length > 120 ||
      !message || message.length > 2000 || phone.length > 40 || email.length > 254 ||
      /[\r\n\x00]/.test(name + phone + email) ||
      !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email)) return null;
  const body = [
    'New project inquiry from the JCL website.', '',
    'Name: ' + name, 'Email: ' + email, 'Phone: ' + (phone || 'Not provided'),
    'Service: ' + service.title, '', message,
  ].join('\n');
  return { email, name, phone, message, service: service.id, body };
}
