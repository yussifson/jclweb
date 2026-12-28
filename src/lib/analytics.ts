import { constructionServices } from '@/data/construction';
import { SITE_URL } from '@/lib/seo/site';

const publicPaths = new Set([
  '/', '/services', '/projects', '/properties', '/partnerships', '/packages', '/about',
  '/verify', '/contact', '/tonefo', '/building-from-abroad', '/simulator',
  ...constructionServices.map(service => '/services/' + service.id),
]);
// Only the canonical JCL site may use the production stream. An empty override disables it.
const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? 'G-7SXZS1DW0P';
export function configured() {
  return typeof window !== 'undefined' && location.origin === SITE_URL &&
    process.env.NEXT_PUBLIC_VERCEL_ENV !== 'preview' && /^G-[A-Z0-9]{6,20}$/.test(id);
}
export const lifetime = 180 * 86400;

export function clearAnalyticsCookies() {
  if (!configured()) return;
  for (const name of ['_ga', '_ga_' + id.slice(2)]) {
    const removal = name + '=; Max-Age=0; Path=/; SameSite=Lax';
    document.cookie = removal;
    document.cookie = removal + '; Domain=jclroyalgh.com';
  }
}

// Keep the Google tag in a separate document so automatic link/form listeners
// cannot read draft URLs, form inputs, or the parent page's query string.
export function measurePage(path: string) {
  if (!configured() || !publicPaths.has(path)) return;
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'JCL analytics';
  frame.referrerPolicy = 'no-referrer';
  frame.src = '/jcl-measurement.html';
  let dispatch: ((json: string) => void) | undefined;
  const pending: string[] = [];
  function tag(...args: unknown[]) { dispatch?.(JSON.stringify(args)); }
  const page = {
    page_location: location.origin + path,
    page_title: path === '/' ? 'Home' : path.slice(1),
    page_referrer: '',
  };
  frame.onload = () => {
    const win = frame.contentWindow;
    if (!frame.isConnected || !win) return;
    dispatch = (win as Window & {sendCommand?: (json: string) => void}).sendCommand;
    if (!dispatch) return;
    tag('set', page);
    tag('config', id, { ...page, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, cookie_domain: 'none',
      cookie_expires: lifetime, cookie_update: false });
    tag('event', 'page_view', page);
    for (const event of pending.splice(0)) tag('event', event, page);
    const script = win.document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    script.async = true;
    win.document.head.append(script);
  };
  document.body.append(frame);

  // Only fixed event names, never link destinations, labels or form values.
  const send = (name: string) => dispatch ? tag('event', name, page) : pending.push(name);
  function click(e: MouseEvent) {
    if (!(e.target instanceof Element)) return;
    const action = e.target.closest('a,button');
    if (!action || action.getAttribute('aria-disabled') === 'true') return;
    if (action.matches('.tf-card')) send('product_view');
    else if (action.matches('.partner-grid a')) send('partnership_interest');
    else if (action.matches('a[href^="https://wa.me/"],a[href^="https://api.whatsapp.com/"]')) send('whatsapp_click');
    else if (action.matches('a[href^="mailto:"],.draft-actions a, .draft-mobile, .inquiry-help a')) send('email_draft');
    else if (action.matches('a[href^="tel:"]')) send('phone_click');
  }
  const whatsappDraft = () => send('whatsapp_click');
  const emailDraft = () => send('email_draft');
  const submitted = () => send('inquiry_submitted');
  let estimated = false;
  function change(e: Event) {
    if (!estimated && path === '/simulator' && e.target instanceof Element && e.target.closest('form')) {
      estimated = true;
      send('estimator_used');
    }
  }
  function play(e: Event) {
    if (e.target instanceof HTMLVideoElement && e.target.controls) send('video_play');
  }
  document.addEventListener('click', click);
  document.addEventListener('jcl:inquiry-accepted', submitted);
  document.addEventListener('jcl:whatsapp-draft', whatsappDraft);
  document.addEventListener('jcl:email-draft', emailDraft);
  document.addEventListener('change', change);
  document.addEventListener('play', play, true);
  return () => {
    document.removeEventListener('click', click);
    document.removeEventListener('jcl:inquiry-accepted', submitted);
    document.removeEventListener('jcl:whatsapp-draft', whatsappDraft);
    document.removeEventListener('jcl:email-draft', emailDraft);
    document.removeEventListener('change', change);
    document.removeEventListener('play', play, true);
    if (frame.contentWindow) Object.assign(frame.contentWindow, { ['ga-disable-' + id]: true });
    frame.remove();
  };
}
