import { useState } from "react";
import { processSteps } from "../data/services";

export function ProcessTimeline() {
  const [selectedId, setSelectedId] = useState(processSteps[0].id);

  return (
    <ol className="process-steps">
      {processSteps.map(({ id, label, detail, image, imageAlt }) => (
        <li className="process-step" key={id} data-selected={selectedId === id}>
          <div className="process-step__copy">
            <span className="process-step__number" aria-hidden="true">{id}</span>
            <div>
              <h3>{label}</h3>
              <p>{detail}</p>
            </div>
            <button
              type="button"
              aria-label={`Show ${label} preview`}
              aria-pressed={selectedId === id}
              onClick={() => setSelectedId(id)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M4 12h16m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <img className="process-step__preview" src={image} alt={imageAlt} width={1448} height={1086} loading="lazy" />
        </li>
      ))}
    </ol>
  );
}
