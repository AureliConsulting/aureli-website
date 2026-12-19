import { Link } from "react-router-dom";
import { FAQItem } from "../components/FAQItem";
import { FinalCTA } from "../components/FinalCTA";
import { Hero } from "../components/Hero";
import { InlineVideo } from "../components/InlineVideo";
import { ProcessTimeline } from "../components/ProcessTimeline";
import { ProjectCarousel } from "../components/ProjectCarousel";
import { SectionHeader } from "../components/SectionHeader";
// import { ServiceCard } from "../components/ServiceCard";
import { TrustStrip } from "../components/TrustStrip";
import { faqs } from "../data/faqs";
// import { services } from "../data/services";
import { workflows } from "../data/workflows";

const proofCapabilities = [
  {
    title: "Prospect Research",
    description:
      "We research thousands of potential customers to identify companies that fit your market, their decision-makers, and why they might need you.",
  },
  {
    title: "Buying Signals",
    description:
      "We monitor hiring activity, company growth, expansion, and other business developments to identify timely reasons to reach out.",
  },
  {
    title: "Personalized Outreach",
    description:
      "From cold emails and LinkedIn messages to handwritten letters and personalized videos, we give prospects a reason to remember you.",
  },
  {
    title: "Strategic Follow-Ups",
    description:
      "We follow up with relevant insights, useful resources, and new conversation starters to keep your business on their radar.",
  },
  {
    title: "Pipeline Visibility",
    description:
      "See who we're contacting, who's responding, which opportunities are developing, and what's generating meetings for your business.",
  },
  {
    title: "Qualified Meetings",
    description:
      "We handle interested replies, qualify prospects against your criteria, and book meetings directly onto your calendar.",
  },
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
            Somewhere out there, there is a company looking for exactly what you
            sell. They just haven't heard of you yet.
          </p>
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
                <figure className="choose-testimonial">
                  <blockquote>
                    &ldquo;Working with Ali was great from the beginning he walked
                    me through everything and built it out, as well as offered
                    suggestions to improve things, highly recommend!&rdquo;
                  </blockquote>
                  <figcaption>Moe - Godly Windows</figcaption>
                </figure>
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

            <article className="choose-card choose-card--media">
              <div className="choose-media__screen">
                <InlineVideo
                  src={`${import.meta.env.BASE_URL}media/aureli-gtm-audit.mp4`}
                  poster={`${import.meta.env.BASE_URL}media/aureli-gtm-audit-poster.webp`}
                  width={720}
                  height={1280}
                  aria-label="Why B2B teams choose Aureli video"
                />
              </div>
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
            <h2>Imagine being the customer you're trying to reach.</h2>
            <p>
              We research your prospects, understand their business, and give
              them a reason to start a conversation.
            </p>
          </div>

          <aside className="outcome-card" aria-labelledby="test-aureli-heading">
            <h2 id="test-aureli-heading">Actually, let's make you one.</h2>
            <p>
              Experience our outreach firsthand. Give us a few details and see
              how we'd get your attention.
            </p>
            <Link className="btn btn-ghost" to="/book">
              Test Aureli &rarr;
            </Link>
          </aside>
        </section>

        <section
          className="section home-process"
          id="process"
          aria-labelledby="process-heading"
        >
          <div className="home-process__inner">
            <div className="home-process__header">
              <h2 id="process-heading">
                From audit to <em>launch</em>
              </h2>
              <Link className="btn btn-primary" to="/book">
                Book a GTM Audit
              </Link>
            </div>
            <ProcessTimeline />
          </div>
        </section>

        <section className="section home-proof" id="proof">
          <SectionHeader
            eyebrow="Capabilities"
            title={<>Your business development department, <em>on demand.</em></>}
            centered
          />
          <div className="proof-grid" data-reveal>
            {proofCapabilities.map(({ title, description }, index) => (
              <article className="proof-card" key={title}>
                <span className="proof-card__label">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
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
