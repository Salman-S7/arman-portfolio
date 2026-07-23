import { SectionContainer, ExternalLink, PrimaryLink } from "@/components/ui";
import { artistProfile, homeContent } from "@/content";
import { ArtworkImage } from "./artwork-image";
import { HomeSectionHeading } from "./home-section-heading";

export function AboutPreview() {
  const { about } = homeContent;

  return (
    <section
      aria-labelledby="about-preview-heading"
      className="home-about home-section"
    >
      <SectionContainer className="home-about-layout">
        <figure className="home-about-portrait">
          <ArtworkImage
            image={artistProfile.portrait}
            sizes="(max-width: 768px) 100vw, 48vw"
          />
        </figure>
        <div className="home-about-copy">
          <HomeSectionHeading
            heading={about.heading}
            headingId="about-preview-heading"
          />
          <div className="home-about-body">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="home-about-actions">
            <PrimaryLink href="/about">{about.primaryCta}</PrimaryLink>
            <ExternalLink href={artistProfile.artstation}>
              {about.secondaryCta}
            </ExternalLink>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
