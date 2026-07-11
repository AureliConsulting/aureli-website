import { processSteps } from "../data/services";

export function ProcessTimeline() {
  return (
    <div className="timeline timeline--vertical" data-animate-timeline>
      {processSteps.map(({ id, label, detail, image, imageAlt }) => (
        <div className="timeline__step" data-animate-node data-reveal key={id}>
          <span className="timeline__id">{id}</span>
          <div className="timeline__content">
            <h3>{label}</h3>
            <p>{detail}</p>
          </div>
          <figure className="timeline__mockup">
            <img src={image} alt={imageAlt} loading="lazy" />
            <figcaption>System view {id}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  );
}
