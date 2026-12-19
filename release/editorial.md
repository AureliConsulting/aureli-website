# Editorial and industry draft interface

The build reads [shared/editorial.mjs](../shared/editorial.mjs). The two published guides cover fee counting and choosing an engagement. Use the same data model for industry pages. Automation supplies a proposed JSON record for internal review, with no live publication endpoint. Example shape for a draft follows.

```json
{
  "status": "draft",
  "type": "industries",
  "slug": "logistics",
  "author": "Aureli Consulting",
  "date": "2026-12-19",
  "title": "What changes when a warehouse expands?",
  "summary": "A proposed walkthrough for suppliers evaluating a new distribution site.",
  "sources": [],
  "related": ["/services/managed-outbound", "/pricing"],
  "paragraphs": []
}
```

Keep draft JSON outside public folders. Accept plain text only. Each paragraph is a two-element array with a unique heading and its body. Use a short, unique lowercase hyphenated slug, internal source references with original substantiation and valid related routes. Record approval internally, never include private research data in exported pages. A human editor checks the buyer problem, evidence, permissions, attribution and relevant actions before moving from draft to review, then changes status to published and sets the actual publication date. Use verified authors only. Never import executable content from an outside source.

After approval, add the reviewed record to entries, validate source and related URLs, check for preview image collisions and run the build. The published filter excludes drafts, review records and incomplete records. Type insights generates /insights/{slug} with article schema. Type industries generates /industries/{slug} using the case-oriented template with a service CTA. The build adds both to discovery, the listing and sitemap. For future external publications, extend the source renderer to label and validate external HTTPS sources first. Update the expected public route count in regression tests when a page is approved.

| Planned market | Specific angle to validate | Original evidence needed |
|---|---|---|
| Logistics | Warehouse expansion and who buys handling capacity | Verified public expansion notice and operations buyer interview |
| Staffing | Distinguish persistent demand from recycled job listings | Annotated sample of vacancy histories and recruiter feedback |
| Commercial insurance | Align a conversation with a renewal window | Broker-approved example, permissions and jurisdiction review |
| Manufacturing | Plant commissioning and supplier qualification | Procurement sequence, technical review and a cleared vendor story |
| B2B services | Recognize a switch trigger before a contract review | Buyer interviews, anonymized objections and a tested follow-up example |

These are research directions only. No generic industry pages or unsupported case claims were published.
