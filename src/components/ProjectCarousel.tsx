import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { WorkflowItem } from "../data/types";

interface ProjectCarouselProps {
  workflows: WorkflowItem[];
}

export function ProjectCarousel({ workflows }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimer = useRef<number | null>(null);

  const clearResumeTimer = () => {
    if (resumeTimer.current !== null) {
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = null;
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || isPaused || workflows.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % workflows.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [isPaused, workflows.length]);

  useEffect(() => clearResumeTimer, []);

  const pauseForHover = (workflowId: string) => {
    clearResumeTimer();
    setHoveredId(workflowId);
    setIsPaused(true);
  };

  const resumeAfterHover = () => {
    setHoveredId(null);
    clearResumeTimer();
    resumeTimer.current = window.setTimeout(() => {
      setIsPaused(false);
      resumeTimer.current = null;
    }, 2600);
  };

  const shift = (direction: -1 | 1) => {
    clearResumeTimer();
    setIsPaused(true);
    setActiveIndex((index) => (index + direction + workflows.length) % workflows.length);
    resumeTimer.current = window.setTimeout(() => {
      setIsPaused(false);
      resumeTimer.current = null;
    }, 3200);
  };

  return (
    <div
      className="project-carousel"
      style={{ "--active-index": activeIndex } as CSSProperties}
      data-reveal
    >
      <div className="project-carousel__topline">
        <p>{workflows.length}+ systems ready to inspect</p>
        <div className="project-carousel__controls" aria-label="Project carousel controls">
          <button type="button" onClick={() => shift(-1)} aria-label="Previous project">
            <span aria-hidden="true">{"<"}</span>
          </button>
          <button type="button" onClick={() => shift(1)} aria-label="Next project">
            <span aria-hidden="true">{">"}</span>
          </button>
        </div>
      </div>

      <div className="project-carousel__viewport">
        <div className="project-carousel__track">
          {workflows.map((workflow, index) => (
            <Link
              className={`project-tile project-tile--tone-${index % 6}${
                hoveredId === workflow.id ? " is-hovered" : ""
              }`}
              to={`/projects/${workflow.id}`}
              key={workflow.id}
              onMouseEnter={() => pauseForHover(workflow.id)}
              onMouseLeave={resumeAfterHover}
              onFocus={() => pauseForHover(workflow.id)}
              onBlur={resumeAfterHover}
            >
              <span className="project-tile__category">{workflow.category}</span>
              <h3>{workflow.title}</h3>
              <p>{workflow.shortDesc}</p>
              <div className="project-tile__meta">
                {workflow.toolsUsed.slice(0, 3).map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <span className="project-tile__cta">Open project</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
