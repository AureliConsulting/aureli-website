import { Process, Tools } from "./parts";

const capabilities = [
  [
    "Prospect research",
    "Tell us about a customer you’d like ten more of. We look for similar companies, find the person who buys what you sell and check their contact details.",
  ],
  [
    "Buying signals",
    "A job ad for a second shift can tell you more than a headcount. We look at hiring, expansion and company news for a reason to reach out now.",
  ],
  [
    "Personalized outreach",
    "Some buyers spend all day in their inbox. Others are out on job sites. We choose from cold email, phone calls, LinkedIn, handwritten letters, personalized videos and creative direct mail.",
  ],
  [
    "Follow-ups",
    "If a buyer asks us to check back when their contract comes up for renewal, we record the date and pick up the conversation where it left off.",
  ],
  [
    "Pipeline management",
    "You can see who we’ve contacted and read their replies. If someone asks for a quote, we make sure the right rep gets the request and the original thread.",
  ],
  [
    "Qualified meetings",
    "Before we book a call, we check that the buyer fits your criteria, has a say in the decision and wants to talk. You’ll know what they asked about before you join.",
  ],
];

function Campaign() {
  return (
    <aside className="campaign" aria-labelledby="campaign-name">
      <div className="brief">
        <span className="eyebrow">Campaign notes</span>
        <h2 id="campaign-name">RemovedFast</h2>
        <p>
          RemovedFast helps businesses manage their online reputation. The
          reviews told us which local businesses might need their help.
        </p>
        <dl>
          <div>
            <dt>Who we looked for</dt>
            <dd>Local businesses with poor reviews</dd>
          </div>
          <div>
            <dt>What we checked</dt>
            <dd>Business contact details</dd>
          </div>
          <div>
            <dt>What we built</dt>
            <dd>A four-step cold email sequence</dd>
          </div>
        </dl>
        <a href="/case-studies">See more client work →</a>
      </div>
      <div className="resource">
        <h3>What goes on the prospect list?</h3>
        <p>
          Alongside each name, leave room for why you chose that company, where
          you found the information and when to follow up.
        </p>
        <a
          download="aureli-prospect-tracker.csv"
          href={
            "data:text/csv;charset=utf-8," +
            encodeURIComponent(
              "Company,Website,Contact name,Role,Work email,LinkedIn URL,Verification date,Reason to contact,Source URL,Signal date,Channel,Last contact,Reply,Next step,Follow-up date,Owner,Do not contact\r\n",
            )
          }
        >
          Download the blank tracker (CSV) ↓
        </a>
      </div>
    </aside>
  );
}

export function Services() {
  return (
    <>
      <section className="work" aria-label="What we do">
        <div className="capabilities">
          {capabilities.map(([name, description]) => (
            <div key={name}>
              <h2>{name}</h2>
              <p>{description}</p>
            </div>
          ))}
          <a href="/test-aureli">See how we’d pitch your business →</a>
        </div>
        <Campaign />
      </section>
      <Process />
      <section
        className="split collaboration"
        id="collaborative-implementation"
      >
        <div>
          <span className="eyebrow">Collaborative implementation</span>
          <h2>
            Want to build it <em>yourself?</em>
          </h2>
        </div>
        <div>
          <p>
            Bring the person who’ll run the workflow and one problem you’d like
            to fix. Your team builds it. We help you decide what to test and
            review the results together.
          </p>
          <p>
            For a rule that assigns incoming replies, we’d try an account with
            two sales reps, then one with no rep at all. Who gets the message in
            each case?
          </p>
          <a href="/contact">Tell us what you’re building →</a>
        </div>
      </section>
      <Tools />
      <section className="end">
        <div>
          <h2>What would it cost?</h2>
          <p>
            Compare the two ways to pay for managed outbound or check the budget
            for a build.
          </p>
        </div>
        <a className="btn" href="/pricing">
          See pricing <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}

export function RoutingChecks() {
  return (
    <figure className="routing-checks">
      <figcaption>Reply routing · Test cases</figcaption>
      <dl>
        {[
          [
            "The account changed hands",
            "Send the thread to the new rep and create one follow-up task.",
          ],
          [
            "Two reps match",
            "Flag the account for review before either rep replies.",
          ],
          [
            "The CRM is offline",
            "Queue the message. On retry, check for an existing task first.",
          ],
        ].map(([condition, expected]) => (
          <div key={condition}>
            <dt>{condition}</dt>
            <dd>{expected}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
