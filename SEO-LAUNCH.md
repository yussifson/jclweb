# JCL search launch checklist

## Before switching the public website

- Confirm the preferred address with JCL. The code uses `https://www.jclroyalgh.com` in `src/lib/seo/site.ts`. If the address changes, update the expected host in `scripts/test-site.mjs` too.
- Export the old site's most visited URLs from Search Console. Map any retiring URLs to their closest replacement and test permanent redirects before switching traffic. Keep links to individual projects and services specific.
- Check the public business name, New Bortianor office location, phone numbers, social profiles and project stages with the team. Use the same details in the [Google Business Profile](https://support.google.com/business/answer/7091?hl=en).
- Run `npm run build` followed by `node scripts/test-site.mjs` in a clean production workspace. Vercel previews should remain excluded from indexing.

## Once the replacement is publicly available

1. Open the [sitemap](https://www.jclroyalgh.com/sitemap.xml) and [crawler rules](https://www.jclroyalgh.com/robots.txt). Confirm the sitemap includes the new guides. Check that public pages return 200 without login, bot challenges or a noindex header. Check the preferred host and redirects from alternate hosts.
2. Verify ownership in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Submit `https://www.jclroyalgh.com/sitemap.xml` to each. Use Google's URL Inspection to check the homepage, real estate page and main service pages. Check the selected canonical after indexing.
3. Run the [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) on the homepage and a service page. Confirm the address, provider and breadcrumbs match the page.
4. Check hosting and firewall logs for failed requests to public pages from Googlebot, Bingbot and [OAI-SearchBot](https://developers.openai.com/api/docs/bots). Keep staff pages protected. Search access alone cannot ensure inclusion in an AI answer.

## What to measure

Save a baseline before launch. Every 28 days compare impressions, clicks, click-through rate, average position and qualified enquiries by landing page. Separate branded searches from new customer searches and compare Ghana with overseas markets. Ask new leads how they found JCL.

| Example search to track | Landing page |
| --- | --- |
| real estate development in Ghana | /properties |
| residential construction company in Ghana | /services/residential-construction |
| commercial building contractors Ghana | /services/commercial-construction |
| land surveying in Ghana | /services/land-surveying |
| cost of building a house in Ghana | /simulator |
| how to build in Ghana from abroad | /building-from-abroad |
| construction partnerships in Ghana | /partnerships |

For AI search, repeat a small set of questions each month, recording the date, tool, location, cited URLs and any incorrect facts. For example, ask “Which construction companies in Ghana show residential projects and support owners living overseas?” Treat each answer as a sample. Compare it with actual referral traffic and enquiries.

When a project advances, publish an approved photo, location, date, JCL's role and stage of work. Link it from the relevant guide. Distinguish design renders from completed work and keep cost estimates clearly labelled. Use real customer questions to decide which details to add next.
