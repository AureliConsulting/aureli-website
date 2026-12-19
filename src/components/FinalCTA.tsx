import { Link } from "react-router-dom";

export function FinalCTA() {
  return (
    <section className="final-cta" id="final-cta" data-reveal>
      <div className="final-cta__glow" aria-hidden="true" />
      <div className="final-cta__inner">
        <h2 className="final-cta__title">
          You are one system away from <em>predictable pipeline.</em>
        </h2>
        <p className="final-cta__subtitle">
          Book a GTM audit and we will map the outbound infrastructure your team
          needs to source, enrich, contact, follow up, and book qualified
          prospects.
        </p>
        <div className="hero-cta">
          <Link to="/book" className="btn btn-primary btn-lg">
            Book GTM Audit
          </Link>
          <Link to="/services" className="btn btn-ghost">
            View Systems
          </Link>
        </div>
      </div>
    </section>
  );
}
