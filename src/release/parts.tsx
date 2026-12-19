import {
  actions,
  facts,
  qualified,
  noShow,
  qualificationRules,
  example,
  plans,
  meetingCosts,
  guarantee,
  optional,
  rights,
  email,
} from "../../shared/offer.mjs";
import { BrandLogo } from "../components/BrandLogo";
import { stackRows } from "./tools";
import { transcripts } from "./transcripts";
export const managed = "/services/managed-outbound",
  engineering = "/services/gtm-engineering",
  collab = "/services#collaborative-implementation";
export function CTA({
  kind,
  soft = false,
}: {
  kind: keyof typeof actions;
  soft?: boolean;
}) {
  const [href, title] = actions[kind];
  return (
    <a data-action={kind} className={soft ? "btn soft" : "btn"} href={href}>
      {title}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
export const nav = [
  ["/services", "Services"],
  ["/pricing", "Pricing"],
  ["/case-studies", "Results"],
  actions.list,
];
export function Header({ path }: { path: string }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <nav className="bar" aria-label="Primary">
          <a href="/" aria-label="Aureli Consulting home">
            <BrandLogo />
          </a>
          <button
            className="toggle"
            aria-controls="links"
            aria-expanded="false"
          >
            Menu
          </button>
          <div id="links">
            {nav.map(([url, name]) => (
              <a
                key={url}
                href={url}
                aria-current={path === url ? "page" : undefined}
              >
                {name}
              </a>
            ))}
            <a className="mobile" href={actions.demo[0]}>
              {actions.demo[1]}
            </a>
          </div>
          <CTA kind="audit" />
        </nav>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <>
      <footer>
        <div className="wrap foot">
          <div>
            <a href="/" aria-label="Aureli Consulting home">
              <BrandLogo />
            </a>
            <p>Managed outbound &amp; GTM engineering</p>
            <a href={"mailto:" + email}>{email}</a>
          </div>
          {[
            [
              ...nav.slice(0, -1),
              ["/insights", "Buyer guides"],
              ["/contact", "Contact"],
            ],
            [
              actions.audit,
              actions.demo,
              actions.list,
              ["/faq", "FAQ"],
              ["/withdraw", "Withdraw permission"],
            ],
            [
              ["/privacy", "Privacy Policy"],
              ["/privacy#opt-out", "Opt out of prospect lists"],
              ["/terms", "Terms"],
            ],
          ].map((group, i) => (
            <div key={i}>
              {group.map(([url, title]) => (
                <a href={url} key={url}>
                  {title}
                </a>
              ))}
              {i === 2 && <button id="preferences">Privacy choices</button>}
            </div>
          ))}
        </div>
      </footer>
      <dialog id="privacy" aria-labelledby="choice-title">
        <button className="close" aria-label="Close preferences">
          ×
        </button>
        <h2 id="choice-title">Your privacy choices</h2>
        <p>
          Forms work with both options off. Events stay on this page and
          disappear when you leave. We save your choices on this device.{" "}
          <a href="/privacy">Privacy details</a>
        </p>
        <label>
          <input type="checkbox" id="usage" /> Page visits and actions
        </label>
        <label>
          <input type="checkbox" id="media" /> Video engagement
        </label>
        <p id="gpc" hidden>
          Global Privacy Control is on. Optional measurement is disabled.
        </p>
        <div className="row">
          <button className="btn soft" value="reject">
            Reject all
          </button>
          <button className="btn soft" value="accept">
            Accept all
          </button>
        </div>
        <button className="save" value="custom">
          Save choices
        </button>
      </dialog>
    </>
  );
}
export function Media({ portrait = false }: { portrait?: boolean }) {
  const id = portrait ? "gtm-audit" : "outbound-walkthrough";
  return (
    <figure className={portrait ? "portrait" : "player"}>
      <video
        aria-label={
          portrait
            ? "Michael Vega, Vega’s PCs"
            : "Ali Sulaiman explains outbound and engineering"
        }
        controls
        playsInline
        preload="none"
        poster={
          portrait
            ? "/media/aureli-gtm-audit-poster.webp"
            : "/media/aureli-outbound-poster.webp"
        }
        width={portrait ? 720 : 1340}
        height={portrait ? 1280 : 720}
        src={"/media/aureli-" + id + ".mp4"}
      >
        <track
          kind="captions"
          srcLang="en"
          label="English"
          src={"/media/" + id + ".vtt"}
        />
      </video>
      {!portrait && <figcaption>How we work · Ali Sulaiman · 12:33</figcaption>}
      {!portrait && (
        <p className="small">
          At 9:30, Ali says “maintenance fees.” The waiver covers{" "}
          <strong>management fees</strong>.{" "}
          <a href="/pricing">Current pricing and terms</a>.
        </p>
      )}
      <details className="transcript">
        <summary>Read transcript</summary>
        {!portrait && (
          <p>
            Ali traces a diagram connecting the offer, prospect list, outreach
            and replies to the next campaign. See{" "}
            <a href="/pricing">current terms</a> for corrections to the recorded
            offer.
          </p>
        )}
        {transcripts[portrait ? "vega" : "ali"].map((s, i) => (
          <p key={i}>{s}</p>
        ))}
      </details>
    </figure>
  );
}
export function Testimonial({ featured = false }: { featured?: boolean }) {
  return (
    <section id="why-aureli" className="split testimony">
      <Media portrait />
      <div>
        <h2 className="eyebrow">Vega’s PCs</h2>
        <p className="outcome">{facts.vega}</p>
        <figure>
          <blockquote>
            “{featured ? facts.vegaQuote : facts.vegaExcerpt}”
          </blockquote>
          <figcaption>Michael Vega</figcaption>
        </figure>
        {!featured && <a href="/case-studies">More client results →</a>}
      </div>
    </section>
  );
}
export function Tools() {
  return (
    <section className="tools">
      <div className="row">
        <h2>Will it work with our tools?</h2>
        <button id="pause" className="pill">
          Pause logos
        </button>
      </div>
      <p>
        We check your current software, permissions and integration options
        before quoting a build. These examples don’t imply a partnership or
        endorsement.
      </p>
      {stackRows.map((row) => (
        <div
          className="rail"
          key={row.label}
          role="group"
          aria-label={row.label}
        >
          <div>
            {row.tools.map((tool) => (
              <span key={tool.logo} title={tool.name}>
                <img
                  src={"/images/stack/" + tool.logo}
                  alt={tool.name}
                  loading="lazy"
                  width="32"
                  height="32"
                />
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
export function Paths({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="grid two">
      {[
        [
          managed,
          "Managed Outbound",
          "Run it for us",
          "You approve the buyers and take calls. We research prospects, send outreach and qualify replies using systems we manage.",
        ],
        [
          engineering,
          "GTM Engineering",
          "Build it for our team",
          "We build the connections between your data, inbox and CRM. Your team runs the process. We agree on hosting, access and handover before the build.",
        ],
      ].map(([url, tag, title, desc]) => (
        <a key={url} className="panel path" href={url}>
          <span className="eyebrow">{tag}</span>
          <Heading>{title}</Heading>
          <p>{desc}</p>
          <span>Explore {tag} ↗</span>
        </a>
      ))}
    </div>
  );
}
const steps = [
  [
    [
      "Offer workshop",
      "Bring a recent win and a lost deal. We identify the problem buyers will pay to solve and estimate how many similar companies we can reach.",
      "Recent deals",
      "Buyer profile",
      "Market size",
    ],
    [
      "Prospect research",
      "We check why each company belongs on the list, who makes the buying decision and how to reach that person.",
      "Company",
      "Decision-maker",
      "Verified contact",
    ],
    [
      "Personal outreach",
      "We write to the person who would use or buy your offer. Depending on how they work, that could mean email, a LinkedIn message, a call, a short video or a handwritten letter.",
      "Research",
      "First contact",
      "Follow-up",
    ],
    [
      "Qualification",
      "We check interest and fit against your criteria, book the call and pass the conversation to your team.",
      "Interested reply",
      "Fit check",
      "Sales calendar",
    ],
    [
      "Iteration",
      "If operations directors consistently refer us to procurement, we change the target role and test a new message.",
      "Replies",
      "Revised role",
      "Next test",
    ],
  ],
  [
    [
      "Audit",
      "Trace a real inquiry through your current tools to see where context gets lost.",
      "Inbox",
      "Missing owner",
      "Slow response",
    ],
    [
      "Architecture",
      "Map sources, permissions, decisions and the exceptions that need a human.",
      "Data source",
      "Rules",
      "Human review",
    ],
    [
      "Integration",
      "Connect a verified company record to your CRM and route the reply to its owner.",
      "Company",
      "CRM record",
      "Assigned rep",
    ],
    [
      "Validation",
      "Test a duplicate record, a missing field and an unavailable integration before going live.",
      "Test cases",
      "Retry queue",
      "Sign-off",
    ],
    [
      "Handover",
      "Review runbooks, access and recovery with the agreed operator. Hosting and ownership follow the contract.",
      "Runbook",
      "Access review",
      "Operator",
    ],
  ],
];
export function Process() {
  return (
    <section id="process">
      <h2>How we work together</h2>
      <div className="row switches">
        {["Managed outbound", "GTM engineering"].map((name, i) => (
          <button
            key={name}
            data-path={i}
            className="pill"
            aria-pressed={i === 0}
          >
            {name}
          </button>
        ))}
      </div>
      {steps.map((group, i) => (
        <div className="steps" key={i} data-steps={i} hidden={i === 1}>
          {group.map(([name, desc, ...flow], j) => (
            <details key={name} name={"process" + i} open={!j}>
              <summary>
                <span>0{j + 1}</span>
                {name}
              </summary>
              <p>{desc}</p>
              <div className="diagram" aria-label="Illustrative flow">
                {flow.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </details>
          ))}
        </div>
      ))}
    </section>
  );
}
export function Pledge() {
  return (
    <div className="pledge" id="guarantee">
      <h3>Our managed outbound guarantee</h3>
      <p>{guarantee}</p>
      <p>
        <strong>{noShow}</strong> {qualificationRules}
      </p>
    </div>
  );
}
function Invoice() {
  const bill = meetingCosts(8);
  return (
    <div className="invoice" id="example-invoice">
      <div>
        <span className="eyebrow">Example invoice · Performance plan</span>
        <h3>What would ten bookings cost?</h3>
        <p>{example}</p>
        <p>
          Change the attendance count below. All ten qualified bookings still
          count toward the guarantee.
        </p>
        <label htmlFor="attended">Calls attended out of 10</label>
        <select id="attended" defaultValue="8">
          {Array.from({ length: 11 }, (_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>
      <div>
        <dl aria-live="polite" aria-atomic="true">
          <dt>First three months at the minimum</dt>
          <dd>{bill.upfront}</dd>
          <dt id="fee-label">{bill.label}</dt>
          <dd id="fee-amount">{bill.variable}</dd>
          <dt>Three-month subtotal</dt>
          <dd id="subtotal">{bill.total}</dd>
        </dl>
        <p className="small">
          Illustration only. Your rate depends on your market. Add software,
          labor, infrastructure and operating costs.
        </p>
        <a href="/insights/meeting-fees">What if someone reschedules? →</a>
      </div>
    </div>
  );
}
export function Pricing({ full = false }: { full?: boolean }) {
  return (
    <section id="plans">
      <h2>{full ? "Compare the four options" : "What does it cost?"}</h2>
      <div className="rates">
        {plans.map((plan) => (
          <article key={plan.title}>
            <div>
              <h3>{plan.title}</h3>
              <strong className="price">{plan.price}</strong>
            </div>
            <div>
              <p>{plan.extra}</p>
              {full && (
                <details>
                  <summary>Scope, ownership and eligibility</summary>
                  <p>
                    {plan.scope} {plan.ownership} {plan.eligibility}
                  </p>
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
      {full && <Invoice />}
      <Pledge />
      {full ? (
        <>
          <h3>What can we take with us?</h3>
          <p>{rights}</p>
          <h3>Engineering and collaborative work</h3>
          <p>
            Both are outside the 10-call guarantee. For GTM engineering, there’s
            a separate option. {optional} You still pay the agreed project and
            maintenance charges.
          </p>
          <a href="/contact">Request a quote for your scope →</a>
        </>
      ) : (
        <a href="/pricing#example-invoice">
          See a three-month invoice and compare terms →
        </a>
      )}
    </section>
  );
}
export const questions = [
  ["What if a buyer cancels or misses the call?", qualified + " " + example],
  [
    "What do I pay before launch?",
    plans[0].price +
      " on the performance plan. " +
      plans[0].extra +
      " For other plans your proposal sets the upfront amount.",
  ],
  [
    "Can we take the system with us?",
    rights +
      " For an engineering build, we agree on ownership before work starts.",
  ],
  ["What happens if you miss the target?", guarantee],
  [
    "Do you only use cold email?",
    "No. We can combine cold email, LinkedIn, handwritten letters, personalized videos, phone calls and creative direct mail. We choose the channels based on what you sell and how your buyers prefer to hear from you.",
  ],
  [
    "Can I start without a proven offer?",
    "Yes. We can work through a first approach together. The managed guarantee requires an established offer and an individual assessment.",
  ],
  [
    "Are the contacts on my prospect list exclusive?",
    "No. A contact may appear on more than one customer’s list. We check our suppression list before delivery. The free list doesn’t include sending messages.",
  ],
  [
    "When will campaigns start?",
    "The first month typically covers research, setup and launch. We use replies to refine the audience and message in months two and three. The guarantee starts on the first live campaign.",
  ],
  [
    "What should I bring to the audit?",
    "Bring a deal you won, one you lost and a recent follow-up. We’ll use them to review targeting and how replies get to the right person.",
  ],
];
export function FAQ({ full = false }: { full?: boolean }) {
  return (
    <section id="faq">
      {!full && <h2>Before you decide</h2>}
      {questions.slice(0, full ? undefined : 3).map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <p>
        <a href={full ? "/pricing" : "/faq"}>
          {full ? "Compare pricing" : "Read all questions"} →
        </a>
      </p>
    </section>
  );
}
