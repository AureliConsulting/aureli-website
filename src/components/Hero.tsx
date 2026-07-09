import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="home-video-about-flow" id="hero">
      <div className="home-video-section">
        <div className="home-video-stage">
          <div
            className="home-video-card"
            aria-label="Aureli outbound system walkthrough video"
          >
            <div className="home-video-card__screen">
              <img
                className="home-video-card__poster"
                src="/images/aureli-video-placeholder.png"
                alt="Aureli outbound workflow dashboard video placeholder"
              />

              <span
                className="home-video-card__play"
                aria-hidden="true"
              >
                <span />
              </span>

              <div className="home-video-card__controls" aria-hidden="true">
                <span>0:00</span>
                <i>
                  <span />
                </i>
                <span>1:52</span>
              </div>
            </div>
          </div>

          <div className="home-video-summary">
            <h1>
              We build outbound systems that turn prospecting into{" "}
              <span>predictable pipeline.</span>
            </h1>
            <p>
              Cold email, lead sourcing, enrichment, CRM automation, and
              appointment setting connected into one GTM engine.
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
        </div>
      </div>
    </section>
  );
}
