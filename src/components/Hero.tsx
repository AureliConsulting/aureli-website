import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-gradient" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-content" data-reveal>
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          <span>Outbound infrastructure for B2B teams</span>
        </div>
        <h1 className="hero-title">
          We build outbound systems that turn prospecting into predictable
          pipeline.
        </h1>
        <p className="hero-subtitle">
          Cold email, LinkedIn outreach, lead sourcing, enrichment, CRM
          automation, and appointment-setting systems connected into one GTM
          engine.
        </p>
        <div className="hero-cta">
          <Link to="/contact" className="btn btn-primary">
            Book a GTM Audit
          </Link>
          <Link to="/#systems" className="btn btn-ghost btn-ghost--light">
            View Systems
          </Link>
        </div>
      </div>
      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-line" />
      </div>
    </section>
  );
}
