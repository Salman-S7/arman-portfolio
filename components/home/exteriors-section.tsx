import { SectionContainer, TextLink } from "@/components/ui";
import { homeContent, stillProjects } from "@/content";
import { ArtworkImage } from "./artwork-image";
import { CapabilityList } from "./capability-list";
import { HomeSectionHeading } from "./home-section-heading";

export function ExteriorsSection() {
  const project = stillProjects[3];
  const { exteriors } = homeContent;
  const [villaDay, villaNight, mountain, entrance, timber, corporate] =
    project.images;

  return (
    <section
      aria-labelledby="exteriors-heading"
      className="home-exteriors home-project-section"
      data-accent={project.accent}
    >
      <SectionContainer>
        <HomeSectionHeading
          heading={exteriors.heading}
          headingId="exteriors-heading"
          index={exteriors.index}
          label={exteriors.label}
        />

        <div className="home-project-intro home-project-intro--exterior">
          <div>
            <h3>{exteriors.displayTitle}</h3>
            <p>{project.description}</p>
          </div>
          <CapabilityList capabilities={project.capabilities} />
        </div>

        <div className="home-exterior-gallery">
          <div className="home-villa-pair">
            <figure>
              <ArtworkImage
                image={villaDay}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <figcaption>{villaDay.role}</figcaption>
            </figure>
            <figure>
              <ArtworkImage
                image={villaNight}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <figcaption>{villaNight.role}</figcaption>
            </figure>
          </div>

          <figure className="home-exterior-mountain">
            <ArtworkImage image={mountain} sizes="100vw" />
            <figcaption>{mountain.role}</figcaption>
          </figure>

          <div className="home-exterior-context">
            {[entrance, timber, corporate].map((image) => (
              <figure key={image.src}>
                <ArtworkImage
                  image={image}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <figcaption>{image.role}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="home-section-cta">
          <TextLink href={`/work/${project.slug}`} prefetch={false}>
            {exteriors.cta}
          </TextLink>
        </div>
      </SectionContainer>
    </section>
  );
}
