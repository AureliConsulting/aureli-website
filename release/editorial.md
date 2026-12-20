# Aureli editorial studio

[Open Studio](http://127.0.0.1:4180/studio) · [Read the blog](http://127.0.0.1:4180/insights) · [RSS](http://127.0.0.1:4180/feed.xml)

## First use

Run `npm run dev` if the local preview is stopped. Use the address above, including 127.0.0.1. Open `.local/owner-setup.txt` from the project folder privately. Enter the code, your name, email and a unique password of at least 12 characters. This creates the sole owner. Keep your password in a password manager. The code stops working after setup. No sample account exists.

The owner setup imports the two existing guides and adds three articles to **In review**. Each database has its own accounts and content. Localhost works on this computer only. Use a separate browser profile for each person if sharing a computer and sign out when done.

1. In **Team**, create an invitation with the editor’s name, email and role. Privately share the one-time code and the address of that same Studio. No email is sent automatically. They choose **I have an invitation code** and enter the invited email, code and their own password within 48 hours.
2. Editors use **New article** or open a story and choose **Write**. Leave a blank line between paragraphs and put `## ` before section headings. Pick related pages and check the URL. Use **Save draft** before leaving. Saving is manual. Read the preview and check search metadata before submitting.
3. Reviewers and the owner can approve the saved revision or request changes with a note. Reviewers can approve their own submitted work. **History** shows attribution, feedback and earlier versions. Restoring, editing or applying a search suggestion creates a draft that needs approval again. If someone saved a newer revision, copy any unsaved text before reopening from Articles.
4. Only the owner can release an approved version. **Release locally** rebuilds the local blog. On a hosted site, **Queue for release** selects the version for the next authorized site build. Neither action triggers a deployment. The previous release remains visible during edits. Released URLs are fixed. Unreleased drafts may be archived and restored.
5. Check the article, byline, dates, figures, relevant disclosures, links, permissions and original sources. Remove unsupported numbers, fictional testimonials and identifying prospect details. Use the search preview to check what the reader expects before clicking.

The owner can promote or demote a team member, disable access, or issue a replacement invitation. These actions end that member’s sessions. Reinviting resets the member’s password. Owner recovery requires an authorized database operator. Back up the database before recovery. Never share an owner session or issue an owner invitation.

## Hosting after approval

The local preview keeps accounts and review history in `.local/review-db` and a released-only snapshot in `.local/released.json`. These files stay outside Git. Back up the local database with the preview stopped. A hosted database starts independently. To carry over local edits, transfer them as drafts for fresh review or arrange a controlled database migration before initial setup. Avoid copying sessions or setup secrets.

Use a private, trusted HTTPS preview for remote team testing. Run [002.sql](../server/002.sql) in its own PostgreSQL database. Give the runtime role DML access only to the CMS tables and SELECT on `cms_public`. Use a separate build account with schema usage and SELECT on `cms_public` only. Keep database and signing credentials in server environment variables. Use a separate random 32-byte hex setup secret per environment and remove it after creating the owner.

| Purpose | Private Vercel preview | Approved production |
| --- | --- | --- |
| Exact Studio origin | `CMS_STAGING_ORIGIN` with scheme, no path or trailing slash | https://aureliconsulting.com |
| Runtime | `CMS_STAGING_DATABASE_URL` | `DATABASE_URL` |
| Read-only build | `CMS_STAGING_PUBLIC_DATABASE_URL` | `CMS_PUBLIC_DATABASE_URL` |
| Initial owner code | `CMS_STAGING_SETUP_TOKEN` | `CMS_SETUP_TOKEN` |
| Optional agent | `CMS_STAGING_HERMES_TOKEN` | `HERMES_SEO_TOKEN` |

Scope staging secrets to the trusted preview branch only. Keep production secrets out of previews. Preview and production builds without a Studio database publish the original guides bundled in the repository. When configuring the hosted Studio runtime database, also configure its separate read-only build connection. A setup on an empty database imports the original articles. Back up PostgreSQL and test restoration before using real accounts. Verify that staff can log in and that anonymous state contains no article data. Keep deployment access restricted to the owner. Review the release output, sitemap and RSS before approving a public deployment. To revert an article, restore an earlier revision in History and follow the same review and release steps.

Sessions expire after 12 hours. The server stores salted scrypt password hashes and digests of session and activation tokens. See the OWASP guidance on [password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) and [sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html). No account emails or third-party sign-in services are configured.

## Hermes SEO connector

Disabled until the optional agent token is set. Generate a separate random 32-byte hex secret, store it server-side and give only that token to the agent. For development use `HERMES_SEO_TOKEN` on the loopback preview. Send JSON via POST to `/api/studio` with `Content-Type: application/json` and `Authorization: Bearer <agent-token>`. No editor cookies or database credentials are needed.

- Send `{"action":"catalog"}`. Each item in `posts` has an `id`, `revision` and `released` article. Entries undergoing edits are excluded.
- For an item, send the following shape with the current ID and revision. A successful response includes a proposal ID. A 409 means the version changed. Refresh the catalog before suggesting another edit.

```json
{
  "action": "suggest",
  "id": "<article UUID>",
  "revision": 1,
  "seoTitle": "When does a missed meeting cost you money? | Aureli",
  "description": "See how a no-show, a reschedule and an attended call affect the meeting fee and the booking guarantee.",
  "reason": "The article answers a specific billing question about missed meetings."
}
```

The API accepts only the two metadata fields and a reason for a released revision. It has no approval or release permission. A human opens **Search** to dismiss the suggestion or apply it as a draft. The agent itself, its schedule and external search data are separate future integrations.

## Verification

Run `npm run lint`, `npm run build`, `npm test` and `npm run test:studio` with Chrome available. Studio tests use disposable databases and synthetic credentials. The regular public browser checks are in [operations](operations.md).

## Industry research backlog

| Planned market | Specific angle to validate | Original evidence needed |
|---|---|---|
| Logistics | Warehouse expansion and who buys handling capacity | Verified public expansion notice and operations buyer interview |
| Staffing | Distinguish persistent demand from recycled job listings | Annotated sample of vacancy histories and recruiter feedback |
| Commercial insurance | Align a conversation with a renewal window | Broker-approved example, permissions and jurisdiction review |
| Manufacturing | Plant commissioning and supplier qualification | Procurement sequence, technical review and a cleared vendor story |
| B2B services | Recognize a switch trigger before a contract review | Buyer interviews, anonymized objections and a tested follow-up example |

These are research directions only. No generic industry pages or unsupported case claims were published.
