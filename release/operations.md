# Release operations

## Local replay

Use Node 24 and npm from the repository root. The production build statically renders React via Vite and react-dom/server. Only a small interactive client and local styles are required in the browser. This avoids an application-wide runtime and retains React components, fonts, assets, brand and both videos. Original SPA files, including the incoming testimonial edits, remain available separately. The release entry is src/release/entry.html. Use npm scripts, since running bare vite would show the old entry. Never publish the repository root.

1. On a fresh checkout run `npm ci`, `npm run lint`, `npm run build` and `npm test`. Build includes a strict TypeScript check. Tests use a new temporary cluster and synthetic examples.
2. Run `npm run preview` for the compiled output, or `npm run dev` to build and start it. Default [review URL](http://127.0.0.1:4180/). The existing review server is already running. Only one process should own .local/review-db at a time. Rebuild to refresh static files.
3. With Chrome available, run `npm run e2e`, `node tests/render.mjs` and `node tests/lighthouse.mjs` in sequence. Tests use loopback port 4180. The form suite intercepts Formspree requests and uses synthetic responses. Keep production credentials out of these tests.
4. The Studio sandbox stores PostgreSQL data using PGlite under .local/review-db. The preview server binds only to loopback and sends a noindex header. Manual form submissions from the preview use the configured Formspree endpoint.

## Editorial access

Read the [Studio deployment notes](editorial.md) before configuring a hosted Studio. The public blog builds from the bundled articles until a CMS database is configured. Hosted Studio releases require migration 002 and a separate read-only build connection. The Studio uses its own client bundle and staff sessions.

## Form submissions

Public forms submit to Formspree at `https://formspree.io/f/xzegjbol`. The `kind` field identifies audit, demo, list or withdrawal requests. Formspree handles submission storage and email delivery according to the account settings. The forms use [browser validation](../shared/intake.mjs) and the Formspree honeypot. No Vercel cron or intake database is required. The editorial Studio still uses PostgreSQL.

Use `request_reference` to identify repeated submissions from a single form session. Demo submissions include the selected contact channels, consent wording and version. The private withdrawal code is displayed after a demo submission succeeds. Only its SHA-256 digest is sent as `withdrawal_reference`. Match incoming withdrawal requests to the demo with the same reference and record the withdrawal before any further demo activity. For historical demos, this reference matches the legacy `requests.receipt` value. Preserve existing records from [001.sql](../server/001.sql) for that purpose. Review repeated requests manually. Physical gifts require human review, and food requires the recipient's confirmation before shipment.

Verify the intended Formspree recipient and delivery settings in the account. Use synthetic submissions when testing delivery through the hosted service.

## Scheduling and measurement

The stored [Cal.com destination](https://cal.com/ali-sulaiman-b2yeyp/30min) returned a 30-minute Aureli Consulting event. No booking or availability query was submitted. There is no calendar embed. In Cal.com, confirm that this event belongs to the intended host, set the free audit scope, availability, time zone, buffers, questions, confirmation and cancellation settings, then recheck the public page. If its slug or duration changes, update shared/offer.mjs and all duration references together. If disabled, remove the external action and retain the audit form.

No provider secrets are needed for that external link. For booking measurement, first approve a private event destination and CRM schema. Provision a future CAL_WEBHOOK_SECRET and CRM credentials only for that integration. Add a raw-payload verifier for the chosen provider, verify the event type and status, resolve the stable booking series across retries and reschedules and use a durable unique constraint to implement claimAndQueue in [booking.mjs](../server/booking.mjs). The current adapter is tested with injected synthetic confirmations only. No public callback accepts an unverified claim. Test created, changed, canceled and duplicated bookings in an isolated account. Report confirmed, qualified and attended separately.

**Recommendation.** Keep first-party request counts in PostgreSQL. If approved later, add Vercel Web Analytics on the existing commercial Vercel project for coarse page and selected action counts. [Published Pro usage](https://vercel.com/docs/analytics/limits-and-pricing) lists $0.03 per 1,000 events, subject to plan credits. At that rate 100,000 events would be $3 before credits and the underlying plan or database cost. Review [privacy behavior](https://vercel.com/docs/analytics/privacy-policy), processing geography and retention first. Avoid replay, fingerprinting and raw URL exports. Do not enable automated page collection unless sensitive parameters and paths are reliably excluded.

The current client emits local aureli:test events only. It passes a controlled route, event and label. It separates CTA choice, video progress, form start, saved request and calendar opening. The confirmation contract is separate. Optional usage and video permissions default off, can be declined, changed or withdrawn in the footer and respect GPC. No action, identity or URL query is sent to an analytics provider. For later attribution, approve a list of campaign cohorts for email, LinkedIn, letter, video, Upwork, organic and AI sources. Use aggregate, permitted labels only. Without consent or attribution evidence keep the channel unknown.

## Privacy and release gates

See the [California privacy review](california-privacy-review.md) before approving the [website policy](../src/release/privacy.tsx). Confirm tracking, hosting, retention, suppression, disclosures, processor arrangements, privacy request methods and applicable obligations for reused prospect records. Align the effective date with publication and get review for the jurisdictions and signed offers involved.

1. Resolve all blocked items in [issue register](issue-register.csv). Approve commercial wording, permissions, audio and privacy. Obtain explicit release authorization from Ali. No merge or public preview is authorized here.
2. Verify the intended Vercel project, production branch and immutable rollback deployment. Inventory any current indexed URLs. Preserve old routing and DNS configuration for reversal. The candidate apex still serves the legacy business and www failed certificate validation in this test.
3. Set Node 24, locked dependencies, `npm run build`, output dist and the Node functions under api. Use [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json) with the checked-in clean URLs, headers and permanent redirects. No SPA wildcard rewrite. Configure preview protection and verify noindex. Check the Studio database settings.
4. After explicit approval only, deploy the reviewed revision and verify certificate coverage, HTTPS, www to apex, direct deep links, slash and extension normalization, sitemap, missing pages, redirects, fragment targets, video ranges, cache behavior, schema and previews. Keep the canonical origin https://aureliconsulting.com. Verify production identity before inviting any traffic. Confirm Search Console and Bing properties and submit only the production sitemap.
5. Recheck delivery under controlled conditions, errors, rate limits, consent, provider callbacks and CRM reconciliation. Verify field Core Web Vitals after sufficient traffic. Do not claim real performance or booking results from the lab.

**Rollback.** If release integrity fails, suspend acquisition, restore the previous known-good Vercel deployment or alias and verify its host, certificate and routes. Check environment versions. Keep Formspree submissions, historical intake records and withdrawals intact. Reconcile pending messages before resuming. Do not drop data or reset Git. Use a forward migration for database corrections.
