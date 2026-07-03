import { Link } from "react-router-dom";
import { FinalCTA } from "../components/FinalCTA";
import { SectionHeader } from "../components/SectionHeader";
import { contactChannels } from "../data/contact";

export function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-gradient" aria-hidden="true" />
        <div className="hero-content" data-reveal>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>Contact Aureli</span>
          </div>
          <h1 className="hero-title">Questions before we map your GTM system?</h1>
          <p className="hero-subtitle">
            Use this page for general contact details. If you are ready to book
            the audit, use the dedicated booking page.
          </p>
          <div className="hero-cta">
            <Link to="/book" className="btn btn-primary">
              Book a GTM Audit
            </Link>
          </div>
        </div>
      </section>

      <main>
        <section className="section section--contact" id="contact">
          <div className="contact__content" data-reveal>
            <span className="contact__tag">Contact details</span>
            <h2 className="section__title">Reach the Aureli team.</h2>
            <p className="section__subtitle">
              For scoped outbound infrastructure work, the fastest path is the
              GTM audit. For anything else, use the channels below.
            </p>
          </div>

          <div className="contact__content" data-reveal>
            <ul className="contact__channels">
              {contactChannels.map(({ label, detail }) => (
                <li key={label}>
                  <div>
                    <span className="contact__channel-label">{label}</span>
                    <strong className="contact__channel-detail">{detail}</strong>
                  </div>
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary" to="/book">
              Book a GTM Audit
            </Link>
          </div>
        </section>

        <section className="section section--cases">
          <SectionHeader
            eyebrow="Booking"
            title="The audit scheduler lives on its own page."
            subtitle="This keeps general contact separate from the Cal.com booking flow."
          />
          <Link className="btn btn-ghost" to="/book">
            Go to booking page
          </Link>
        </section>
      </main>

      <FinalCTA />
    </>
  );
}
