import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArtworkImage } from "@/components/home/artwork-image";
import { ProjectContactCta } from "@/components/work/project-structure";
import { SectionContainer, SectionLabel } from "@/components/ui";
import {
  processContent,
  processStages,
  software,
  stillProjects,
} from "@/content";

export const metadata: Metadata = {
  title: { absolute: "3D Production Process — Arman Shaikh" },
  description: processContent.introduction,
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <main className="process-route">
      <header className="route-hero process-route-hero">
        <SectionContainer>
          <SectionLabel>{processContent.label}</SectionLabel>
          <div className="route-hero-grid">
            <h1>
              {processContent.heading.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{processContent.introduction}</p>
          </div>
        </SectionContainer>
      </header>

      <section aria-labelledby="pipeline-overview-heading" className="process-overview">
        <SectionContainer>
          <h2 id="pipeline-overview-heading">
            {processContent.overviewHeading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p>{processContent.overviewCopy}</p>
        </SectionContainer>
      </section>

      <div className="process-stages">
        {processStages.map((stage) => (
          <section aria-labelledby={`stage-${stage.index}`} key={stage.index}>
            <SectionContainer className="process-stage-grid">
              <p>{stage.index} / 07</p>
              <div>
                <h2 id={`stage-${stage.index}`}>{stage.title}</h2>
                <p>{stage.description}</p>
              </div>
              <figure>
                <ArtworkImage image={stage.image} sizes="50vw" />
              </figure>
            </SectionContainer>
          </section>
        ))}
      </div>

      <section aria-labelledby="process-related-heading" className="process-related">
        <SectionContainer>
          <SectionLabel>{processContent.relatedLabel}</SectionLabel>
          <h2 id="process-related-heading">
            {processContent.relatedHeading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <div>
            {[stillProjects[0], stillProjects[1], stillProjects[2]].map(
              (project) => (
                <article key={project.slug}>
                  <Link href={`/work/${project.slug}`} prefetch={false}>
                    <ArtworkImage image={project.cover} sizes="33vw" />
                  </Link>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                  <Link href={`/work/${project.slug}`} prefetch={false}>
                    {project.subtitle}
                    <ArrowRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.5}
                    />
                  </Link>
                </article>
              ),
            )}
          </div>
        </SectionContainer>
      </section>

      <section aria-labelledby="process-software-heading" className="process-software">
        <SectionContainer>
          <SectionLabel>{processContent.softwareLabel}</SectionLabel>
          <h2 id="process-software-heading">
            {processContent.softwareHeading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <ol>
            {software.map((tool, index) => (
              <li key={tool}>
                <span>0{index + 1}</span>
                {tool}
              </li>
            ))}
          </ol>
        </SectionContainer>
      </section>
      <ProjectContactCta />
    </main>
  );
}
