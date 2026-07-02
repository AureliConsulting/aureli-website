import { Link } from "react-router-dom";
import { FAQItem } from "../components/FAQItem";
import { FinalCTA } from "../components/FinalCTA";
import { Hero } from "../components/Hero";
import { ProcessTimeline } from "../components/ProcessTimeline";
import { SectionHeader } from "../components/SectionHeader";
import { ServiceCard } from "../components/ServiceCard";
import { TrustStrip } from "../components/TrustStrip";
import { faqs } from "../data/faqs";
import { services } from "../data/services";
import { workflows } from "../data/workflows";
import type { WorkflowItem } from "../data/types";

interface HomeProps {
  onOpenWorkflow: (workflow: WorkflowItem) => void;
}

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

export function Home({ onOpenWorkflow }: HomeProps) {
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

        <section className="section home-systems pinned-section" id="systems">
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
        </section>

        <section className="section home-bottlenecks" id="bottlenecks" data-reveal>
          <div className="home-bottlenecks__copy">
            <span className="section__eyebrow">Bottlenecks</span>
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
                <p>Outbound infrastructure built for teams that need pipeline motion, not scattered activity.</p>
                <div className="choose-avatars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </article>

              <article className="choose-card choose-card--flags" aria-label="Channels supported">
                <span>Email</span>
                <span>LinkedIn</span>
                <span>Calls</span>
              </article>
            </div>

            <article className="choose-card choose-card--media" aria-label="GTM infrastructure walkthrough">
              <div className="choose-media__header">
                <span className="choose-media__avatar" aria-hidden="true" />
                <div>
                  <strong>Aureli GTM Audit</strong>
                  <span>Infrastructure walkthrough</span>
                </div>
              </div>
              <div className="choose-media__screen">
                <span />
                <span />
                <span />
              </div>
              <button className="choose-media__play" type="button" aria-label="Video placeholder">
                <span aria-hidden="true" />
              </button>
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
                {["Lead sourcing", "Enrichment", "Cold email", "LinkedIn", "CRM ops", "Booking", "Routing", "Reporting"].map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </article>

              <article className="choose-card choose-card--stat choose-card--compact">
                <div>
                  <strong>4</strong>
                  <span>deployment stages</span>
                </div>
                <span className="choose-card__icon choose-card__icon--briefcase" aria-hidden="true">
                  <span />
                  <span />
                </span>
              </article>

              <article className="choose-card choose-card--cta">
                <p>Map your outbound system</p>
                <Link className="btn btn-primary" to="/contact">
                  Book a GTM Audit
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="section home-case-studies pinned-section" id="case-studies">
          <div className="pinned-section__title" aria-hidden="true">
            Studies
          </div>
          <div className="pinned-section__content">
            <SectionHeader
              eyebrow="System showcase"
              title="Premium builds for outbound operations"
              subtitle="Each card shows the operational problem, tools used, and example outcome. Open a card to inspect the workflow."
              centered
            />
            <div className="home-showcase-grid" role="list">
              {workflows.slice(0, 3).map((workflow) => (
                <article
                  className="home-showcase-card"
                  key={workflow.id}
                  role="listitem"
                  tabIndex={0}
                  onClick={() => onOpenWorkflow(workflow)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onOpenWorkflow(workflow);
                    }
                  }}
                >
                  <div className="home-showcase-card__preview" aria-hidden="true">
                    {workflow.images?.[0] ? (
                      <img src={workflow.images[0]} alt="" loading="lazy" />
                    ) : (
                      <div className="home-showcase-card__placeholder">
                        <span />
                        <span />
                        <span />
                      </div>
                    )}
                  </div>
                  <div className="home-showcase-card__body">
                    <span className="case-card__badge">{workflow.category}</span>
                    <h3>{workflow.title}</h3>
                    <p>
                      <strong>Problem solved:</strong> {workflow.problem}
                    </p>
                    <div className="home-showcase-card__tools">
                      {workflow.toolsUsed.slice(0, 4).map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                    <p>
                      <strong>Outcome:</strong> {workflow.outcome}
                    </p>
                    <button className="case-card__action" type="button">
                      View system
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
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
            <Link className="btn btn-primary process-cta" to="/contact">
              Book a GTM Audit
            </Link>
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
