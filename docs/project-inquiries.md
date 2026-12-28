# Project enquiry delivery

Both the Contact page and the Get in touch dialog use /api/project-inquiry. The separate partnership workflow is unchanged.

1. In [Resend Domains](https://resend.com/domains), verify an owned sending domain such as mail.jclroyalgh.com. Have the DNS administrator add the exact records Resend provides for sending. Preserve website routing and existing incoming mail records. Confirm info@jclroyalgh.com receives mail.
2. Create a sending-only key restricted to the verified domain. In the jclweb Vercel project, set RESEND_API_KEY as a sensitive Production variable and RESEND_FROM_EMAIL to website@mail.jclroyalgh.com if using that subdomain. If verifying the root domain instead, the default is website@jclroyalgh.com. Never expose the key in public variables, source control, screenshots or chat.
3. Review the provider’s data handling and retention settings. Configure a shared rate limit for POST /api/project-inquiry at the hosting edge. The local burst limit is per running instance.
4. Redeploy Production. GET /api/project-inquiry should return an available flag. It checks configuration presence only. Run one authorised test with synthetic details. Check the delivery status in Resend and confirm receipt in the JCL inbox, including the Reply-To address. Provider acceptance does not guarantee delivery.
5. If the provider fails, check the key permissions, domain status, quotas and delivery logs. The form keeps input on failure, and retries with the same request ID while the fields are unchanged. Removing the key and redeploying restores draft-only mode.

With analytics permission, inquiry_submitted records provider acceptance. WhatsApp and email draft clicks remain separate. No customer contact fields are passed to Analytics.
