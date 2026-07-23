import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArtworkImage } from "@/components/home/artwork-image";
import { VideoDialog } from "@/components/media";
import { ProjectContactCta } from "@/components/work/project-structure";
import { SectionContainer, SectionLabel } from "@/components/ui";
import {
  aboutPageContent,
  artistProfile,
  capabilityGroups,
  experience,
  homeContent,
  software,
  workArchiveContent,
} from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About Arman Shaikh — 3D Artist & Generalist",
  description: artistProfile.biography[1],
  path: "/about",
  image: artistProfile.portrait.src,
  imageAlt: artistProfile.portrait.alt,
});

export default function AboutPage() {
  return (
    <main className="about-route">
      <header className="about-route-hero">
        <SectionContainer>
          <SectionLabel>{aboutPageContent.label}</SectionLabel>
          <h1>
            {aboutPageContent.heading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <figure>
            <ArtworkImage image={artistProfile.portrait} preload sizes="100vw" />
          </figure>
          <div className="about-route-identity">
            <strong>{artistProfile.name}</strong>
            <span>{artistProfile.title}</span>
            <span>{artistProfile.location}</span>
          </div>
        </SectionContainer>
      </header>

      <section aria-labelledby="about-biography-heading" className="about-biography">
        <SectionContainer className="about-biography-grid">
          <h2 id="about-biography-heading">{aboutPageContent.biographyLabel}</h2>
          <div>
            {artistProfile.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SectionContainer>
      </section>

      <section aria-labelledby="about-facts-heading" className="about-facts">
        <SectionContainer>
          <h2 id="about-facts-heading">{aboutPageContent.factsLabel}</h2>
          <dl>
            {aboutPageContent.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </SectionContainer>
      </section>

      <section className="about-tools">
        <SectionContainer className="about-tools-grid">
          <div>
            <h2>{aboutPageContent.softwareLabel}</h2>
            <ol>
              {software.map((tool, index) => (
                <li key={tool}>
                  <span>0{index + 1}</span>
                  {tool}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>{aboutPageContent.skillsLabel}</h2>
            {capabilityGroups.map((group) => (
              <article key={group.id}>
                <h3>{group.title}</h3>
                <ul>
                  {group.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </SectionContainer>
      </section>

      <section aria-labelledby="about-journey-heading" className="about-journey">
        <SectionContainer>
          <SectionLabel>{aboutPageContent.journeyLabel}</SectionLabel>
          <h2 id="about-journey-heading">
            {aboutPageContent.journeyHeading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <ol>
            {experience.map((entry, index) => (
              <li
                data-current={"isCurrent" in entry && entry.isCurrent}
                key={entry.id}
              >
                <span>0{index + 1}</span>
                <div>
                  {"organization" in entry ? <p>{entry.organization}</p> : null}
                  <h3>{entry.role}</h3>
                  <time>{entry.period}</time>
                </div>
                <div>
                  {entry.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </SectionContainer>
      </section>

      <section aria-labelledby="about-showreel-heading" className="about-showreel">
        <SectionContainer>
          <SectionLabel>{aboutPageContent.showreelLabel}</SectionLabel>
          <h2 id="about-showreel-heading">
            {aboutPageContent.showreelHeading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <VideoDialog
            playLabel={homeContent.showreel.playLabel}
            sizes="100vw"
            title={homeContent.showreel.dialogTitle}
            variant="featured"
            youtubeId={artistProfile.showreelYoutubeId}
          />
        </SectionContainer>
      </section>

      <section aria-labelledby="about-selected-heading" className="about-selected">
        <SectionContainer>
          <SectionLabel>{aboutPageContent.selectedLabel}</SectionLabel>
          <h2 id="about-selected-heading">
            {aboutPageContent.selectedHeading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <div>
            {aboutPageContent.selectedProjects.map((project) => (
              <article key={project.slug}>
                <Link href={`/work/${project.slug}`} prefetch={false}>
                  <ArtworkImage
                    image={project.cover}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Link>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <Link href={`/work/${project.slug}`} prefetch={false}>
                  {workArchiveContent.stillCta}
                  <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
                </Link>
              </article>
            ))}
          </div>
        </SectionContainer>
      </section>
      <ProjectContactCta />
    </main>
  );
}
