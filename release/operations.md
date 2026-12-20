# Release operations

## Local replay

Use Node 24 and npm from the repository root. The production build statically renders React via Vite and react-dom/server. Only a small interactive client and local styles are required in the browser. This avoids an application-wide runtime and retains React components, fonts, assets, brand and both videos. Original SPA files, including the incoming testimonial edits, remain available separately. The release entry is src/release/entry.html. Use npm scripts, since running bare vite would show the old entry. Never publish the repository root.

1. On a fresh checkout run `npm ci`, `npm run lint`, `npm run build` and `npm test`. Build includes a strict TypeScript check. Tests use a new temporary cluster and synthetic examples.
2. Run `npm run preview` for the compiled output, or `npm run dev` to build and start it. Default [review URL](http://127.0.0.1:4180/). The existing review server is already running. Only one process should own .local/review-db at a time. Rebuild to refresh static files.
3. With Chrome available, run `npm run e2e`, `node tests/render.mjs` and `node tests/lighthouse.mjs` in sequence. Tests use loopback port 4180. The form suite uses synthetic requests. Repeat runs within the same hour can encounter the abuse limit. Keep production credentials out of these tests.
4. The sandbox stores PostgreSQL data using PGlite under .local/review-db and emits one reference-only file per notification into .local/inbox. These ignored files are private. The preview process never uses the hosted database or sends a webhook. The local rate key rotates when restarted. The server binds only to loopback and sends a noindex header.

## Editorial access

Read the [Studio deployment notes](editorial.md) before configuring a hosted build. The blog requires migration 002 and a separate read-only build connection for production. The Studio uses its own client bundle and staff sessions.

## Database and internal notifications

No live changes have been made. After approval, use a separate test environment before production. Do not use real prospects to test.

| Server-only variable | Provisioning gate |
|---|---|
| DATABASE_URL | Restricted PostgreSQL connection URL with verified TLS, preferably pooled for functions. Never put this in VITE variables. |
| INTAKE_SECRET | Independent high-entropy secret for hashing rate-limit keys. |
| NOTIFY_URL | Approved internal HTTPS endpoint. No prospect-facing workflow. |
| NOTIFY_TOKEN | Bearer token validated by that endpoint. |
| CRON_SECRET | Independent random secret for the Vercel notification worker. |
| VERCEL_ENV | Host-provided environment. External database access is denied outside production by the deployed adapter. Use local PGlite during review. |

Use a separate migration identity to apply [001.sql](../server/001.sql) once per isolated environment. The migration creates requests, intake_limits, notifications and a queue index. Use an empty schema or review existing objects first. In a designated authorized environment use psql with ON_ERROR_STOP and the migration file. Do not pass secrets on a shared command line. Grant runtime access only to required reads, inserts and updates, with delete for expired intake_limits. Restrict record access to the fulfillment team. Review backups, region, encryption, expiry and purge. Test against the actual database driver and provider TLS chain before approving release. PGlite passes do not test the hosted connection.

Each submission stores a request and an outbox row in one transaction. Retry with the same receipt does not duplicate that request. The random demo code is displayed after saving, with only its digest stored. Withdrawal updates the timestamp and queues a withdrawal notification. An already withdrawn or unknown code gets a generic response. A new independent form session gets a fresh key. Review repeated requests across sessions manually. Never infer consent from an email alone.

**n8n or Omentir adapter.** Use the server-only HTTPS receiver as an internal alert channel. Authorize the bearer token, validate the four permitted fields, persist the Idempotency-Key before acknowledging a delivery and return success only after durable receipt. Accept id, request, event (received or withdrawn) and kind (demo, list or audit). Keep contact information out of webhook payloads and logs. The UUID is a reference, never an access credential. Notify the assigned reviewer in a private workspace. Use a separate authenticated internal database interface to see the record. Check withdrawal immediately before any human action. Never automate outreach, gifts or food. Reconfirm the recipient and obtain human approval before food shipment.

[Worker](../api/notifications.mjs) runs on an authenticated schedule. It leases five rows, skips superseded requests and backs off failed deliveries up to ten attempts. Delivery is at-least-once. Deduplicate at the receiver, alert on undelivered rows at ten attempts and replay only after correcting the cause. Confirm provider plan and volume before enabling the ten-minute schedule. No plan was purchased. See [Vercel cron authentication](https://vercel.com/docs/cron-jobs/manage-cron-jobs) and [schedule limits](https://vercel.com/docs/cron-jobs/usage-and-pricing). Verify the trusted network header on the actual edge. Apply platform limits before public exposure in addition to the app’s same-origin checks, honeypot, 16 KB body limit and hourly throttling.

## Scheduling and measurement

The stored [Cal.com destination](https://cal.com/ali-sulaiman-b2yeyp/30min) returned a 30-minute Aureli Consulting event. No booking or availability query was submitted. There is no calendar embed. In Cal.com, confirm that this event belongs to the intended host, set the free audit scope, availability, time zone, buffers, questions, confirmation and cancellation settings, then recheck the public page. If its slug or duration changes, update shared/offer.mjs and all duration references together. If disabled, remove the external action and retain the audit form.

No provider secrets are needed for that external link. For booking measurement, first approve a private event destination and CRM schema. Provision a future CAL_WEBHOOK_SECRET and CRM credentials only for that integration. Add a raw-payload verifier for the chosen provider, verify the event type and status, resolve the stable booking series across retries and reschedules and use a durable unique constraint to implement claimAndQueue in [booking.mjs](../server/booking.mjs). The current adapter is tested with injected synthetic confirmations only. No public callback accepts an unverified claim. Test created, changed, canceled and duplicated bookings in an isolated account. Report confirmed, qualified and attended separately.

**Recommendation.** Keep first-party request counts in PostgreSQL. If approved later, add Vercel Web Analytics on the existing commercial Vercel project for coarse page and selected action counts. [Published Pro usage](https://vercel.com/docs/analytics/limits-and-pricing) lists $0.03 per 1,000 events, subject to plan credits. At that rate 100,000 events would be $3 before credits and the underlying plan or database cost. Review [privacy behavior](https://vercel.com/docs/analytics/privacy-policy), processing geography and retention first. Avoid replay, fingerprinting and raw URL exports. Do not enable automated page collection unless sensitive parameters and paths are reliably excluded.

The current client emits local aureli:test events only. It passes a controlled route, event and label. It separates CTA choice, video progress, form start, saved request and calendar opening. The confirmation contract is separate. Optional usage and video permissions default off, can be declined, changed or withdrawn in the footer and respect GPC. No action, identity or URL query is sent to an analytics provider. For later attribution, approve a list of campaign cohorts for email, LinkedIn, letter, video, Upwork, organic and AI sources. Use aggregate, permitted labels only. Without consent or attribution evidence keep the channel unknown.

## Privacy and release gates

See the [California privacy review](california-privacy-review.md) before approving the [website policy](../src/release/privacy.tsx). Confirm tracking, hosting, retention, suppression, disclosures, processor arrangements, privacy request methods and applicable obligations for reused prospect records. Align the effective date with publication and get review for the jurisdictions and signed offers involved.

1. Resolve all blocked items in [issue register](issue-register.csv). Approve commercial wording, permissions, audio and privacy. Obtain explicit release authorization from Ali. No merge or public preview is authorized here.
2. Verify the intended Vercel project, production branch and immutable rollback deployment. Inventory any current indexed URLs. Preserve old routing and DNS configuration for reversal. The candidate apex still serves the legacy business and www failed certificate validation in this test.
3. Set Node 24, locked dependencies, `npm run build`, output dist and the Node functions under api. Use [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json) with the checked-in clean URLs, headers, schedule and permanent redirects. No SPA wildcard rewrite. Configure preview protection and verify noindex. Check the project supports the schedule and production-only secrets.
4. After explicit approval only, deploy the reviewed revision and verify certificate coverage, HTTPS, www to apex, direct deep links, slash and extension normalization, sitemap, missing pages, redirects, fragment targets, video ranges, cache behavior, schema and previews. Keep the canonical origin https://aureliconsulting.com. Verify production identity before inviting any traffic. Confirm Search Console and Bing properties and submit only the production sitemap.
5. Recheck delivery under controlled conditions, errors, rate limits, consent, provider callbacks and CRM reconciliation. Verify field Core Web Vitals after sufficient traffic. Do not claim real performance or booking results from the lab.

**Rollback.** If release integrity fails, suspend acquisition and the affected worker, restore the previous known-good Vercel deployment or alias and verify its host, certificate and routes. Check environment versions, especially cron authorization. Keep the intake database, queue and withdrawals intact. Reconcile pending messages before resuming. Do not drop data or reset Git. Use a forward migration for database corrections.
