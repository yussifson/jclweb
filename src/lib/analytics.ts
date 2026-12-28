import { constructionServices } from '@/data/construction';

const publicPaths = new Set([
  '/', '/services', '/projects', '/properties', '/partnerships', '/packages', '/about',
  '/verify', '/contact', '/tonefo', '/building-from-abroad', '/simulator',
  ...constructionServices.map(service => '/services/' + service.id),
]);
const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';
export const configured = /^G-[A-Z0-9]{6,20}$/.test(id);
export const lifetime = 180 * 86400;

export function clearAnalyticsCookies() {
  if (!configured) return;
  for (const name of ['_ga', '_ga_' + id.slice(2)]) {
    document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
  }
}

// Keep the Google tag in a separate document so automatic link/form listeners
// cannot read draft URLs, form inputs, or the parent page's query string.
export function measurePage(path: string) {
  if (!configured || !publicPaths.has(path) || process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview') return;
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'JCL analytics';
  frame.referrerPolicy = 'no-referrer';
  frame.src = '/jcl-measurement.html';
  const queue: IArguments[] = [];
  function tag(..._args: unknown[]) { queue.push(arguments); }
  const page = {
    page_location: location.origin + path,
    page_title: path === '/' ? 'Home' : path.slice(1),
    page_referrer: '',
  };
  frame.onload = () => {
    const win = frame.contentWindow;
    if (!frame.isConnected || !win) return;
    Object.assign(win, { dataLayer: queue, gtag: tag });
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
      ad_personalization: 'denied', ad_user_data: 'denied' });
    tag('js', new Date());
    tag('config', id, { ...page, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, cookie_domain: 'none',
      cookie_expires: lifetime, cookie_update: false });
    tag('event', 'page_view', page);
    const script = win.document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    script.async = true;
    win.document.head.append(script);
  };
  document.body.append(frame);

  // Only fixed event names, never link destinations, labels or form values.
  const send = (name: string) => tag('event', name, page);
  function click(e: MouseEvent) {
    if (!(e.target instanceof Element)) return;
    const action = e.target.closest('a,button');
    if (!action || action.getAttribute('aria-disabled') === 'true') return;
    if (action.matches('.tf-card')) send('product_view');
    else if (action.matches('.partner-grid a')) send('partnership_interest');
    else if (action.matches('.inquiry-form-actions button[type="button"]') && action.closest('form')?.matches(':valid')) send('email_draft');
    else if (action.matches('a[href^="https://wa.me/"],a[href^="https://api.whatsapp.com/"]')) send('whatsapp_click');
    else if (action.matches('a[href^="mailto:"],.draft-actions a, .draft-mobile')) send('email_draft');
    else if (action.matches('a[href^="tel:"]')) send('phone_click');
  }
  function submit(e: Event) {
    if (e.target instanceof HTMLFormElement && e.target.matches('.inquiry-form')) send('whatsapp_click');
  }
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
  document.addEventListener('submit', submit);
  document.addEventListener('change', change);
  document.addEventListener('play', play, true);
  return () => {
    document.removeEventListener('click', click);
    document.removeEventListener('submit', submit);
    document.removeEventListener('change', change);
    document.removeEventListener('play', play, true);
    if (frame.contentWindow) Object.assign(frame.contentWindow, { ['ga-disable-' + id]: true });
    frame.remove();
  };
}
