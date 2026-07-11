import { Link } from "react-router-dom";
import { FAQItem } from "../components/FAQItem";
import { FinalCTA } from "../components/FinalCTA";
import { Hero } from "../components/Hero";
import { ProcessTimeline } from "../components/ProcessTimeline";
import { ProjectCarousel } from "../components/ProjectCarousel";
import { SectionHeader } from "../components/SectionHeader";
// import { ServiceCard } from "../components/ServiceCard";
import { TrustStrip } from "../components/TrustStrip";
import { faqs } from "../data/faqs";
// import { services } from "../data/services";
import { workflows } from "../data/workflows";

const bottlenecks = [
  "No more scattered lead lists.",
  "No more manual follow-ups.",
  "No more disconnected CRMs.",
  "No more guessing which prospects are qualified.",
  "No more outbound campaigns that die after one week.",
];

const proofCapabilities = [
  "24/7 lead routing",
  "Multi-channel outbound",
  "CRM visibility",
  "Automated follow-up",
  "Lead enrichment",
  "Appointment handoff",
];

const fitItems = [
  "B2B service, SaaS, or product teams selling to a defined ICP.",
  "Companies with a clear offer and enough market volume to support outbound.",
  "Teams with deal values that justify personalized cold email systems.",
  "Founders or sales teams ready to follow up, qualify, and book meetings.",
  "Businesses that need sourcing, enrichment, sending, CRM, and reporting connected.",
  "Operators who want outbound built as infrastructure, not a one-off campaign.",
];

const notFitItems = [
  "Teams still testing product-market fit or changing the offer every week.",
  "Companies with tiny addressable markets or no clear buying persona.",
  "Low-ticket offers where custom outbound economics do not make sense.",
  "Businesses without someone accountable for sales conversations.",
  "Teams looking for scraped lists, spam volume, or inflated reply-rate claims.",
  "Companies that are not ready to measure, maintain, and improve the system.",
];

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />

      <main className="home-main">
        <section className="home-statement" data-reveal>
          <p>
            Outbound is not a campaign. It is the infrastructure between your
            market, your message, your CRM, and your calendar.
          </p>
        </section>

        {/* <section className="section home-systems pinned-section" id="systems">
          <div className="pinned-section__title" aria-hidden="true">
            Systems
          </div>
          <div className="pinned-section__content">
            <SectionHeader
              eyebrow="Expertise"
              title="Systems we build"
              subtitle="Aureli connects the pieces of outbound into a GTM engine your team can run, measure, and improve."
            />
            <div className="grid grid--systems">
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section> */}

        <section
          className="section home-bottlenecks"
          id="bottlenecks"
          data-reveal
        >
          <div className="home-bottlenecks__copy">
            <h2>We solve the bottlenecks that kill outbound.</h2>
            <ul>
              {bottlenecks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className="outcome-card" aria-label="Example system outcome">
            <span>Example system outcome</span>
            <p>
              Lead sourcing, enrichment, personalization, sending, reply
              routing, and CRM updates connected into one workflow.
            </p>
            <Link className="btn btn-ghost" to="/#case-studies">
              View system examples
            </Link>
          </aside>
        </section>

        <section className="section home-process pinned-section" id="process">
          <div className="pinned-section__title" aria-hidden="true">
            Process
          </div>
          <div className="pinned-section__content">
            <SectionHeader
              eyebrow="How it works"
              title="Four steps from outbound chaos to GTM infrastructure."
              subtitle="Every build starts with the actual revenue motion, then connects the tools, stages, automations, and handoffs around it."
            />
            <ProcessTimeline />
            <Link className="btn btn-primary process-cta" to="/book">
              Book a GTM Audit
            </Link>
          </div>
        </section>

        <section className="section home-proof" id="proof">
          <SectionHeader
            eyebrow="Capabilities"
            title="Proof without inflated performance claims"
            subtitle="These are system capabilities, not invented client metrics."
            centered
          />
          <div className="proof-grid" data-reveal>
            {proofCapabilities.map((capability, index) => (
              <article className="proof-card" key={capability}>
                <span className="proof-card__label">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{capability}</h3>
                <p>
                  Built into the workflow so outbound activity can move through
                  the right system stage without manual reconciliation.
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section home-choose" id="why-aureli">
          <SectionHeader
            eyebrow="Why Aureli"
            title="Why B2B teams choose Aureli"
            subtitle="A premium outbound build should feel operationally calm: clear systems, connected tools, and clean handoffs."
            centered
          />

          <div className="choose-mosaic" data-reveal>
            <div className="choose-column choose-column--left">
              <article className="choose-card choose-card--stat">
                <div>
                  <strong>6</strong>
                  <span>core outbound systems</span>
                </div>
                <span className="choose-card__icon" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </article>

              <article className="choose-card choose-card--planet">
                <p>
                  Outbound infrastructure built for teams that need pipeline
                  motion, not scattered activity.
                </p>
                <div className="choose-avatars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </article>

              <article
                className="choose-card choose-card--flags"
                aria-label="Channels supported"
              >
                <span>Email</span>
                <span>LinkedIn</span>
                <span>Calls</span>
              </article>
            </div>

            <article
              className="choose-card choose-card--media"
              aria-label="GTM infrastructure walkthrough"
            >
              <div className="choose-media__header">
                <span className="choose-media__avatar" aria-hidden="true" />
                <div>
                  <strong>Aureli GTM Audit</strong>
                  <span>Infrastructure walkthrough</span>
                </div>
              </div>
              <div className="choose-media__screen">
                <img
                  src="/images/showcase/why-aureli-control-room.webp"
                  alt="Aureli control room showing connected outbound systems"
                  loading="lazy"
                />
              </div>
              <span
                className="choose-media__play"
                aria-hidden="true"
              >
                <span />
              </span>
            </article>

            <div className="choose-column choose-column--right">
              <article className="choose-card choose-card--stat choose-card--compact">
                <div>
                  <strong>10+</strong>
                  <span>GTM tools connected</span>
                </div>
                <span className="choose-card__icon" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </article>

              <article className="choose-card choose-card--chips">
                {[
                  "Lead sourcing",
                  "Enrichment",
                  "Cold email",
                  "LinkedIn",
                  "CRM ops",
                  "Booking",
                  "Routing",
                  "Reporting",
                ].map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </article>

              <article className="choose-card choose-card--stat choose-card--compact">
                <div>
                  <strong>4</strong>
                  <span>deployment stages</span>
                </div>
                <span
                  className="choose-card__icon choose-card__icon--briefcase"
                  aria-hidden="true"
                >
                  <span />
                  <span />
                </span>
              </article>

              <article className="choose-card choose-card--cta">
                <p>Map your outbound system</p>
                <Link className="btn btn-primary" to="/book">
                  Book a GTM Audit
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="section home-fit" id="fit">
          <SectionHeader
            eyebrow="Fit"
            title="Who Aureli is built for"
            subtitle="Aureli is for B2B teams that are ready to turn cold email and GTM operations into a repeatable outbound system."
            centered
          />

          <div className="fit-panels" data-reveal>
            <article className="fit-panel fit-panel--for">
              <h3>Who this is for</h3>
              <ul>
                {fitItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="fit-panel fit-panel--not">
              <h3>This is not for</h3>
              <ul>
                {notFitItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section
          className="section home-case-studies pinned-section"
          id="case-studies"
        >
          <div className="pinned-section__title" aria-hidden="true">
            Studies
          </div>
          <div className="pinned-section__content">
            <SectionHeader
              eyebrow="System showcase"
              title="Premium builds for outbound operations"
              centered
            />
            <ProjectCarousel workflows={workflows} />
          </div>
        </section>

        <section className="section faq" id="faq">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions before the GTM audit"
            subtitle="Clear expectations before we map your outbound infrastructure."
            centered
          />
          <div className="faq__list">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </div>
        </section>
      </main>

      <FinalCTA />
    </>
  );
}
