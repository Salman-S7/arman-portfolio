"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { ArtworkImage } from "@/components/home/artwork-image";
import { YouTubeThumbnail } from "@/components/media";
import {
  motionCategories,
  stillProjects,
  workArchiveContent,
} from "@/content";
import type { MotionCategory, StillProject, WorkFilter } from "@/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

function matchesStillFilter(project: StillProject, filter: WorkFilter) {
  if (filter === "all") return true;
  if (filter === "product") {
    return project.slug === "rode-microphone" || project.slug === "autonomous-rover";
  }
  if (filter === "architecture") {
    return (
      project.slug === "interior-visualization" ||
      project.slug === "exterior-visualization"
    );
  }
  return false;
}

function matchesMotionFilter(category: MotionCategory, filter: WorkFilter) {
  if (filter === "all" || filter === "motion") return true;
  if (filter === "product") return category.slug === "product-animation";
  if (filter === "cgi") return category.slug === "cgi";
  if (filter === "architecture") {
    return category.slug === "architectural-animation";
  }
  if (filter === "environment") return category.slug === "environment";
  return false;
}

export function WorkArchive() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const reducedMotion = useReducedMotion();
  const resultsRef = useRef<HTMLDivElement>(null);
  const previousFilterRef = useRef<WorkFilter>(filter);
  const visibleStills = stillProjects.filter((project) =>
    matchesStillFilter(project, filter),
  );
  const visibleMotion = motionCategories.filter((category) =>
    matchesMotionFilter(category, filter),
  );

  useGSAP(
    () => {
      if (previousFilterRef.current === filter) {
        return;
      }
      previousFilterRef.current = filter;
      if (reducedMotion) {
        return;
      }
      gsap.fromTo(
        ".work-still-card, .work-motion-card",
        { autoAlpha: 0.45, y: 10 },
        {
          autoAlpha: 1,
          duration: 0.32,
          ease: "power2.out",
          stagger: 0.035,
          y: 0,
          clearProps: "opacity,visibility,transform",
        },
      );
    },
    {
      dependencies: [filter, reducedMotion],
      revertOnUpdate: true,
      scope: resultsRef,
    },
  );

  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter work">
        {workArchiveContent.filters.map((item) => (
          <button
            aria-pressed={filter === item.value}
            key={item.value}
            onClick={() => setFilter(item.value)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="visually-hidden">
        Showing {visibleStills.length} still projects and {visibleMotion.length}{" "}
        motion categories.
      </div>

      <div className="work-filter-results" ref={resultsRef}>
        {visibleStills.length ? (
          <section aria-labelledby="stills-heading" className="work-group">
          <header className="work-group-heading">
            <p>01</p>
            <h2 id="stills-heading">{workArchiveContent.groups.stills}</h2>
            <span>{visibleStills.length} projects</span>
          </header>
          <div className="work-still-grid">
            {visibleStills.map((project, index) => (
              <article
                className={`work-still-card work-still-card--${index + 1}`}
                data-accent={project.accent}
                key={project.slug}
              >
                <Link
                  className="work-card-media"
                  href={`/work/${project.slug}`}
                  prefetch={false}
                >
                  <ArtworkImage
                    image={project.cover}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Link>
                <div className="work-card-copy">
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                  <strong>{project.subtitle}</strong>
                  <span>{project.capabilities.slice(0, 3).join(" · ")}</span>
                  <Link href={`/work/${project.slug}`} prefetch={false}>
                    {workArchiveContent.stillCta}
                    <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          </section>
        ) : null}

        {visibleMotion.length ? (
          <section aria-labelledby="motion-archive-heading" className="work-group">
          <header className="work-group-heading">
            <p>02</p>
            <h2 id="motion-archive-heading">
              {workArchiveContent.groups.motion}
            </h2>
            <span>{visibleMotion.length} categories</span>
          </header>
          <div className="work-motion-grid">
            {visibleMotion.map((category, index) => (
              <article
                className={`work-motion-card work-motion-card--${index + 1}`}
                data-accent={category.accent}
                key={category.slug}
              >
                <Link
                  className="work-card-media"
                  href={`/work/${category.slug}`}
                  prefetch={false}
                >
                  <YouTubeThumbnail
                    sizes="(max-width: 768px) 100vw, 50vw"
                    title={category.videos[0].title}
                    youtubeId={category.videos[0].youtubeId}
                  />
                </Link>
                <div className="work-card-copy">
                  <p>
                    {category.videos.length}{" "}
                    {category.videos.length === 1 ? "video" : "videos"}
                  </p>
                  <h3>{category.title}</h3>
                  <span>{category.description}</span>
                  <Link href={`/work/${category.slug}`} prefetch={false}>
                    {workArchiveContent.motionCta}
                    <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
