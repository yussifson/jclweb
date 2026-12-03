# JCL redesign decision and research

Date: 1 December 2026. Local implementation only.

## Audit
The live homepage mixes homes, land, construction and electronics, repeats service claims and uses unsupported title, warranty and investment assurances. Architectural classes are not evidence of available inventory. The local checkout correctly prioritises six construction services and separates Tonefo. Its earlier hero overlay hid most of the image; repeated card treatments and long sections weakened hierarchy. The current revision introduces a split composition, task pathways, quieter service rows and a practical overseas inquiry section.

Business scope confirmed by the user: keep construction-focused services. The generic sales direction in the pasted brief does not apply to JCL. Do not restore guarantees, advisor credentials, deadlines or payment schedules without evidence.

## Reference matrix
These are content and structure observations from fetched pages, not completed visual or interaction audits. Potential drawbacks below are design risks, not measured defects.

| Source / creator | Type and useful pattern | JCL adaptation / audience fit | Risk or access limitation |
|---|---|---|---|
| https://www.cliftonghana.com/ / Clifton Homes | Live developer site: named developments with separate detail destinations | Give verified JCL projects their own factual identity and inquiry route | Separate domains can fragment navigation; do not imitate sale prices without inventory |
| https://meqasa.com/ / Meqasa | Live marketplace: location, purpose and currency filters | Use direct task pathways now; add filters only when real inventory warrants them | Large filter surface creates friction for a small construction offering |
| https://themodernhouse.com/ / The Modern House | Live agency: editorial stories, current properties and past sales distinguished | Separate completed work, ongoing work and concepts; concise factual captions | Editorial content must not bury contact actions |
| https://dribbble.com/search/real-estate-website / various designers | Presentation gallery: property composition references | Study composition only; retain semantic controls and real content | Gallery shots do not demonstrate usable forms or mobile behaviour; visuals not fully reviewed |
| https://www.cssdesignawards.com/website-gallery?industry=real+estate / various studios | Awards directory of real estate websites | Candidate source for photography and page rhythm | Awards do not establish accessibility or performance; individual sites still need visual review |
| https://www.behance.net/gallery/218374551/Real-Estate-Website-UXUI-Case-Study / Md. Jahirul Islam and collaborators | Manzil presentation case study; search-index description discusses research, wireframes and navigation | Structure journeys before visual detail | Direct page blocked with 403; only indexed description reviewed, not complete study |
| https://www.behance.net/gallery/230706573/Real-Estate-Platform-UIUX-Case-Study / Md. Ashiqul Habib | Presentation case study about discovery and listing flows | Keep exploration and inquiry distinct | Direct page blocked with 403; indexed description only |

Requested https://www.devtracoplus.com/ returned 502. https://www.behance.net/gallery/159482585/Real-Estate-Ghana-Website-UI returned 403. https://www.awwwards.com/websites/real-estate/ timed out. Research is therefore preliminary; six fully visually inspected references have not yet been achieved.

## Three directions

### A. Contemporary Ghanaian architectural luxury
Palette: warm white #FAF8F4, charcoal #202A32, JCL blue #10069F, orange #FF6700. Typography: Georgia headings with Arial body. Hero: full-width approved project photograph with a compact white caption block. Cards: large 4:3 images, fine rules and factual labels. Mobile: image below the headline, stacked stories. Influence: Clifton development naming and Modern House editorial organisation. Attractive for custom homes but depends strongly on authentic photography.

### B. Confident modern developer - recommended and implemented
Palette: white #FFFFFF, JCL blue #10069F, orange #FF6700, ink #172033, quiet grey #F3F5F9. Typography: existing Manrope/Arial sans serif family for headings and body; retain installed font infrastructure. Hero: concise dark headline on white beside an unobscured architectural image with explicit illustrative attribution. Cards: restrained dividers, clear underlined links, aligned content. Mobile: headline then image; preserve Home, Services, Packages and Projects tabs with company links in the hamburger. Influence: Clifton project clarity, Meqasa task distinctions, Modern House honest status categories. Best fit for brand recognition, readable content and implementation with limited approved media.

### C. Editorial property collection
Palette: paper #FFFFFF, black #171717, blue #10069F, pale grey #ECEFF2. Typography: Georgia display with Manrope body. Hero: asymmetric image and large editorial headline. Cards: varied photo proportions with location and status captions. Mobile: single column with consistent aspect ratios. Influence: Modern House editorial content and design-platform composition studies. Distinctive but needs a substantial verified portfolio and more editorial maintenance.

## Sitemap and journeys
Home -> Services -> service anchor -> Contact with service context.
Home -> Projects -> approved project galleries when supplied -> Contact.
Home -> Packages -> Contact; commercial terms remain subject to confirmation.
About -> compact team profiles and office information -> Contact.
Contact -> phone, WhatsApp, email draft or office directions.
Footer -> Tonefo, a separate division page.
Existing legacy routes remain intact. No fictional land/home listings, property filters, remote tours or inspection booking slots are introduced.

Overseas clients can provide their location and preferred contact time. Remote viewing remains an inquiry, not a promised service. The form prepares an email draft and explicitly does not report delivery. A real submission backend is still needed for tracked inquiries.

## Visual system
Body text at least 16px; supporting labels 14px. Blue marks identity and actions, orange is a limited accent. Use clear underlined text links, 48px primary controls, visible focus, responsive grids and reduced-motion support. Keep photographs separate from text wherever possible. Existing stock photo stays labelled as illustration. JCL office imagery is labelled as the office, not a completed client project.

## Content and integrations still needed
Approved completed-project photographs, locations, dates, scopes and permissions; a web-optimised project video and poster; verified company credentials; confirmed leadership changes; final package terms; evidence for warranties; permission for genuine testimonials. Confirm sales scope before introducing land or homes. Any real listing needs location, status, currency, price basis, dimensions and precise documentation wording. Maps beyond the existing office search, brochures and remote tours require actual supplied material.

## Verification status
Build/type verification is recorded separately after execution. Browser checks at 360, 390, 768 and 1440 widths, keyboard interaction, measured contrast and Core Web Vitals remain outstanding. No WCAG compliance or performance score is claimed. Current research and implementation are a first pass against the expanded brief, not completion of the full requested visual research and usability validation.


Verification update: npx tsc --noEmit passed. Next.js compilation passed; final production page generation is pending. No browser viewport or performance measurements have been completed for this revision.

## Devtraco refinement - 3 December 2026
Reviewed https://devtraco.com/ and https://devtraco.com/about-devtraco/ via text retrieval. The reference separates company information, team, project information and enquiries. No reference photography, staff, claims or external links were copied. Visual inspection of the reference team layout remains unavailable; a user screenshot is required before claiming arrangement fidelity.

Implemented a company overview beside the existing office photograph and a two-column team grid, stacking on mobile. Portrait frames use a consistent 4:5 ratio and contain the complete source image. Names, roles and inquiry controls remain visible. Original logo artwork and blue typography remain; green #176b4a replaces interface orange accents per latest brief.

The CEO and Account Manager retain existing order and roles. Three legacy stock-photo advisor profiles are excluded from display; original data remains intact pending approval. Unverified sales/guarantee biographies are not displayed. Account Manager's actual name and any revised title need confirmation.

No supported backend exists: the inquiry form retains email-draft behaviour and does not claim submission. Existing construction routes, social links and Tonefo are retained. Approved mission/vision, equipment inventory and specifications, mining scope, property inventory, project details and news articles are still needed. No empty catalogue, fabricated operational capability or newsletter submission has been added.

Browser checks, portrait inspection, keyboard and interaction tests remain unverified. Type checking is recorded after completion.

## Visual reference walkthrough completed
Chrome access succeeded with a 20-second load interval on navigation. Captured and inspected the homepage hero, company introduction, featured property facts/image layout, homepage news cards, project catalogue, Naa Borley Enclave detail header, contact form/contact information, and news index. About/team captures were reviewed earlier. These captures appear in the conversation; no screenshot files were exported. This was a representative page-type review, not an exhaustive visit to every property or article.

Adaptation decisions: keep JCL's original identity and green accent, retain square team image panels with visible names and roles, use factual project fields when approved media arrives, and make contact actions immediate. The contact form now precedes office details in source order on both mobile and desktop, maintaining matching keyboard and visual order. Call and WhatsApp are available directly below the heading. Devtraco's news index currently displays unrelated gambling content; none was adopted. Do not adopt its awards, sales claims, staff, photographs, pricing or external links.

No external forms were submitted. JCL browser verification remains pending; these observations concern the reference site.
