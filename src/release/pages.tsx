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
import { PrivacyPolicy } from "./privacy";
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
function Home() {
  return (
    <>
      <section className="hero split" id="hero">
        <div>
          <div className="eyebrow">Managed outbound &amp; GTM engineering</div>
          <h1>
            Your team can close deals. <em>Who’s finding the next one?</em>
          </h1>
          <p>
            We find companies with a reason to buy, contact the right people and
            book qualified calls on your calendar. Already have an outbound
            team? We can build the research and follow-up system they use.
          </p>
          <div className="hero-action">
            <CTA kind="demo" />
            <span>Let us pitch you. You pick the channel.</span>
          </div>
          <a className="proof" href="#why-aureli">
            <strong>{facts.vega}</strong> for Vega’s PCs ↓
          </a>
        </div>
        <Media />
      </section>
      <div id="case-studies">
        <div id="proof">
          <Testimonial />
        </div>
      </div>
      <section id="systems">
        <h2 id="process">Who runs outbound?</h2>
        <Paths />
        <p id="fit">
          Want to do the build yourself?{" "}
          <a href={collab}>Work alongside us →</a>
        </p>
      </section>
      <section id="bottlenecks" className="grid two offers">
        <div className="panel">
          <h2>Think we can get your attention?</h2>
          <p>{demo}</p>
          <CTA kind="demo" />
        </div>
        <div className="panel">
          <h2>Get a list for your market</h2>
          <p>{deliverable}</p>
          <CTA kind="list" soft />
        </div>
      </section>
      <Pricing />
      <FAQ />
      <section className="end" id="final-cta">
        <div>
          <h2>Bring a deal you won and one you lost.</h2>
          <p>
            In a free 30-minute audit, we’ll use both to decide who to approach
            next.
          </p>
        </div>
        <CTA kind="audit" />
      </section>
    </>
  );
}
function Alternatives() {
  return (
    <section>
      <h2>When to hire, outsource or build</h2>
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
      <p>
        <a href="/insights/choose-an-engagement">
          Review your last ten conversations with our worksheet →
        </a>
      </p>
      <a href="/pricing">Compare fees →</a>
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
  "Who should run your outbound?",
  "If you have time to sell but no time to prospect, we can run outreach. If good replies go unanswered, we can fix how they reach your team.",
  <>
    <Paths heading="h2" />
    <section className="split collaboration" id="collaborative-implementation">
      <div>
        <span className="eyebrow">Collaborative implementation</span>
        <h2>Build it with us</h2>
        <p>
          <strong>{plans[3].price}.</strong> {plans[3].extra}
        </p>
      </div>
      <div>
        <p>
          Your team does the build. Bring one workflow and the person who will
          run it. We’ll agree on the result, the review points and what counts
          as complete before you start.
        </p>
        <p>
          For example, your team could set up a rule to assign incoming replies.
          We’d review the rule together and test what happens when two reps own
          the same account. The agreed tests define when the work is done.
        </p>
        <p>
          {plans[3].ownership} The managed outbound guarantee excludes this
          work.
        </p>
        <a href="/contact">Ask about a workflow →</a>
      </div>
    </section>
    <Process />
    <Alternatives />
  </>,
);
add(
  managed,
  "Managed outbound",
  "You approve the market and take sales calls. We research buyers, write the messages, handle replies and book qualified conversations.",
  <>
    <h2 id="research">Who bought from you last?</h2>
    <p>
      We’ll ask what happened just before that customer called. Did they lose a
      supplier? Open a new location? Hire someone to fix a problem? That gives
      us a starting point for the search.
    </p>
    <p id="proof">
      For RemovedFast, a reputation management company, we looked for local
      businesses with poor reviews, verified their contact details and built a
      four-step email sequence.
    </p>
    <h2 id="channels">How would we approach you?</h2>
    <p>
      Give us your website and choose how we can reach you. We’ll research your
      business and make our pitch. You decide whether it’s worth a reply.
    </p>
    <CTA kind="demo" />
    <h2 id="qualification">Which replies turn into meetings?</h2>
    <p>
      A request for pricing deserves an answer. Before we put a call on your
      calendar, we check that the buyer fits your criteria, has a say in the
      decision and wants to talk. Your rep gets the original conversation with
      the booking.
    </p>
    <h2>The first three months</h2>
    <p>
      We typically spend the first month on research, setup and launch. In month
      two we test messages and channels against the replies. In month three we
      review which buyers took calls and adjust the next list. Your guarantee
      clock starts when the first campaign goes live.
    </p>
    <p>
      You can see who we contacted, how they responded and what led to each
      meeting. {rights}
    </p>
    <Pledge />
    <a href="/pricing">Compare managed fees and see an example invoice →</a>
  </>,
  "service",
);
add(
  engineering,
  "GTM engineering",
  "We connect your research tools, inbox and CRM so every interested buyer reaches the right sales rep with the full conversation.",
  <>
    <h2 id="infrastructure">A buyer replies to an old sales rep</h2>
    <p>
      Suppose a distributor asks for a quote. The rep who started the thread has
      changed territories. The CRM lists a new owner, but the message is sitting
      in the old inbox.
    </p>
    <h2 id="integration">How we’d route that reply</h2>
    <ol className="routing">
      <li>
        <strong>Find the account.</strong> Match the sender to an existing CRM
        record and check the current territory owner.
      </li>
      <li>
        <strong>Assign the follow-up.</strong> Give the current rep a task with
        the original thread. Send missing or conflicting matches to a person for
        review.
      </li>
      <li>
        <strong>Check for failures.</strong> If the CRM is offline, queue the
        message for retry. Check for an existing task before creating another.
      </li>
    </ol>
    <h2>What your team would receive</h2>
    <p>
      For this example, a handover could include the routing rules, test results
      for duplicate and unassigned accounts, and a guide to replaying a failed
      message. We agree on the exact files, access, hosting and ongoing support
      in your proposal.
    </p>
    <p>
      <strong>{plans[2].price}.</strong> {plans[2].extra} {plans[2].ownership}
    </p>
    <p>
      {optional} This option only covers management fees. Project and
      maintenance charges are separate. The 10-call guarantee applies only to
      managed outbound.
    </p>
    <p>
      <a href={collab}>Prefer to build with our guidance? →</a>
    </p>
    <Tools />
    <p>
      <a href="/book">Bring a missed reply to a free audit →</a>
    </p>
  </>,
  "service",
);
add(
  "/pricing",
  "What does outbound cost?",
  "Compare what you pay at kickoff, what changes each month and when a meeting earns a fee.",
  <Pricing full />,
);
add(
  "/case-studies",
  "Client results",
  "Hear Michael Vega explain how Vega’s PCs booked 17 sales meetings in 90 days, and read about our work with RemovedFast and Godly Windows.",
  <>
    <Testimonial featured />
    <section className="result-row">
      <h2>Godly Windows</h2>
      <figure>
        <blockquote>“{facts.moe}”</blockquote>
        <figcaption>Moe</figcaption>
      </figure>
    </section>
    <section className="result-row">
      <h2>RemovedFast</h2>
      <div>
        <h3>What we built</h3>
        <p>{facts.removed}</p>
      </div>
    </section>
    <p className="secondary-result">
      <strong>Media client</strong> {facts.media}
    </p>
    <p>
      <a href={actions.demo[0]}>Try our outreach on your own business →</a>
    </p>
  </>,
  "results",
);
add(
  "/contact",
  "Contact Aureli",
  "Email Ali about a project, a proposal or an existing request.",
  <div className="grid two" id="contact">
    <div>
      <h2>
        <a href={"mailto:" + email}>{email}</a>
      </h2>
      <p>
        We work with up to ten clients at a time. Tell us what you sell and who
        you want to reach, and we’ll let you know when we can start.
      </p>
      <p>
        <a href="/book">Request a free GTM audit →</a>
      </p>
    </div>
    <div id="team">
      <h2>Ali Sulaiman, founder</h2>
      <p>
        Running a computer business taught Ali to ask why a customer bought when
        they did. In our first workshop, we look at a deal you won and one you
        lost to decide which companies to approach next.
      </p>
    </div>
  </div>,
);
add(
  "/faq",
  "Frequently asked questions",
  "Fees, ownership and what happens if a buyer misses a call.",
  <FAQ full />,
);
add(
  "/insights",
  "Buyer guides",
  "Work through a sample meeting fee or review your last ten sales conversations.",
  <div className="grid two">
    {articles.map((a) => (
      <a className="panel path" href={"/" + a.type + "/" + a.slug} key={a.slug}>
        <h2>{a.title}</h2>
        <p>{a.summary}</p>Read guide →
      </a>
    ))}
  </div>,
);
// Look up titles during rendering, after every route has been registered.
function RelatedPages({ urls }: { urls: string[] }) {
  return (
    <>
      <h2>Related pages</h2>
      {urls.map((url) => {
        const page = pages.find((p) => p.path === url);
        if (!page) throw new Error("Unknown guide link " + url);
        return (
          <p key={url}>
            <a href={url}>{page.title}</a>
          </p>
        );
      })}
    </>
  );
}
function ConversationWorksheet() {
  const columns = ["Origin", "Trigger", "Reply", "Owner", "Next step"];
  const prompts = [
    "Who reached out first?",
    "Why then?",
    "What did the buyer ask?",
    "Who followed up?",
    "What did you agree to do?",
  ];
  const csv =
    [columns.join(","), ...Array(10).fill(",,,,")].join("\r\n") + "\r\n";
  return (
    <div className="worksheet">
      <h2>Ten-conversation worksheet</h2>
      <p>
        Fill one row per conversation. Leave a cell blank if you don’t know what
        happened. Look for the column with the most gaps.
      </p>
      <dl>
        {columns.map((col, i) => (
          <div key={col}>
            <dt>{col}</dt>
            <dd>{prompts[i]}</dd>
          </div>
        ))}
      </dl>
      <a
        download="aureli-conversation-review.csv"
        href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
      >
        Download the blank worksheet (CSV) ↓
      </a>
    </div>
  );
}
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
      {a.slug === "choose-an-engagement" && <ConversationWorksheet />}
      <RelatedPages urls={[...a.sources, ...a.related]} />
    </article>,
    a.type === "insights" ? "article" : "industry",
  );
add(
  actions.audit[0],
  "Free GTM audit",
  "Bring a recent win, a lost deal and a follow-up email. We’ll look at who replied, where the conversation stopped and what to try next.",
  <div className="grid two">
    <div>
      <h2>Choose a 30‑minute slot</h2>
      <p>See Ali’s availability and finish booking on Cal.com.</p>
      <a
        className="btn soft"
        href={calendar}
        rel="noreferrer"
        target="_blank"
        data-calendar=""
      >
        Open Cal.com ↗
      </a>
    </div>
    <div>
      <h2>Ask us to suggest a time</h2>
      <p>
        Send the form and we’ll follow up by email. Your time is pending until
        confirmed.
      </p>
      <Form kind="audit" />
    </div>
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
        Pick the ways we can reach you. We’ll research your company and contact
        you through one or more of them. No sales call required.
      </p>
      <p>
        Save the private code after you submit. You can use it to{" "}
        <a href="/withdraw">withdraw permission</a>.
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
      <h2>Who would you like to meet?</h2>
      <p>
        Think of a customer you’d like ten more of. What do they do, where are
        they based and who signed off on the purchase?
      </p>
      <p>
        If you already work with certain companies or want us to skip a sector,
        add that under exclusions.
      </p>
      <p>
        We review your brief and prepare the list. We won’t contact these
        prospects on your behalf. No appointment required. Contacts can appear
        on more than one customer’s list.
      </p>
    </div>
    <Form kind="list" />
  </div>,
  "form",
);
add(
  "/withdraw",
  "Withdraw demo permission",
  "Use the code you saved after requesting Test Aureli. To stop other outreach or list inclusion, use the opt-out link below.",
  <>
    <Form kind="withdraw" />
    <p>
      <a href="/privacy#opt-out">Opt out of prospect lists and outreach →</a>
    </p>
  </>,
  "form",
  true,
);
add(
  "/privacy",
  "Privacy Policy",
  "How Aureli Consulting handles website requests and professional contact information, including how to opt out of prospect lists and outreach.",
  <PrivacyPolicy />,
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
    <h2>Using a prospect list</h2>
    <p>
      Lists are for your own business development. Contacts may appear on more
      than one customer’s list. Receiving a record gives you no assurance that
      the person has agreed to hear from you.
    </p>
    <p>
      Check your right to contact each person, respect opt-outs and check your
      own suppression list before sending. Confirm any rights to resell or pass
      records to others in writing with Aureli first. See{" "}
      <a href="/privacy#prospects">how we research contacts</a>.
    </p>
    <h2>Paid engagements</h2>
    <p>
      Your signed agreement with Aureli governs your paid engagement, including
      the scope, permitted uses and fees. If a website summary differs, follow
      the signed agreement.
    </p>
    <p>
      We quote each project individually. Review the inclusions, expenses,
      access, responsibilities and eligibility in your proposal before agreeing.{" "}
      {rights}
    </p>
    <details className="terms-pledge">
      <summary>Managed outbound guarantee and meeting fees</summary>
      <Pledge />
    </details>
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
  "That address doesn’t point to a page.",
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
