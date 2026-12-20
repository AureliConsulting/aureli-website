# Aureli Consulting · Review candidate

[Open local release](http://127.0.0.1:4180/) · [Pricing](http://127.0.0.1:4180/pricing) · [Demo](http://127.0.0.1:4180/test-aureli) · [List](http://127.0.0.1:4180/free-prospect-list) · [Audit](http://127.0.0.1:4180/book)

Prepared locally on feature/aureli-release-review from aea377e, including the approved testimonial design. The original uncommitted Home.tsx and home-premium.css files and website-audit directory are preserved separately. No push, publication, DNS update, live database, tracking, outbound contact or appointment. Review only with synthetic data.

## Ivory design review

[Home](http://127.0.0.1:4180/) · [Client results](http://127.0.0.1:4180/case-studies) · [Contact](http://127.0.0.1:4180/contact)

The ivory design pairs Michael Vega’s words and video with the Vega’s PCs result. Moe’s quote appears under Godly Windows on Results. The homepage walkthrough opens on a frame from the recording. The recording is unchanged. The release has 16 indexable pages plus the withdrawal and error pages. The screenshots, measurements and audit records below document the previous design. Historical references to /about now resolve to /contact.

[Test Aureli](http://127.0.0.1:4180/test-aureli) · [Invoice calculator](http://127.0.0.1:4180/pricing#example-invoice) · [Sales conversation worksheet](http://127.0.0.1:4180/insights/choose-an-engagement) · [California privacy review](california-privacy-review.md)

The [critique](site-critique.md) describes the site before this pass. The homepage pairs the Vega’s PCs result with a way to try the outreach on your own business. [Services](http://127.0.0.1:4180/services) includes the RemovedFast campaign, a blank prospect tracker, the interactive process, collaborative implementation and the tool carousel. [Pricing](http://127.0.0.1:4180/pricing) groups the two managed plans together and covers project costs, meeting fees, the guarantee and ownership. Only the homepage uses the closing audit section. Prospect exclusions are optional.

**Owner review before launch.** Ali’s existing recording and captions retain the original fee wording. The player displays the correction. Record the replacement from the [commercial reference](commercial-source-of-truth.md), then update audio, captions and transcript together. Confirm the proposed list-use and contract language with counsel and check advertising, retention and broker classification against actual operations.

## Decisions and handoff

- [Operations, variables, database, Cal, analytics, privacy, Vercel and rollback](operations.md)
- [Updated commercial source and recording discrepancies](commercial-source-of-truth.md)
- [All 54 issue dispositions](issue-register.csv) · [All 126 transcript observations](vsl-traceability-matrix.csv)
- [Score review](score-review.md) · [Scoring workbook data](scorecard.csv)
- [Blog](http://127.0.0.1:4180/insights) · [Studio](http://127.0.0.1:4180/studio) · [Team access, release process and Hermes integration](editorial.md)

**Hold publication.** Five audit findings remain blocked. COM-02 concerns the recorded fee conflict. COM-07 requires evidence release clearance. ANA-02 requires verified booking and CRM wiring. SEO-01 and SEO-02 need the approved deployment, domain and certificate checks. Separately provision the production Studio database, verify Formspree delivery, finish the privacy and legal review, and confirm manual fulfillment ownership. The unsupported Motogistics number is withheld. These are not conditions for opening the local review.

## Screenshots from the earlier dark design

| Screen | Fresh incoming capture | Candidate |
|---|---|---|
| 1440 | [Before](screens/before-1440.jpg) | [After](screens/hero-1440.jpg) |
| 390 | [Before](screens/before-390.jpg) | [After](screens/hero-390.jpg) |
| Other widths | Original audit retained | [320](screens/hero-320.jpg), [375](screens/hero-375.jpg), [430](screens/hero-430.jpg), [768](screens/hero-768.jpg), [1024](screens/hero-1024.jpg), [1280](screens/hero-1280.jpg), [1920](screens/hero-1920.jpg) |

[Pricing at 320](screens/pricing-320.jpg) · [Testimonial](screens/proof-1440.jpg) · [Process](screens/process-390.jpg) · [Menu](screens/menu.jpg) · [Form](screens/demo.jpg) · [Doubled text](screens/large-text.jpg)

The earlier audit measured 13,365 px height at 390. Incoming local work had reduced that to 12,436. The candidate measures 9,401, down 29.7% against the audit. The H1 ends at 228 px on this phone. All nine widths fit. There are 36 logo nodes versus 108 and no project animation loop. All three CSS tracks were paused at the top. Media readyState was zero before intentional playback.

## Files and routes

- [Release components](../src/release/) own markup, typography, forms, consent, accessible media and client controls. [Commercial records](../shared/offer.mjs) drive both server and browser. [Build](../scripts/build.mjs) emits a separate static HTML file and social preview per route. [Preview](../scripts/preview.mjs) serves the candidate and Studio sandbox. Public forms submit directly to Formspree. [API](../api/) and [server](../server/) implement the PostgreSQL-backed editorial Studio.
- Retain /, /services, /case-studies and /book. Redirect /about permanently to /contact, where the team and capacity information now lives. The six /projects/wf-001 through wf-006 entries use the [permanent redirect map](../shared/redirects.mjs) with context-specific anchors. Legacy homepage targets include #hero, #systems, #process, #why-aureli, #bottlenecks, #proof, #fit, #case-studies, #faq and #final-cta.
- Redirect /services/collaborative-implementation to /services#collaborative-implementation.
- Add /services/managed-outbound, /services/gtm-engineering, /pricing, /contact, /faq, /insights, /insights/meeting-fees, /insights/choose-an-engagement, /test-aureli, /free-prospect-list, /privacy and /terms. Exclude /withdraw and the 404 template from indexing. Dist contains no legacy employee screenshots, project exports, personal research records or audit files.

## Test results for the earlier dark design

TypeScript and production build passed, lint passed, six Node test groups passed. Regression tests use synthetic data and cover the qualified booking ledger, permissions, actual database reopening, transaction rollback, throttling, private receipts, retry, withdrawal, booking event boundaries, outage behavior and page generation.

| Median Lighthouse lab result | Earlier audit | Candidate |
|---|---:|---:|
| Mobile performance | 85 | 97 |
| Desktop performance | 100 | 100 |
| Mobile LCP | 3.13 s | 1.60 s |
| Desktop LCP | 0.55 s | 0.35 s |
| Mobile CLS | 0.0317 | 0.00041 |
| Desktop CLS | 0.00018 | 0.0124 |
| Mobile TBT | 275 ms | 172 ms |

Desktop CLS increased slightly within the target. The three mobile scores were 97, 99 and 97. Local Lighthouse with the original presets and blocked calendar domains cannot establish field INP, real CDN behavior or production compliance.

[Fresh baseline](baseline.json) · [Host checks](host-check.txt) · [Route checks](http.json) · [Layout](layout.json) · [Browser journeys and network](journeys.json) · [Accessibility scans](axe.json) · [Runtime errors](errors.json) · [Six performance runs](lighthouse.json)

The 40 axe runs at 390 and 1440 report no violations in the tested states. Manual review of screenshots and keyboard exercises included skip navigation, menu, focus return, process changes, contrast, mobile pricing, error states, reduced motion, playback and captions. The 320px doubled-root-size stress test is separate from physical devices, actual browser zoom or assistive technology review. The original recording and unconfirmed master-level caption accuracy require owner review. No automated score substitutes for those checks.
