import type { ReactNode } from "react";
import {
  CTA,
  Paths,
  FAQ,
  Testimonial,
  Media,
  Pricing,
  PriceOverview,
  Pledge,
  managed,
  engineering,
  collab,
} from "./parts";
import { Services, RoutingChecks } from "./services";
import { Form } from "./form";
import { PrivacyPolicy } from "./privacy";
import {
  actions,
  email,
  facts,
  rights,
  calendar,
  deliverable,
  demo,
} from "../../shared/offer.mjs";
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
      <PriceOverview />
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
  "Outbound sales services",
  "We find buyers, start conversations and book sales calls. If your reps already do the outreach, we can build the tools they need to keep track of every reply.",
  <Services />,
  "services",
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
      <a href="/services#campaign-name">
        See how we chose businesses for RemovedFast →
      </a>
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
      review which buyers took calls and adjust the next list.
    </p>
    <a href="/pricing#managed-outbound">
      Compare managed plans and try the invoice calculator →
    </a>
  </>,
  "service",
);
add(
  engineering,
  "GTM engineering",
  "We connect your research tools, inbox and CRM so every interested buyer reaches the right sales rep with the full conversation.",
  <>
    <h2 id="infrastructure">
      A buyer replies to a rep who’s changed territories
    </h2>
    <p>
      Suppose a distributor asks for a quote. The CRM lists a new account owner,
      but the message is sitting in the previous rep’s inbox.
    </p>
    <h2 id="integration">How we’d route that reply</h2>
    <p>
      We match the sender to an account, look up the current owner and send that
      rep the original conversation. Then we test what happens when a match
      isn’t straightforward.
    </p>
    <RoutingChecks />
    <h2>What your team would receive</h2>
    <p>
      For this workflow, we’d walk your team through the routing rules and leave
      you with the test results and instructions for retrying a failed message.
      We’ll <a href="/services#tools">check your current tools</a> before we
      scope the build.
    </p>
    <p>
      <a href="/pricing#engineering">See project costs</a> or{" "}
      <a href={collab}>build it yourself with our help</a>.
    </p>
    <p>
      <a className="btn" href="/book">
        Bring a missed reply to a free audit →
      </a>
    </p>
  </>,
  "service",
);
add(
  "/pricing",
  "Pricing",
  "Compare monthly fees and meeting charges for managed outbound, or see what it costs to build a system for your own team.",
  <Pricing />,
  "pricing",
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
