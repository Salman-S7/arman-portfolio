import { SectionContainer, TextLink } from "@/components/ui";
import { homeContent, stillProjects } from "@/content";
import { ArtworkImage } from "./artwork-image";
import { CapabilityList } from "./capability-list";
import { HomeSectionHeading } from "./home-section-heading";

export function RodeSection() {
  const project = stillProjects[0];
  const [darkFull, grilleDetail, controlsCloseup, lightFull] = project.images;
  const { rode } = homeContent;

  return (
    <section
      aria-labelledby="rode-heading"
      className="home-rode home-project-section"
      data-accent={project.accent}
    >
      <SectionContainer>
        <HomeSectionHeading
          heading={rode.heading}
          headingId="rode-heading"
          index={rode.index}
          label={rode.label}
        />

        <div className="home-project-intro home-project-intro--rode">
          <div>
            <h3>
              {rode.displayTitle.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h3>
            <p>{project.description}</p>
          </div>
          <CapabilityList capabilities={project.capabilities} />
        </div>

        <div className="home-rode-gallery">
          <figure className="home-rode-dark">
            <ArtworkImage
              image={darkFull}
              sizes="(max-width: 768px) 100vw, 44vw"
            />
            <figcaption>{darkFull.role}</figcaption>
          </figure>
          <figure className="home-rode-detail">
            <ArtworkImage
              image={grilleDetail}
              sizes="(max-width: 768px) 72vw, 23vw"
            />
            <figcaption>{grilleDetail.role}</figcaption>
          </figure>
          <figure className="home-rode-controls">
            <ArtworkImage
              image={controlsCloseup}
              sizes="(max-width: 768px) 100vw, 55vw"
            />
            <figcaption>{controlsCloseup.role}</figcaption>
          </figure>
          <figure className="home-rode-light">
            <ArtworkImage
              image={lightFull}
              sizes="(max-width: 768px) 72vw, 28vw"
            />
            <figcaption>{lightFull.role}</figcaption>
          </figure>
        </div>

        <div className="home-section-cta">
          <TextLink href={`/work/${project.slug}`} prefetch={false}>
            {rode.cta}
          </TextLink>
        </div>
      </SectionContainer>
    </section>
  );
}
