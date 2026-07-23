import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArtworkImage } from "@/components/home/artwork-image";
import { GalleryTrigger } from "@/components/gallery";
import { PrimaryLink, SectionContainer, SectionLabel } from "@/components/ui";
import { projectPageContent } from "@/content";
import type { ImageAsset } from "@/types";

type ProjectHeroProps = {
  label: string;
  heading: readonly string[];
  subtitle: string;
  image: ImageAsset;
  accent: string;
  note?: string;
  galleryIndex?: number;
  expandLabel?: string;
};

export function ProjectHero({
  label,
  heading,
  subtitle,
  image,
  accent,
  note,
  galleryIndex,
  expandLabel,
}: ProjectHeroProps) {
  const artwork = <ArtworkImage image={image} preload sizes="100vw" />;

  return (
    <header className="case-hero" data-accent={accent}>
      <SectionContainer>
        <SectionLabel>{label}</SectionLabel>
        <h1>
          {heading.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <div className="case-hero-meta">
          <p>{subtitle}</p>
          {note ? <p>{note}</p> : null}
        </div>
        <figure className="case-hero-media">
          {galleryIndex !== undefined && expandLabel ? (
            <GalleryTrigger index={galleryIndex} label={expandLabel}>
              {artwork}
            </GalleryTrigger>
          ) : (
            artwork
          )}
        </figure>
      </SectionContainer>
    </header>
  );
}

type ProjectIntroProps = {
  description: string;
  capabilities: readonly string[];
};

export function ProjectIntro({
  description,
  capabilities,
}: ProjectIntroProps) {
  return (
    <section aria-labelledby="project-intro-heading" className="case-intro">
      <SectionContainer className="case-intro-grid">
        <h2 id="project-intro-heading">The study</h2>
        <p className="case-intro-description">{description}</p>
        <div className="case-intro-capabilities">
          <p>{projectPageContent.capabilitiesLabel}</p>
          <ul>
            {capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </div>
      </SectionContainer>
    </section>
  );
}

type ProjectFigureProps = {
  image: ImageAsset;
  label?: string;
  className?: string;
  sizes?: string;
  galleryIndex?: number;
  expandLabel?: string;
};

export function ProjectFigure({
  image,
  label,
  className = "",
  sizes = "100vw",
  galleryIndex,
  expandLabel,
}: ProjectFigureProps) {
  const artwork = <ArtworkImage image={image} sizes={sizes} />;

  return (
    <figure className={className}>
      {galleryIndex !== undefined && expandLabel ? (
        <GalleryTrigger index={galleryIndex} label={expandLabel}>
          {artwork}
        </GalleryTrigger>
      ) : (
        artwork
      )}
      {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}

type ProjectNavigationProps = {
  previous: { slug: string; title: string };
  next: { slug: string; title: string };
};

export function ProjectNavigation({
  previous,
  next,
}: ProjectNavigationProps) {
  return (
    <nav aria-label="Project navigation" className="case-navigation">
      <Link href={`/work/${previous.slug}`} prefetch={false}>
        <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.5} />
        <span>
          <small>{projectPageContent.previousLabel}</small>
          {previous.title}
        </span>
      </Link>
      <Link className="case-navigation-return" href="/work">
        {projectPageContent.returnLabel}
      </Link>
      <Link href={`/work/${next.slug}`} prefetch={false}>
        <span>
          <small>{projectPageContent.nextLabel}</small>
          {next.title}
        </span>
        <ArrowRight aria-hidden="true" size={18} strokeWidth={1.5} />
      </Link>
    </nav>
  );
}

export function ProjectContactCta() {
  return (
    <section className="case-contact" data-accent="gold">
      <SectionContainer>
        <SectionLabel>{projectPageContent.contact.label}</SectionLabel>
        <div className="case-contact-grid">
          <h2>
            {projectPageContent.contact.heading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <div>
            <p>{projectPageContent.contact.description}</p>
            <PrimaryLink href="/contact">
              {projectPageContent.contact.cta}
            </PrimaryLink>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
