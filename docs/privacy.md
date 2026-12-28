# JCL privacy and Analytics operations

## Before enabling Google Analytics

- Confirm who is authorised to bind JCL to Google's terms. Retain a record of approval and the accepted terms. Verify that the public controller name, address and monitored mailbox are current.
- Check JCL's Data Protection Commission registration and renewal date, supervisor arrangements, internal data handling policies and staff training against [DPC guidance](https://dpc.gov.gh/about/for-organisations/). Record processing purposes, recipients, destinations, processor agreements, security controls and retention periods. Have Ghanaian counsel check the notice against actual practices and the markets served.
- Assign an owner to handle access, correction, deletion, objection, consent withdrawal and incident reports at info@jclroyalgh.com. Verify identity proportionately. Avoid asking for full identity documents by ordinary email. Document requests and responses. Keep direct marketing permission separate.
- Confirm actual retention periods for enquiries, contracts, provider logs, backups and GA4. Apply the minimum needed. Configure GA4 user and event data retention at the shortest suitable interval. Cookie expiry is separate from Analytics data retention.
- Create the web stream only after accepting the applicable terms. Use the JCL account. Disable enhanced measurement, user-provided data, advertising links, Google signals and unnecessary sharing. Do not install a second tag, tracking plug-in or automatic form collector.
- Only the canonical website uses JCL's public GA4 ID. To override it, set NEXT_PUBLIC_GA_MEASUREMENT_ID on the authorised production project and rebuild. Use an empty value or "off" to disable collection. Never put a secret or account credential here. Check Realtime with an authorised opt-in test before relying on the reports.

## Manual checks for each release

1. In a fresh browser, open /contact and inspect network requests. Before opt-in and after rejection there should be no gtag or Analytics requests. Verify that refusal persists across pages.
2. Reopen Cookie preferences in the footer. Enable Google Analytics. On a configured site verify a single page_view for each supported page. Check query parameters, hashes and draft contents never appear in the event payload. Confirm /admin and /privacy do not initiate tracking.
3. Review the event names whatsapp_click, email_draft, phone_click, partnership_interest, product_view, video_play and estimator_used. These describe interactions. None confirms a delivered enquiry or sale.
4. Withdraw permission. Check the measurement frame and related cookies disappear and that future public visits do not load a Google tag. Clear site data to reset the choice. Increment the preference key and update the notice before materially changing the purpose.
5. Check enquiry permission manually with synthetic details. Test both sending options without delivering a message. Verify users can still call or copy a draft when they decline analytics.

The site uses a browser-local preference for 180 days. It is not a central consent register. Keep the notice and consent interface version history, and review whether more evidence is needed for JCL's processing. No registration, legal review or external retention policy change is accomplished by publishing the site.
