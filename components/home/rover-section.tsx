import { SectionContainer, TextLink } from "@/components/ui";
import { homeContent, stillProjects } from "@/content";
import { ArtworkImage } from "./artwork-image";
import { CapabilityList } from "./capability-list";
import { HomeSectionHeading } from "./home-section-heading";

export function RoverSection() {
  const project = stillProjects[1];
  const { rover } = homeContent;

  return (
    <section
      aria-labelledby="rover-heading"
      className="home-rover home-project-section"
      data-accent={project.accent}
    >
      <SectionContainer>
        <HomeSectionHeading
          heading={rover.heading}
          headingId="rover-heading"
          index={rover.index}
          label={rover.label}
        />

        <div className="home-project-intro home-project-intro--rover">
          <div>
            <h3>
              {rover.displayTitle.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h3>
            <p>{project.description}</p>
          </div>
          <CapabilityList capabilities={project.capabilities} />
        </div>

        <div className="home-rover-sequence">
          {project.images.map((image, index) => (
            <figure
              className={`home-rover-frame home-rover-frame--${index + 1}`}
              key={image.src}
            >
              <ArtworkImage
                image={image}
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 76vw"
                    : "(max-width: 768px) 100vw, 48vw"
                }
              />
              <figcaption>
                <span>0{index + 1}</span>
                {image.role}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="home-section-cta">
          <TextLink href={`/work/${project.slug}`} prefetch={false}>
            {rover.cta}
          </TextLink>
        </div>
      </SectionContainer>
    </section>
  );
}
