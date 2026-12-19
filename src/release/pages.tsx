import type { ReactNode } from "react";
import {
  CTA,
  Paths,
  Process,
  FAQ,
  Tools,
  Testimonial,
  Media,
  Pricing,
  Pledge,
  managed,
  engineering,
  collab,
} from "./parts";
import { Form } from "./form";
import { published } from "../../shared/editorial.mjs";
import {
  actions,
  email,
  facts,
  plans,
  optional,
  rights,
  calendar,
  deliverable,
  demo,
} from "../../shared/offer.mjs";
const articles = published();
const capabilities = [
  [
    "Prospect research",
    "We find companies that fit your market and the people who influence a purchase.",
  ],
  [
    "Buying signals",
    "Hiring, expansion and new locations help us spot a timely reason to reach out.",
  ],
  [
    "Personalized outreach",
    "We choose a message and channel around the person on the receiving end.",
  ],
  [
    "Strategic follow-ups",
    "We return with a relevant example, useful resource or fresh question.",
  ],
  [
    "Pipeline visibility",
    "See who we contacted, how they responded and what led to a meeting.",
  ],
  [
    "Qualified meetings",
    "We check fit and interest, schedule the call and share context with your sales team.",
  ],
];
function Home() {
  return (
    <>
      <section className="hero split" id="hero">
        <div>
          <div className="eyebrow">Managed outbound &amp; GTM engineering</div>
          <h1>
            Who should you be <em>talking to next?</em>
          </h1>
          <p>
            We work with you to sharpen your offer, find the companies most
            likely to need it, and start conversations. We can run outreach for
            you or build the system for your team.
          </p>
          <CTA kind="demo" />
          <a className="proof" href="/case-studies">
            <strong>{facts.vega}</strong> for Vega’s PCs ↗
          </a>
        </div>
        <Media />
      </section>
      <section id="systems">
        <h2>
          Who’s running <em>outbound?</em>
        </h2>
        <Paths />
        <p>
          Want to work alongside us?{" "}
          <a href={collab}>Collaborative implementation →</a>
        </p>
      </section>
      <Process />
      <section id="proof">
        <h2>
          Everything behind <em>a booked meeting.</em>
        </h2>
        <div className="grid three">
          {capabilities.map(([title, body], i) => (
            <article className="cap" key={title}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="bottlenecks" className="grid two offers">
        <div className="panel">
          <h2>
            Think we can get <em>your attention?</em>
          </h2>
          <p>{demo}</p>
          <CTA kind="demo" />
        </div>
        <div className="panel">
          <h2>
            Meet your next <em>100 prospects.</em>
          </h2>
          <p>{deliverable}</p>
          <CTA kind="list" soft />
        </div>
      </section>
      <section id="fit">
        <h2>When does this make sense?</h2>
        <div className="grid two">
          <p>
            Founders can test a first repeatable approach with us. Established
            businesses can outsource prospecting. Sales teams can fix the gaps
            between their tools.
          </p>
          <p>
            Pause if you have no one to take sales calls, the market is too
            small for outreach economics, or you want a bulk blast.{" "}
            <a href="/services">Compare alternatives →</a>
          </p>
        </div>
      </section>
      <div id="case-studies">
        <Testimonial />
      </div>
      <Tools />
      <Pricing />
      <FAQ />
    </>
  );
}
function Alternatives() {
  return (
    <section>
      <h2>What would you rather own?</h2>
      <div className="grid two">
        {[
          [
            "Hire a sales development rep",
            "A dedicated employee gives you direct control and room to adjust daily. Budget for salary, hiring, tools and coaching. Best when someone has time to manage the role.",
          ],
          [
            "Use a lead generation agency",
            "Useful when you already know your market and need additional prospecting capacity. Compare retainer and appointment charges, data access and flexibility to change targeting.",
          ],
          [
            "Build internally",
            "Your team can own the accounts, rules and day-to-day decisions. Allow time for integration and maintenance. This can suit strict internal access requirements.",
          ],
          [
            "Work with Aureli",
            "Work with one partner on strategy and execution or commission a specific build. You handle sales conversations and approve targeting. Managed work uses Aureli infrastructure. Compare fees and ownership before choosing.",
          ],
        ].map(([h, p]) => (
          <article key={h} className="panel">
            <h3>{h}</h3>
            <p>{p}</p>
          </article>
        ))}
      </div>
      <a href="/pricing">Compare commercial terms →</a>
    </section>
  );
}
export type Page = {
  path: string;
  title: string;
  desc: string;
  body: ReactNode;
  kind?: string;
  hidden?: boolean;
};
export const pages: Page[] = [];
function add(
  path: string,
  title: string,
  desc: string,
  body: ReactNode,
  kind = "",
  hidden = false,
) {
  pages.push({ path, title, desc, body, kind, hidden });
}
add(
  "/",
  "Managed Outbound & GTM Engineering",
  "A hands-on business development partner for B2B teams. Run prospecting with Aureli or build your own acquisition system.",
  <Home />,
  "home",
);
add(
  "/services",
  "Our business development services",
  "Choose how much to outsource. We can operate campaigns, build sales infrastructure or guide your team through implementation.",
  <>
    <h2>Choose your path</h2>
    <Paths />
    <section>
      <h2>Already have a team?</h2>
      <p>Pair your operator with Aureli to implement one workflow together.</p>
      <a href={collab}>Explore collaborative implementation →</a>
    </section>
    <Alternatives />
  </>,
);
add(
  managed,
  "Managed outbound",
  "We run prospect research, outreach and follow-up for businesses with a clear offer. Your team takes the sales calls.",
  <>
    <h2 id="research">Before we buy tools, we ask why anyone would reply.</h2>
    <p>
      In a workshop we review your offer, who bought it and why they bought
      then. Define the decision-maker, estimate your reachable market and
      exclude unsuitable accounts. A purchased list of every warehouse in a
      region can miss the handful actually adding capacity.
    </p>
    <h2 id="channels">Give people a reason to answer.</h2>
    <p>
      Imagine selling loading equipment. An automated compliment about the
      company website says little. A question about the loading bays in a newly
      announced distribution center has a purpose. Try email, LinkedIn, a phone
      call, a short video or a handwritten letter depending on who is likely to
      see it. A carefully chosen package can help when appropriate.
    </p>
    <h2 id="qualification">What happens after a reply?</h2>
    <p>
      We agree what makes a good buyer, check interest and route the
      conversation to the right person. A reply asking for a specification needs
      an answer and a named owner. Another generic follow-up could lose that
      sale.
    </p>
    <p>{rights}</p>
    <Process path={0} />
    <h2>How the first months work</h2>
    <p>
      Month one typically covers discovery, setup, research and launch. We test
      messages and channels in month two and review results again in month
      three. Traction depends on buyer response.
    </p>
    <Pledge />
    <a href="/pricing">Compare performance and fixed-price management →</a>
  </>,
  "service",
);
add(
  engineering,
  "GTM engineering",
  "Build a system for your team to find accounts, track signals and turn replies into work someone owns.",
  <>
    <h2 id="infrastructure">Start with one broken handoff.</h2>
    <p>
      We audit data sources, email infrastructure and CRM access. Together we
      define what to automate, where it should run and where human review
      belongs.
    </p>
    <h2 id="integration">An example integration</h2>
    <p>
      When a reply arrives, match the company to an existing account, find its
      sales owner and open a follow-up task. Send ambiguous matches to a person.
      Log retries if the CRM is unavailable.
    </p>
    <p>
      We can scope research engines, data enrichment and AI-assisted draft
      workflows. A prototype still needs validation against real requirements
      and human review before operational use.
    </p>
    <Process path={1} />
    <h2>Ownership and support</h2>
    <p>
      {plans[2].price}. {plans[2].extra} {plans[2].ownership} {rights}
    </p>
    <p>
      {optional} This optional arrangement affects management fees only.
      Engineering and collaborative work are outside the 10-call pledge.
    </p>
    <a href={collab}>Build alongside us →</a>
  </>,
  "service",
);
add(
  collab,
  "Collaborative implementation",
  "For teams with an operator ready to build and a specific problem worth solving together.",
  <>
    <h2>Bring a workflow and the person who will run it.</h2>
    <p>
      Choose one outcome together. For example, trace an inbound reply, map who
      should take it and configure that handoff in your own CRM with our
      guidance. Test an exception before handing it back to your operator.
    </p>
    <h2>{plans[3].price}</h2>
    <p>
      {plans[3].extra} {plans[3].ownership} Collaborative work is outside the
      managed guarantee.
    </p>
    <a href={engineering}>Prefer a scoped engineering build?</a>
  </>,
  "service",
);
add(
  "/pricing",
  "Pricing and engagement terms",
  "Compare managed outbound fees, engineering projects and collaborative implementation. See which costs continue and how qualified bookings count.",
  <Pricing full />,
);
add(
  "/case-studies",
  "Client results",
  "A look at sales meetings and pipeline work, with each outcome attributed to its own engagement.",
  <>
    <div className="grid two">
      <article className="panel">
        <h2>Vega’s PCs</h2>
        <p className="price">{facts.vega}</p>
      </article>
      <article className="panel">
        <h2>Media client</h2>
        <p className="price">{facts.media}</p>
      </article>
    </div>
    <section>
      <h2>RemovedFast</h2>
      <p>{facts.removed}</p>
      <h2>Godly Windows</h2>
      <p>
        Moe describes hands-on help building the workflow and reviewing ways to
        improve it.
      </p>
    </section>
    <Testimonial />
    <a href={managed}>See how we work with your team →</a>
  </>,
);
add(
  "/about",
  "Meet Aureli Consulting",
  "We’re a hands-on business development partner and go-to-market engineering consultancy. We bring research, sales operations and implementation together.",
  <>
    <h2>Ali Sulaiman</h2>
    <p>Founder, Aureli Consulting</p>
    <p>
      Running a computer business gave Ali a practical question to start every
      prospecting conversation. Who actually needs this, and why now? That’s why
      our first workshop starts with past customers, their decisions and what
      made them buy.
    </p>
    <h2>Julian</h2>
    <p>Julian is part of the team at Aureli Consulting.</p>
    <h2>How much can we take on?</h2>
    <p>
      We limit our work to ten active client engagements at a time so each team
      gets hands-on attention. Ask us about current availability.
    </p>
    <a id="contact" href="/contact">
      Contact the team →
    </a>
  </>,
);
add(
  "/contact",
  "Contact Aureli",
  "For project questions, a proposal or help with an existing request, reach the team directly.",
  <>
    <h2>Write to us</h2>
    <p>
      <a href={"mailto:" + email}>{email}</a>
    </p>
    <p>
      For a campaign conversation, <a href="/book">request a free GTM audit</a>.
      To end a demonstration, <a href="/withdraw">withdraw permission</a>.
    </p>
  </>,
);
add(
  "/faq",
  "Frequently asked questions",
  "Get answers on eligibility, costs, timing, handover, privacy and the difference between booking and attending a call.",
  <FAQ full />,
);
add(
  "/insights",
  "Outbound field notes",
  "Practical guides for buying and running a sales development program.",
  <div className="grid two">
    {articles.map((a) => (
      <a className="panel path" href={"/" + a.type + "/" + a.slug} key={a.slug}>
        <h2>{a.title}</h2>
        <p>{a.summary}</p>Read guide →
      </a>
    ))}
  </div>,
);
for (const a of articles)
  add(
    "/" + a.type + "/" + a.slug,
    a.title,
    a.summary,
    <article>
      <p>
        By {a.author} · <time>{a.date}</time>
      </p>
      {a.paragraphs.map(([h, p]) => (
        <div key={h}>
          <h2>{h}</h2>
          <p>{p}</p>
        </div>
      ))}
      <h2>Sources and further reading</h2>
      {[...a.sources, ...a.related].map((url) => (
        <p key={url}>
          <a href={url}>{pages.find((p) => p.path === url)?.title || url}</a>
        </p>
      ))}
    </article>,
    a.type === "insights" ? "article" : "industry",
  );
add(
  actions.audit[0],
  "Free GTM audit",
  "Tell us where your sales process gets stuck. We’ll review targeting, channels, tools and the handoff to sales with you.",
  <div className="grid two">
    <div>
      <h2>Want to choose a time?</h2>
      <p>
        Open Cal.com to look for a 30-minute slot, or use the form to request a
        review. A request or click alone does not confirm an appointment.
      </p>
      <a
        className="btn soft"
        href={calendar}
        rel="noreferrer"
        target="_blank"
        data-calendar=""
      >
        Open Cal.com ↗
      </a>
      <p>
        Calendar unavailable? Send the form instead. We’ll need to agree on a
        time separately.
      </p>
    </div>
    <Form kind="audit" />
  </div>,
  "form",
);
add(
  actions.demo[0],
  "Think we can get your attention?",
  demo,
  <div className="grid two">
    <div>
      <h2>Try being the prospect.</h2>
      <p>
        We’ll research your business and choose a personal approach from your
        permissions. No call booking required. Keep the private code after
        submitting if you want to withdraw.
      </p>
    </div>
    <Form kind="demo" />
  </div>,
  "form",
);
add(
  actions.list[0],
  "100 free prospects",
  deliverable,
  <div className="grid two">
    <div>
      <h2>Who belongs on your list?</h2>
      <p>
        Describe your ideal customer and the people you want to meet. Our team
        reviews each brief and prepares the list for you. We won’t contact
        anyone on it. No appointment required.
      </p>
    </div>
    <Form kind="list" />
  </div>,
  "form",
);
add(
  "/withdraw",
  "Withdraw demo permission",
  "Enter the private code you saved after requesting Test Aureli. For help without the code, email us from the original address.",
  <>
    <p>
      <a href={"mailto:" + email}>{email}</a>
    </p>
    <Form kind="withdraw" />
  </>,
  "form",
  true,
);
add(
  "/privacy",
  "Privacy notice",
  "How Aureli Consulting handles requests, demonstration permissions and optional measurement.",
  <>
    <h2>Information you provide</h2>
    <p>
      We use your name, business contact details, company and project context to
      handle the service you request. For demonstrations we record your selected
      channels, contact details for those options, consent version, time and any
      withdrawal. We ask separately for business mailing details if needed. We
      do not subscribe you to a newsletter.
    </p>
    <h2>Storage and providers</h2>
    <p>
      This review build stores requests in a private local PostgreSQL database.
      Internal alerts carry a reference and request type. A keyed network
      identifier limits abuse in hourly windows. Expired limits are cleared on
      subsequent requests. Request records and alerts currently remain until
      manually removed. No automatic deletion schedule is active.
    </p>
    <p>
      Fonts and videos are served here. Cal.com receives a visit only if you
      open its scheduling page, which follows its own privacy terms. We do not
      embed a calendar.
    </p>
    <h2>Your choices</h2>
    <p>
      Optional action and video counters are off by default and run only in page
      memory in test mode. We save preferences on your device until changed or
      cleared. Global Privacy Control disables optional measurement. Use Privacy
      choices in the footer at any time.
    </p>
    <p>
      <a href="/withdraw">Withdraw demonstration permission</a> or email{" "}
      <a href={"mailto:" + email}>{email}</a> for access, corrections, deletion
      or help. We may need to verify your request.
    </p>
  </>,
  "policy",
);
add(
  "/terms",
  "Website and service terms",
  "These pages explain how to request a review, a demonstration or a prospect list and how we scope paid work.",
  <>
    <h2>Complimentary offers</h2>
    <p>
      Provide accurate business information and only contact details you are
      authorized to share. Requests are reviewed by people. A request does not
      guarantee acceptance, a delivery date, a particular channel, a gift or a
      scheduled meeting. Physical spending needs human approval and food also
      requires recipient confirmation.
    </p>
    <h2>Engagements</h2>
    <p>
      We quote each project individually. Review the inclusions, expenses,
      access, responsibilities and eligibility in your proposal before agreeing.{" "}
      {rights}
    </p>
    <Pledge />
    <p>
      Engineering and collaborative implementation are outside this pledge. See{" "}
      <a href="/pricing">all fees and exclusions</a>. Individual customer
      results don’t predict future results.
    </p>
    <a href="/contact">Ask about your scope →</a>
  </>,
  "policy",
);
add(
  "/404",
  "Page not found",
  "That address doesn’t point to a page. Find your next step below.",
  <>
    <a className="btn" href="/">
      Back to Aureli
    </a>
    <p>
      <a href="/services">Explore services</a>
    </p>
  </>,
  "error",
  true,
);
