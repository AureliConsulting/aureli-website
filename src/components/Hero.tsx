// import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

// const heroPipeline = ["Source", "Enrich", "Send", "Reply", "Book", "CRM"];

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-gradient" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-content" data-reveal>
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
          <Link to="/book" className="btn btn-primary">
            Book a GTM Audit
          </Link>
          <Link to="/#case-studies" className="btn btn-ghost btn-ghost--light">
            View Case Studies
          </Link>
        </div>
      </div>
      {/* <div className="hero-pipeline" data-animate-flow aria-hidden="true">
        <div className="hero-pipeline__line" />
        {heroPipeline.map((step, index) => (
          <div
            className="hero-pipeline__node"
            style={{ "--flow-index": index } as CSSProperties}
            key={step}
          >
            <span className="hero-pipeline__dot" />
            <span>{step}</span>
          </div>
        ))}
      </div> */}
      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-line" />
      </div>
    </section>
  );
}
