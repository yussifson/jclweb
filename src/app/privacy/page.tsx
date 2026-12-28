import ConstructionLayout from '@/components/ConstructionLayout';
import { PreferencesButton } from '@/components/PrivacyControls';
import { COMPANY_INFO } from '@/data/mockData';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Privacy and cookie policy | JCL Royal Group',
  description: 'How JCL Royal Group in Ghana handles enquiries, project details and website analytics, and how to exercise your privacy rights.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <ConstructionLayout>
      <article className="privacy-notice content-width">
        <header>
          <p className="eyebrow">JCL Royal Group · Updated 28 December 2026</p>
          <h1>Privacy and cookies</h1>
          <p>You can browse projects, use the cost estimator and contact us with optional analytics turned off.</p>
          <PreferencesButton />
        </header>
        <section>
          <h2>Who is responsible?</h2>
          <p>JCL Royal Group is the data controller for this website, including the Tonefo catalogue. We handle personal information under Ghana’s Data Protection Act, 2012 (Act 843). This notice applies to visitors, customers, prospective partners and staff using this site.</p>
          <address>JCL Royal Group, top floor of the GCB Bank building, near West Hills Mall and adjacent to the GRA office, New Bortianor, Greater Accra, Ghana.<br />
            <a href={'mailto:' + COMPANY_INFO.email}>{COMPANY_INFO.email}</a> · <a href={'tel:' + COMPANY_INFO.phones[0].clean}>{COMPANY_INFO.phones[0].number}</a>
          </address>
        </section>
        <section id="enquiries">
          <h2>Enquiries and project information</h2>
          <p>We collect details directly from you when you contact us. These may include your name, contact details, organisation, country, project location, budget, service or product interests and message. We use them to answer your request, discuss a proposal, arrange a visit or prepare a quotation.</p>
          <p>Contact is voluntary. The project form requires your name, email, message and permission before you can submit an enquiry or prepare a draft. Your phone number is optional. You can call us instead. Without a way to reach you we may be unable to follow up.</p>
          <p>When direct submission is available, selecting Submit enquiry sends your details to our server and to Resend, our email delivery provider, for delivery to JCL. Resend and our email provider may process and retain message content and delivery records outside Ghana. We use brief network address checks to limit spam and a request identifier to prevent duplicate sends. If you allow analytics, we record a submission event after our provider accepts the email, without the enquiry details.</p>
          <p>The estimator calculates your budget in your browser. Our rate service requests public exchange rates without sending your project inputs to the rate provider. The website does not save your enquiry drafts to a JCL database.</p>
          <p>Opening WhatsApp, Gmail, Outlook or another mail app can share the draft with that provider immediately, even before you send it. Text in a link may remain in your browser history or the provider’s logs. JCL receives the message when you send it. Review it first. Please leave out ID numbers, bank details, passwords, title deeds and sensitive personal information.</p>
          <p>We rely on your permission to handle enquiries you initiate. We may also process information where necessary to perform an agreement with you, meet legal obligations, or pursue legitimate interests such as protecting our systems and resolving disputes. An enquiry does not sign you up for marketing. Direct marketing requires separate prior written consent.</p>
        </section>
        <section id="cookies">
          <h2>Cookies and measurement</h2>
          <p>Our hosting provider, Vercel, processes technical details such as IP address, browser, requested path and time to deliver and secure the site. Your browser may also request fonts from Google. These requests can share technical details even if you decline analytics.</p>
          <p><strong>Essential storage.</strong> We store your choice and its expiry in this browser’s local storage for 180 days. Staff authentication uses session cookies. Clearing site data resets your choice and can sign you out.</p>
          <p><strong>Optional analytics.</strong> Only with your permission, when enabled, Google Analytics 4 uses identifiers such as <code>_ga</code> and <code>_ga_*</code> for up to 180 days. Google receives technical information including IP address, device and browser information and can derive approximate location. We use reports to understand visits, service interest, video plays, estimator use, product views and contact clicks.</p>
          <p>We exclude the staff dashboard and do not send form contents, contact details, estimate amounts or draft links as analytics events. We do not enable advertising personalisation. Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</a>.</p>
          <p>Use the settings below or in the footer to withdraw permission at any time. This stops future analytics in this browser. It does not erase earlier data or change the lawfulness of earlier processing.</p>
          <PreferencesButton />
        </section>
        <section>
          <h2>Access, sharing and overseas processing</h2>
          <p>Relevant JCL staff and service providers may handle information needed for your request. We may share necessary information with a project professional when authorised or required for your contract, or with authorities where law requires it. We do not sell enquiry details.</p>
          <p>Where enabled, Supabase handles staff sign-in, account permissions and catalogue data. Product photos may be stored using Supabase or Cloudflare and are public when published. Staff should only upload material authorised for public display.</p>
          <p>Hosting, storage, email and analytics providers may process data outside Ghana, including in the United States. We are responsible for choosing processors with appropriate contractual and security safeguards. External services you choose, including WhatsApp and email providers, also apply their own privacy rules.</p>
        </section>
        <section>
          <h2>Retention and security</h2>
          <p>We keep correspondence while we handle your request and any related follow-up. Where a project proceeds, we retain records needed for delivery, warranties, accounting, legal duties or claims. We delete or de-identify records when those purposes end, unless retention is required by law. Provider logs and analytics records follow their applicable retention settings, which are separate from cookie expiry.</p>
          <p>We restrict staff access by role. If you suspect a disclosure, contact us promptly. Where there are reasonable grounds to believe an unauthorised person has accessed or acquired personal data, we will notify the Commission and affected individuals as required by Act 843.</p>
        </section>
        <section id="rights">
          <h2>Your rights and complaints</h2>
          <p>You may ask whether we hold your information, request access or correction, object to processing, withdraw consent or request deletion where applicable. You may also request human review of a significant automated decision. The cost estimator gives a planning range and does not decide eligibility for finance.</p>
          <p>Email <a href={'mailto:' + COMPANY_INFO.email}>{COMPANY_INFO.email}</a> with the subject “Privacy request”, or write to the address above. Explain what you need and give enough context to locate the record. We may need to confirm your identity before disclosing information. You may complain directly to Ghana’s <a href="https://dpc.gov.gh/">Data Protection Commission</a> and seek remedies available under the Act.</p>
          <p>We will publish changes here with a revised date and seek fresh permission where required.</p>
        </section>
      </article>
    </ConstructionLayout>
  );
}
