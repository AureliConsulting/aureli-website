import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { WorkflowItem } from "../data/types";

interface ProjectCarouselProps {
  workflows: WorkflowItem[];
}

const AUTO_SCROLL_SPEED = 24;
const STEP_SCROLL_SPEED = 1100;
const RESUME_AFTER_INTERACTION_MS = 1800;

export function ProjectCarousel({ workflows }: ProjectCarouselProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstGroupRef = useRef<HTMLDivElement | null>(null);
  const resumeTimer = useRef<number | null>(null);
  const animationFrame = useRef<number | null>(null);
  const lastFrameTime = useRef<number | null>(null);
  const groupWidth = useRef(0);
  const scrollOffset = useRef(0);
  const targetOffset = useRef<number | null>(null);
  const isPaused = useRef(false);
  const prefersReducedMotion = useRef(false);
  const shouldLoop = workflows.length > 1;
  const carouselLoops = shouldLoop ? [0, 1, 2] : [1];

  const clearResumeTimer = () => {
    if (resumeTimer.current !== null) {
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = null;
    }
  };

  const normalizeOffset = (value: number) => {
    const width = groupWidth.current;
    if (!width) return value;

    while (value >= width * 2) value -= width;
    while (value < width) value += width;

    return value;
  };

  const applyTrackOffset = (value: number) => {
    if (!trackRef.current) return;
    trackRef.current.style.transform = `translate3d(${-value}px, 0, 0)`;
  };

  const measureCarousel = () => {
    if (!shouldLoop || !firstGroupRef.current) {
      groupWidth.current = 0;
      scrollOffset.current = 0;
      applyTrackOffset(0);
      return;
    }

    const width = firstGroupRef.current.getBoundingClientRect().width;
    groupWidth.current = width;
    scrollOffset.current = width;
    targetOffset.current = null;
    applyTrackOffset(width);
  };

  useLayoutEffect(() => {
    measureCarousel();
  }, [shouldLoop, workflows.length]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => {
      prefersReducedMotion.current = motionQuery.matches;
    };

    syncMotionPreference();
    motionQuery.addEventListener("change", syncMotionPreference);
    window.addEventListener("resize", measureCarousel);

    return () => {
      motionQuery.removeEventListener("change", syncMotionPreference);
      window.removeEventListener("resize", measureCarousel);
    };
  }, [shouldLoop, workflows.length]);

  useEffect(() => {
    if (!shouldLoop) return;

    const tick = (time: number) => {
      if (lastFrameTime.current === null) {
        lastFrameTime.current = time;
      }

      const deltaSeconds = (time - lastFrameTime.current) / 1000;
      lastFrameTime.current = time;

      if (!isPaused.current && !prefersReducedMotion.current && groupWidth.current) {
        const target = targetOffset.current;

        if (target !== null) {
          const distance = target - scrollOffset.current;
          const step = Math.sign(distance) * Math.min(Math.abs(distance), STEP_SCROLL_SPEED * deltaSeconds);

          scrollOffset.current += step;

          if (Math.abs(target - scrollOffset.current) < 0.5) {
            scrollOffset.current = normalizeOffset(target);
            targetOffset.current = null;
          }
        } else {
          scrollOffset.current = normalizeOffset(scrollOffset.current + AUTO_SCROLL_SPEED * deltaSeconds);
        }

        applyTrackOffset(scrollOffset.current);
      }

      animationFrame.current = window.requestAnimationFrame(tick);
    };

    animationFrame.current = window.requestAnimationFrame(tick);

    return () => {
      if (animationFrame.current !== null) {
        window.cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
      lastFrameTime.current = null;
    };
  }, [shouldLoop, workflows.length]);

  useEffect(() => clearResumeTimer, []);

  const pauseForHover = (workflowId: string) => {
    clearResumeTimer();
    setHoveredId(workflowId);
    isPaused.current = true;
  };

  const resumeAfterHover = () => {
    setHoveredId(null);
    clearResumeTimer();
    resumeTimer.current = window.setTimeout(() => {
      isPaused.current = false;
      resumeTimer.current = null;
    }, 2800);
  };

  const getStepSize = () => {
    const firstTile = firstGroupRef.current?.querySelector<HTMLElement>(".project-tile");
    const secondTile = firstTile?.nextElementSibling as HTMLElement | null;

    if (firstTile && secondTile) {
      return secondTile.offsetLeft - firstTile.offsetLeft;
    }

    return firstTile?.getBoundingClientRect().width ?? 0;
  };

  const stepCarousel = (direction: -1 | 1) => {
    if (!shouldLoop) return;

    clearResumeTimer();
    const stepSize = getStepSize();
    if (!stepSize) return;

    if (prefersReducedMotion.current) {
      scrollOffset.current = normalizeOffset(scrollOffset.current + direction * stepSize);
      applyTrackOffset(scrollOffset.current);
      return;
    }

    isPaused.current = false;
    targetOffset.current = scrollOffset.current + direction * stepSize;
    resumeTimer.current = window.setTimeout(() => {
      targetOffset.current = null;
      resumeTimer.current = null;
    }, RESUME_AFTER_INTERACTION_MS);
  };

  return (
    <div className="project-carousel" data-reveal>
      <div className="project-carousel__topline">
        <p>{workflows.length}+ systems ready to inspect</p>
        <div className="project-carousel__controls" aria-label="Project carousel controls">
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            aria-label="Previous project"
          >
            <span aria-hidden="true">{"<"}</span>
          </button>
          <button
            type="button"
            onClick={() => stepCarousel(1)}
            aria-label="Next project"
          >
            <span aria-hidden="true">{">"}</span>
          </button>
        </div>
      </div>

      <div className="project-carousel__viewport">
        <div
          className={`project-carousel__track${shouldLoop ? "" : " is-static"}`}
          ref={trackRef}
        >
          {carouselLoops.map((loopIndex) => (
            <div
              className="project-carousel__group"
              key={loopIndex}
              ref={loopIndex === 0 ? firstGroupRef : undefined}
              aria-hidden={loopIndex !== 1}
            >
              {workflows.map((workflow, index) => (
                <Link
                  className={`project-tile project-tile--tone-${index % 6}${
                    hoveredId === workflow.id ? " is-hovered" : ""
                  }`}
                  to={`/projects/${workflow.id}`}
                  key={`${workflow.id}-${loopIndex}`}
                  tabIndex={loopIndex !== 1 ? -1 : undefined}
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
          ))}
        </div>
      </div>
    </div>
  );
}
