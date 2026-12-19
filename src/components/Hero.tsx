import { Link } from "react-router-dom";
import { InlineVideo } from "./InlineVideo";

const heroVideo = `${import.meta.env.BASE_URL}media/aureli-outbound-walkthrough.mp4`;
const heroPoster = `${import.meta.env.BASE_URL}media/aureli-outbound-poster.webp`;

export function Hero() {
  return (
    <section className="home-video-about-flow" id="hero">
      <div className="home-video-section">
        <div className="home-video-stage">
          <div className="home-video-card">
            <InlineVideo
              src={heroVideo}
              poster={heroPoster}
              width={1340}
              height={720}
              aria-label="Why cold outbound fails and how Aureli builds a customer acquisition system"
            />
          </div>

          <div className="home-video-summary">
            <h1>
              We build the sales engine, you <span>close the deals.</span>
            </h1>
            <p>
              Ten meetings in 90 days or we waive our management fee until we
              deliver.
            </p>
            <div className="hero-cta">
              <Link to="/book" className="btn btn-primary">
                Book a GTM Audit
              </Link>
              <Link
                to="/#case-studies"
                className="btn btn-ghost btn-ghost--light"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
