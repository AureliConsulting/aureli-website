import {
  actions,
  facts,
  qualified,
  noShow,
  qualificationRules,
  example,
  plans,
  projectRange,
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
  ["/insights", "Blog"],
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
            [...nav.slice(0, -1), ["/contact", "Contact"]],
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
    <section className="tools" id="tools">
      <div className="row">
        <h2>Will it work with our tools?</h2>
        <button id="pause" className="pill">
          Pause logos
        </button>
      </div>
      <p>
        Tell us what you already use. We’ll check which tools can connect and
        what access we need. The logos below are examples and don’t imply an
        endorsement or partnership.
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
          "You approve the buyers and take calls. We research prospects, send outreach and qualify replies using systems we manage.",
        ],
        [
          engineering,
          "GTM Engineering",
          "Build it for our team",
          "Your reps handle outreach. We connect their inbox and CRM so they can see who replied and who needs to follow up.",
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
const processes = [
  {
    title: "Managed outbound",
    href: managed,
    intro:
      "You choose the market and take the calls. We run the campaign and handle replies.",
    link: "What the first three months look like",
    steps: [
      [
        "Compare two deals",
        "Bring a sale you won and one you lost. We’ll ask who started each conversation, what they needed and why they made a decision when they did.",
      ],
      [
        "Check the first names on the list",
        "We’ll show you who we’d approach and why. This is a good time to flag customers, competitors or accounts your reps are already talking to.",
      ],
      [
        "Start small",
        "We choose a group of buyers with something in common and write to them about that specific problem. We read the replies before expanding the list.",
      ],
      [
        "Handle the replies",
        "A buyer might ask for a price, refer a colleague or want a call. We answer what we can and bring your team in when a question needs your expertise.",
      ],
      [
        "Review the calls",
        "Tell us which conversations you’d like to have again. If operations directors keep referring us to procurement, we’ll try contacting procurement first.",
      ],
    ],
  },
  {
    title: "GTM engineering",
    href: engineering,
    intro:
      "Your team runs outbound. We build and test the connections between your research tools, inbox and CRM.",
    link: "See how we route a missed reply",
    steps: [
      [
        "Trace a missed inquiry",
        "Open the original email and the customer record side by side. We’ll follow the thread until we find the point where somebody was supposed to act.",
      ],
      [
        "Decide who gets the next one",
        "We agree which record to trust when the inbox and CRM disagree, and who reviews anything we can’t match.",
      ],
      [
        "Integration",
        "We connect the inbox to your CRM so the assigned rep can open the buyer’s message from the follow-up task.",
      ],
      [
        "Test the exceptions",
        "We try a duplicate message, a missing owner and a CRM outage. We check that each reply reaches someone and that a retry doesn’t create a second task.",
      ],
      [
        "Hand it over",
        "We walk the person running the system through a failed message together. They’ll know where to look, how to retry it and when to ask for help.",
      ],
    ],
  },
];
export function Process() {
  return (
    <section id="process">
      <h2>How we work together</h2>
      <div className="row switches" role="group" aria-label="Choose a service">
        {processes.map(({ title }, i) => (
          <button
            key={title}
            data-path={i}
            className="pill"
            aria-pressed={i === 0}
            aria-controls={"process-" + i}
          >
            {title}
          </button>
        ))}
      </div>
      {processes.map(({ title, href, intro, steps, link }, i) => (
        <div
          className="steps"
          key={title}
          id={"process-" + i}
          data-steps={i}
          hidden={i === 1}
        >
          <p>{intro}</p>
          {steps.map(([name, desc], j) => (
            <details key={name} name={"process" + i} open={!j}>
              <summary>
                <span>0{j + 1}</span>
                {name}
              </summary>
              <p>{desc}</p>
            </details>
          ))}
          <a href={href}>{link} →</a>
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
        <h2>What would ten bookings cost?</h2>
        <p>{example}</p>
        <p>
          Try changing the attendance below. All ten qualified bookings still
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
export function PriceOverview() {
  return (
    <section className="overview split" id="plans">
      <h2>
        What should I <em>budget?</em>
      </h2>
      <div>
        <p>
          For managed outbound, our performance plan starts at{" "}
          <strong>{meetingCosts(0).upfront} upfront</strong> for three months of
          management. Meeting fees and operating costs are extra. We also offer
          fixed pricing.
        </p>
        <p>
          A system for your own team typically costs{" "}
          <strong>{projectRange}</strong> to build.
        </p>
        <a href="/pricing">Compare fees and see an example invoice →</a>
      </div>
    </section>
  );
}

export function Pricing() {
  const [performance, fixed, build, guided] = plans;
  return (
    <>
      <section id="plans" aria-label="Services and fees">
        <div className="fee-group" id="managed-outbound">
          <div>
            <h2>Managed outbound</h2>
            <p>We research buyers, handle outreach and book qualified calls.</p>
            <a href={managed}>What’s included →</a>
          </div>
          <div>
            {[
              { plan: performance, label: "Performance" },
              { plan: fixed, label: "Fixed price" },
            ].map(({ plan, label }) => (
              <div className="rate" key={label}>
                <h3>{label}</h3>
                <strong className="price">{plan.price}</strong>
                <p>{plan.extra}</p>
                {plan === performance && (
                  <a href="#example-invoice">
                    Calculate your first three months ↓
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
        {[
          {
            id: "engineering",
            title: "GTM engineering",
            plan: build,
            href: engineering,
            link: "See an example build",
          },
          {
            id: "collaborative-implementation",
            title: "Collaborative implementation",
            plan: guided,
            href: collab,
            link: "How we work alongside you",
          },
        ].map(({ id, title, plan, href, link }) => (
          <div className="fee-group" id={id} key={id}>
            <div>
              <h2>{title}</h2>
              <p>{plan.scope}</p>
              <a href={href}>{link} →</a>
            </div>
            <div className="rate">
              <strong className="price">{plan.price}</strong>
              <p>{plan.extra}</p>
            </div>
          </div>
        ))}
      </section>
      <section className="billing" aria-label="Managed outbound billing">
        <Invoice />
        <Pledge />
      </section>
      <section className="billing-questions">
        <h2>Questions about fees</h2>
        <details>
          <summary>
            What should I include in my budget besides the retainer?
          </summary>
          <p>
            Ask for a breakdown of software, labor, infrastructure and other
            operating costs. On the performance plan, add the fee for each
            qualified meeting that takes place. On a fixed quote, check which
            costs the quote already covers.
          </p>
        </details>
        <details>
          <summary>What if a buyer misses a meeting and books again?</summary>
          <p>
            It counts as one qualified booking. On the performance plan, you pay
            once, when the buyer attends. If they never attend, there’s no
            meeting fee.
          </p>
        </details>
        <details>
          <summary>Who owns the system when we finish?</summary>
          <p>{rights}</p>
          <p>
            For engineering and collaborative work, we agree on hosting, access,
            ownership and ongoing support before the work starts.
          </p>
        </details>
        <details>
          <summary>Does the ten-call guarantee cover a build?</summary>
          <p>
            It applies to eligible managed outbound campaigns only. For GTM
            engineering, we can discuss a separate arrangement. {optional}{" "}
            Project and maintenance charges still apply.
          </p>
        </details>
        <a className="btn" href="/contact">
          Request a quote <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}
const billingQuestions = [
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
];
const commonQuestions = [
  [
    "Do you only use cold email?",
    "No. We can combine cold email, LinkedIn, handwritten letters, personalized videos, phone calls and creative direct mail. We choose the channels based on what you sell and how your buyers prefer to hear from you.",
  ],
  [
    "Are the contacts on my prospect list exclusive?",
    "No. A contact may appear on more than one customer’s list. We check our suppression list before delivery. The free list doesn’t include sending messages.",
  ],
  [
    "When will campaigns start?",
    "We usually launch during the first month. Before we send anything, we agree on who you want to reach and which companies to leave off the list.",
  ],
  [
    "What should I bring to the audit?",
    "Bring a deal you won, one you lost and a recent follow-up. We’ll use them to review targeting and how replies get to the right person.",
  ],
];
export function FAQ({ full = false }: { full?: boolean }) {
  const questions = full
    ? [
        ...billingQuestions,
        ...commonQuestions,
        [
          "Can I start without a proven offer?",
          "Yes. We can work through a first approach together. The managed guarantee requires an established offer and an individual assessment.",
        ],
      ]
    : commonQuestions.slice(0, 3);
  return (
    <section id="faq">
      {!full && <h2>Before you decide</h2>}
      {questions.map(([q, a]) => (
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
