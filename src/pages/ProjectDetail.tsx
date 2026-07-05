import { Link, useParams } from "react-router-dom";
import { workflows } from "../data/workflows";
import { getStatusLabel, getTechClass } from "../utils/workflow";

export function ProjectDetail() {
  const { projectId } = useParams();
  const workflow = workflows.find((item) => item.id === projectId);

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
    </main>
  );
}
