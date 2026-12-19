import {
  actions,
  facts,
  qualified,
  example,
  plans,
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
  collab = "/services/collaborative-implementation";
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
  ["/about", "About"],
  ["/insights", "Insights"],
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
            [...nav.slice(0, 5), ["/contact", "Contact"]],
            [
              actions.audit,
              actions.demo,
              actions.list,
              ["/faq", "FAQ"],
              ["/withdraw", "Withdraw permission"],
            ],
            [
              ["/privacy", "Privacy"],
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
          Forms work with both options off. Optional measurements are in test
          mode and stay in this tab. We save your choices on this device.{" "}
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
          "/media/aureli-" +
          (portrait ? "gtm-audit" : "outbound") +
          "-poster.webp"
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
      <figcaption>
        {portrait
          ? "Michael Vega · Vega’s PCs"
          : "Ali Sulaiman · How we work · 12:33"}
      </figcaption>
      {!portrait && (
        <p className="small">
          Pricing has changed. The waiver covers{" "}
          <strong>management fees</strong>, not maintenance.{" "}
          <a href="/pricing">See current prices, costs and conditions</a>.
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
export function Testimonial() {
  return (
    <section id="why-aureli" className="split testimony">
      <Media portrait />
      <div>
        <div className="eyebrow">Godly Windows</div>
        <figure>
          <blockquote>“{facts.moe}”</blockquote>
          <figcaption>— Moe, Godly Windows</figcaption>
        </figure>
        <ul className="stats">
          <li>
            <strong>6</strong> Core capabilities
          </li>
          <li>
            <strong>2</strong> Service paths
          </li>
          <li>
            <strong>5</strong> Steps per path
          </li>
        </ul>
        <CTA kind="audit" />
      </div>
    </section>
  );
}
export function Tools() {
  return (
    <section className="tools">
      <div className="row">
        <h2>Tools you may recognize</h2>
        <button id="pause" className="pill">
          Pause logos
        </button>
      </div>
      <p>
        Examples from the sales and engineering ecosystem. We confirm tools for
        each project. Logos indicate no partnership or endorsement.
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
export function Paths() {
  return (
    <div className="grid two">
      {[
        [
          managed,
          "Managed Outbound",
          "Run it for us",
          "You bring the offer and take sales calls. We research buyers, run campaigns and qualify replies on infrastructure we manage.",
        ],
        [
          engineering,
          "GTM Engineering",
          "Build it for our team",
          "You choose what your team should control. We connect your data, tools and workflows and agree on deployment and handover together.",
        ],
      ].map(([url, tag, title, desc]) => (
        <a key={url} className="panel path" href={url}>
          <span className="eyebrow">{tag}</span>
          <h3>{title}</h3>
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
      "We verify the account, decision-maker and contact details. A new warehouse could signal a buying window for a logistics supplier.",
      "New location",
      "Operations lead",
      "Verified contact",
    ],
    [
      "Personal outreach",
      "A short email might suit a buyer at their desk. A handwritten note could open a door when their inbox is full. We choose deliberately.",
      "Buyer habit",
      "Channel",
      "Useful opening",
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
export function Process({ path }: { path?: number }) {
  return (
    <section id="process">
      <h2>
        {path === 1 ? "From audit to handover." : "How the work gets done."}
      </h2>
      {path === undefined && (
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
      )}
      {steps.map((group, i) =>
        path !== undefined && path !== i ? null : (
          <div
            className="steps"
            key={i}
            data-steps={i}
            hidden={path === undefined && i === 1}
          >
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
        ),
      )}
    </section>
  );
}
export function Pledge() {
  return (
    <div className="pledge" id="guarantee">
      <h3>Our managed outbound guarantee</h3>
      <p>{guarantee}</p>
      <p>{qualified}</p>
    </div>
  );
}
export function Pricing({ full = false }: { full?: boolean }) {
  return (
    <section id="plans">
      <h2>{full ? "Compare the four engagements" : "What does it cost?"}</h2>
      <div className="grid two">
        {plans.map((plan) => (
          <article className="panel" key={plan.title}>
            <h3>{plan.title}</h3>
            <strong className="price">{plan.price}</strong>
            <p>{plan.extra}</p>
            {full && (
              <>
                <p>{plan.scope}</p>
                <p>{plan.ownership}</p>
                <p>{plan.eligibility}</p>
              </>
            )}
          </article>
        ))}
      </div>
      <p>
        We quote final scope individually.{" "}
        {full ? (
          rights
        ) : (
          <a href="/pricing">Compare ownership and maintenance →</a>
        )}
      </p>
      <Pledge />
      {full && (
        <>
          <h3>What happens if two people miss their calls?</h3>
          <p>
            {example}{" "}
            <a href="/insights/meeting-fees">Walk through a reschedule</a>.
          </p>
          <h3>Engineering has a separate option</h3>
          <p>
            {optional} Project and maintenance charges stay separate.
            Engineering and collaborative work are excluded from the managed
            guarantee.
          </p>
        </>
      )}
    </section>
  );
}
export const questions = [
  [
    "Who should I be talking to?",
    "Start with a customer who buys for a clear reason. Look for companies facing the same problem, then identify who owns the decision and what might make it urgent.",
  ],
  [
    "Do you only use cold email?",
    "No. We can combine email, LinkedIn, phone, personalized video and handwritten mail. A high-value account may justify a physical package. We choose based on the buyer and your offer.",
  ],
  [
    "Can I start without a proven offer?",
    "Yes. A workshop or collaborative build can help test one approach. The managed guarantee requires an established offer and an individual assessment.",
  ],
  ["How do you count meetings?", qualified + " " + example],
  ["What happens if you miss the target?", guarantee],
  [
    "What does performance pricing include?",
    plans[0].price + ". " + plans[0].extra,
  ],
  [
    "Who owns the system?",
    rights + " Engineering terms are scoped individually.",
  ],
  [
    "What happens to my data?",
    "We agree which sources, fields, access and exports are needed for your project. Website request records are separate from campaign data. Our privacy notice explains how to ask for access or deletion.",
  ],
  [
    "When will I see traction?",
    "The first month typically focuses on setup and launch. In month two we look for patterns in replies. In month three we refine targeting and follow-up. Timing varies, and the managed guarantee clock starts with your first live campaign.",
  ],
  [
    "What happens on a free audit?",
    "We look at your goals, targeting, current channels, CRM and handoffs together. You can request a review or choose a 30-minute slot. A request alone does not reserve a time.",
  ],
];
export function FAQ({ full = false }: { full?: boolean }) {
  return (
    <section id="faq">
      <h2>{full ? "Buyer questions" : "Before you decide"}</h2>
      {questions.slice(0, full ? undefined : 4).map(([q, a]) => (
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
