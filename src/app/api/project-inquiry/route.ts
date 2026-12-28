import { projectInquiry } from '@/lib/projectInquiry';
import { COMPANY_INFO } from '@/data/mockData';

const sender = process.env.RESEND_FROM_EMAIL?.trim() || 'website@jclroyalgh.com';
function configured() {
  return Boolean(process.env.RESEND_API_KEY?.trim()) &&
    /^[a-z0-9._+-]+@(?:[a-z0-9-]+\.)*jclroyalgh\.com$/i.test(sender);
}
const reply = (status: number, data: Record<string, boolean> = {}) =>
  Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export function GET() {
  return reply(200, { available: configured() });
}

// Per-instance burst protection. Apply a shared limit at the hosting edge too.
const attempts = new Map<string, { until: number; count: number }>();
function limited(request: Request) {
  const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() ||
    request.headers.get('x-real-ip') || 'local';
  const now = Date.now();
  for (const [key, bucket] of attempts) if (now >= bucket.until) attempts.delete(key);
  const bucket = attempts.get(ip);
  if (bucket) return ++bucket.count > 5;
  if (attempts.size >= 4096) return true;
  attempts.set(ip, { count: 1, until: now + 60000 });
  return false;
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  // The Next.js server URL can be an internal proxy address.
  const host = request.headers.get('host');
  const protocol = process.env.VERCEL ? 'https' : new URL(request.url).protocol.slice(0, -1);
  if (!host || origin !== protocol + '://' + host) return reply(403);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415);
  if (!configured()) return reply(503);
  const size = Number(request.headers.get('content-length'));
  if (!Number.isInteger(size) || size <= 0 || size > 16384) return reply(413);
  if (limited(request)) return reply(429);

  const data = await request.json().catch(() => null);
  const inquiry = projectInquiry(data);
  if (!inquiry || data.website || typeof data.requestId !== 'string' ||
      !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(data.requestId)) return reply(400);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(9000),
      headers: {
        Authorization: 'Bearer ' + process.env.RESEND_API_KEY?.trim(),
        'Content-Type': 'application/json',
        'Idempotency-Key': 'jcl-inquiry/' + data.requestId,
      },
      body: JSON.stringify({
        from: 'JCL Royal Group Website <' + sender + '>',
        to: [COMPANY_INFO.email],
        reply_to: inquiry.email,
        subject: 'New project enquiry from the JCL website',
        text: inquiry.body,
      }),
    });
    if (!response.ok) return reply(502);
    const sent = await response.json();
    if (typeof sent?.id !== 'string' || !sent.id) return reply(502);
    return reply(202, { accepted: true });
  } catch {
    return reply(504);
  }
}
