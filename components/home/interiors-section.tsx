import { SectionContainer, TextLink } from "@/components/ui";
import { homeContent, stillProjects } from "@/content";
import { ArtworkImage } from "./artwork-image";
import { HomeSectionHeading } from "./home-section-heading";

export function InteriorsSection() {
  const project = stillProjects[2];
  const { interiors } = homeContent;
  const [
    rusticSunlit,
    rusticEvening,
    bedroomWide,
    bedroomDetail,
    bedroomWarm,
    livingRoom,
  ] = project.images;

  return (
    <section
      aria-labelledby="interiors-heading"
      className="home-interiors home-project-section"
      data-accent={project.accent}
    >
      <SectionContainer>
        <HomeSectionHeading
          heading={interiors.heading}
          headingId="interiors-heading"
          index={interiors.index}
          label={interiors.label}
        />

        <div className="home-collection-intro">
          <h3>{interiors.displayTitle}</h3>
          <p>{project.description}</p>
        </div>

        <div className="home-interior-chapters">
          <article className="home-interior-chapter home-interior-rustic">
            <div className="home-chapter-heading">
              <p>01</p>
              <div>
                <h4>{interiors.chapters[0].title}</h4>
                <p>{interiors.chapters[0].focus}</p>
              </div>
            </div>
            <div className="home-interior-rustic-grid">
              <ArtworkImage
                image={rusticSunlit}
                sizes="(max-width: 768px) 100vw, 62vw"
              />
              <ArtworkImage
                image={rusticEvening}
                sizes="(max-width: 768px) 100vw, 35vw"
              />
            </div>
          </article>

          <article className="home-interior-chapter home-interior-bedroom">
            <div className="home-chapter-heading">
              <p>02</p>
              <div>
                <h4>{interiors.chapters[1].title}</h4>
                <p>{interiors.chapters[1].focus}</p>
              </div>
            </div>
            <div className="home-bedroom-grid">
              <ArtworkImage
                image={bedroomWide}
                sizes="(max-width: 768px) 100vw, 62vw"
              />
              <ArtworkImage
                image={bedroomDetail}
                sizes="(max-width: 768px) 100vw, 35vw"
              />
              <ArtworkImage
                image={bedroomWarm}
                sizes="(max-width: 768px) 100vw, 48vw"
              />
            </div>
          </article>

          <article className="home-interior-chapter home-interior-living">
            <div className="home-chapter-heading">
              <p>03</p>
              <div>
                <h4>{interiors.chapters[2].title}</h4>
                <p>{interiors.chapters[2].focus}</p>
              </div>
            </div>
            <ArtworkImage image={livingRoom} sizes="100vw" />
          </article>
        </div>

        <div className="home-section-cta">
          <TextLink href={`/work/${project.slug}`} prefetch={false}>
            {interiors.cta}
          </TextLink>
        </div>
      </SectionContainer>
    </section>
  );
}
