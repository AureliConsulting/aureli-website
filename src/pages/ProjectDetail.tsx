import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { workflows } from "../data/workflows";
import { getStatusLabel, getTechClass } from "../utils/workflow";

export function ProjectDetail() {
  const { projectId } = useParams();
  const workflow = workflows.find((item) => item.id === projectId);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!expandedImage) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpandedImage(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [expandedImage]);

  if (!workflow) {
    return (
      <main className="project-detail project-detail--missing">
        <section className="project-detail__hero">
          <h1>That project page does not exist.</h1>
          <Link className="btn btn-primary" to="/#case-studies">
            Back to projects
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="project-detail" data-animate-detail>
      <section className="project-detail__hero" data-animate-detail-block>
        <Link className="project-detail__back" to="/#case-studies">
          Back to projects
        </Link>
        <h1>{workflow.title}</h1>
        <p>{workflow.longDesc}</p>
        <div className="project-detail__meta">
          <span>{getStatusLabel(workflow.status)}</span>
          <span>{workflow.triggerType}</span>
          <span>{workflow.stepsCount} steps</span>
          <span>{workflow.complexity}% complexity</span>
        </div>
      </section>

      <section className="project-detail__grid" data-animate-stagger>
        <article data-animate-card>
          <span>Problem</span>
          <p>{workflow.problem}</p>
        </article>
        <article data-animate-card>
          <span>System built</span>
          <p>{workflow.systemBuilt}</p>
        </article>
        <article data-animate-card>
          <span>Outcome</span>
          <p>{workflow.outcome}</p>
        </article>
      </section>

      {workflow.images && workflow.images.length > 0 && (
        <section className="project-detail__gallery" data-animate-stagger>
          <div className="project-detail__gallery-heading">
            <span>System evidence</span>
            <h2>Inside the build</h2>
          </div>
          <div className="project-detail__gallery-grid">
            {workflow.images.map((image, index) => (
              <button
                type="button"
                onClick={() => setExpandedImage(image)}
                aria-label={`Expand ${workflow.title} system screenshot ${index + 1}`}
                key={image}
              >
                <img
                  src={image}
                  alt={`${workflow.title} system screenshot ${index + 1}`}
                  loading="lazy"
                />
                <span>Expand view</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="project-detail__flow" data-animate-stagger aria-label="Project workflow">
        {workflow.nodes.map((node, index) => (
          <div
            className={`project-detail__node project-detail__node--${node.type}`}
            data-animate-node
            key={`${node.label}-${index}`}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{node.label}</strong>
          </div>
        ))}
      </section>

      <section className="project-detail__tools" data-animate-stagger>
        <h2>Tools used</h2>
        <div>
          {workflow.toolsUsed.map((tool) => (
            <span className={`tech-badge ${getTechClass(tool)}`} data-animate-node key={tool}>
              {tool}
            </span>
          ))}
        </div>
      </section>

      {expandedImage && (
        <div
          className="project-detail__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${workflow.title} expanded system screenshot`}
          onClick={() => setExpandedImage(null)}
        >
          <button
            type="button"
            onClick={() => setExpandedImage(null)}
            aria-label="Close expanded screenshot"
          >
            Close
          </button>
          <img
            src={expandedImage}
            alt={`${workflow.title} expanded system screenshot`}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
