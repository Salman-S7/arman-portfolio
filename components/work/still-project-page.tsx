import { SectionContainer } from "@/components/ui";
import {
  ImageComparison,
  MediaLightbox,
  ViewpointExplorer,
} from "@/components/gallery";
import { projectPageContent, stillProjects } from "@/content";
import type {
  GalleryImage,
  StillProject,
  Viewpoint,
} from "@/types";
import {
  ProjectContactCta,
  ProjectFigure,
  ProjectHero,
  ProjectIntro,
  ProjectNavigation,
} from "./project-structure";

function getNeighbours(project: StillProject) {
  const index = stillProjects.findIndex((item) => item.slug === project.slug);
  return {
    previous: stillProjects[(index - 1 + stillProjects.length) % stillProjects.length],
    next: stillProjects[(index + 1) % stillProjects.length],
  };
}

function RodeGallery({ project }: { project: StillProject }) {
  const [dark, grille, controls, light] = project.images;
  const labels = projectPageContent.rode.galleryLabels;

  return (
    <div className="case-gallery case-gallery--rode">
      <SectionContainer>
        <ProjectFigure
          className="case-wide-detail"
          expandLabel={`Open ${grille.role?.toLowerCase()} in full screen`}
          galleryIndex={1}
          image={grille}
          label={labels.grille}
        />
        <div className="case-offset-pair">
          <ProjectFigure
            expandLabel={`Open ${light.role?.toLowerCase()} in full screen`}
            galleryIndex={3}
            image={light}
            label={labels.light}
            sizes="50vw"
          />
          <ProjectFigure
            expandLabel={`Open ${controls.role?.toLowerCase()} in full screen`}
            galleryIndex={2}
            image={controls}
            label={labels.controls}
            sizes="50vw"
          />
        </div>
        <ImageComparison
          config={{
            before: dark,
            after: light,
            beforeLabel: projectPageContent.rode.comparison.beforeLabel,
            afterLabel: projectPageContent.rode.comparison.afterLabel,
            initialPosition: 50,
          }}
          description={projectPageContent.rode.comparison.description}
          label={projectPageContent.rode.comparison.label}
        />
      </SectionContainer>
    </div>
  );
}

function RoverGallery({ project }: { project: StillProject }) {
  const [, front, rear, top] = project.images;
  const labels = projectPageContent.rover.galleryLabels;
  const viewpoints: readonly Viewpoint[] =
    projectPageContent.rover.explorer.viewpoints.map((viewpoint, index) => ({
      ...viewpoint,
      image: project.images[index],
    }));

  return (
    <div className="case-gallery case-gallery--rover">
      <SectionContainer>
        <ViewpointExplorer
          description={projectPageContent.rover.explorer.description}
          label={projectPageContent.rover.explorer.label}
          viewpoints={viewpoints}
        />
        <section aria-labelledby="rover-comparison-heading" className="case-comparison">
          <h2 id="rover-comparison-heading">{labels.comparison}</h2>
          <div>
            <ProjectFigure
              expandLabel={`Open ${front.role?.toLowerCase()} in full screen`}
              galleryIndex={1}
              image={front}
              label={front.role}
              sizes="50vw"
            />
            <ProjectFigure
              expandLabel={`Open ${rear.role?.toLowerCase()} in full screen`}
              galleryIndex={2}
              image={rear}
              label={rear.role}
              sizes="50vw"
            />
          </div>
        </section>
        <ProjectFigure
          className="case-rover-top"
          expandLabel={`Open ${top.role?.toLowerCase()} in full screen`}
          galleryIndex={3}
          image={top}
          label={labels.top}
        />
        <div aria-label={labels.strip} className="case-rover-strip" role="group">
          {project.images.map((image, index) => (
            <ProjectFigure
              expandLabel={`Open ${image.role?.toLowerCase()} in full screen`}
              galleryIndex={index}
              image={image}
              key={image.src}
              sizes="25vw"
            />
          ))}
        </div>
      </SectionContainer>
    </div>
  );
}

function InteriorGallery({ project }: { project: StillProject }) {
  const [rusticSunlit, rusticEvening, bedroomWide, bedroomDetail, bedroomWarm, living] =
    project.images;
  const [rustic, bedroom, livingChapter] = projectPageContent.interiors.chapters;

  return (
    <div className="case-gallery case-gallery--interiors">
      <SectionContainer className="case-chapters">
        <section aria-labelledby="rustic-heading" className="case-chapter">
          <header>
            <p>{rustic.index}</p>
            <div>
              <h2 id="rustic-heading">{rustic.title}</h2>
              <p>{rustic.description}</p>
            </div>
          </header>
          <div className="case-interior-rustic">
            <ProjectFigure
              expandLabel="Open sunlit rustic interior in full screen"
              galleryIndex={0}
              image={rusticSunlit}
              sizes="65vw"
            />
            <ProjectFigure
              expandLabel="Open evening rustic interior in full screen"
              galleryIndex={1}
              image={rusticEvening}
              sizes="35vw"
            />
          </div>
        </section>
        <section aria-labelledby="bedroom-heading" className="case-chapter">
          <header>
            <p>{bedroom.index}</p>
            <div>
              <h2 id="bedroom-heading">{bedroom.title}</h2>
              <p>{bedroom.description}</p>
            </div>
          </header>
          <ProjectFigure
            expandLabel="Open contemporary bedroom wide view in full screen"
            galleryIndex={2}
            image={bedroomWide}
          />
          <div className="case-interior-bedroom">
            <ProjectFigure
              expandLabel="Open contemporary bedroom detail in full screen"
              galleryIndex={3}
              image={bedroomDetail}
              sizes="50vw"
            />
            <ProjectFigure
              expandLabel="Open contemporary bedroom warm angle in full screen"
              galleryIndex={4}
              image={bedroomWarm}
              sizes="50vw"
            />
          </div>
        </section>
        <section aria-labelledby="living-heading" className="case-chapter">
          <header>
            <p>{livingChapter.index}</p>
            <div>
              <h2 id="living-heading">{livingChapter.title}</h2>
              <p>{livingChapter.description}</p>
            </div>
          </header>
          <ProjectFigure
            expandLabel="Open contemporary living space in full screen"
            galleryIndex={5}
            image={living}
          />
        </section>
      </SectionContainer>
    </div>
  );
}

function ExteriorGallery({ project }: { project: StillProject }) {
  const [day, night, residence, entrance, street, corporate] = project.images;
  const labels = projectPageContent.exteriors;

  return (
    <div className="case-gallery case-gallery--exteriors">
      <SectionContainer>
        <section
          aria-labelledby="exterior-pair-heading"
          className="case-comparison case-comparison--static-study"
        >
          <header>
            <p>{labels.comparison.label}</p>
            <div>
              <h2 id="exterior-pair-heading">{labels.comparison.label}</h2>
              <p>{labels.comparison.description}</p>
              <small>{labels.comparison.alignmentNote}</small>
            </div>
          </header>
          <div>
            <ProjectFigure
              expandLabel="Open modern villa day view in full screen"
              galleryIndex={0}
              image={day}
              label={labels.dayLabel}
              sizes="50vw"
            />
            <ProjectFigure
              expandLabel="Open modern villa night view in full screen"
              galleryIndex={1}
              image={night}
              label={labels.nightLabel}
              sizes="50vw"
            />
          </div>
        </section>
        <ProjectFigure
          className="case-exterior-residence"
          expandLabel="Open residential visualization in full screen"
          galleryIndex={2}
          image={residence}
          label={labels.galleryLabels.residence}
        />
        <div className="case-exterior-grid">
          <ProjectFigure
            image={entrance}
            expandLabel="Open development entrance in full screen"
            galleryIndex={3}
            label={labels.galleryLabels.entrance}
            sizes="50vw"
          />
          <ProjectFigure
            image={street}
            expandLabel="Open architecture in street context in full screen"
            galleryIndex={4}
            label={labels.galleryLabels.street}
            sizes="50vw"
          />
          <ProjectFigure
            image={corporate}
            expandLabel="Open landscaped corporate courtyard in full screen"
            galleryIndex={5}
            label={labels.galleryLabels.corporate}
            sizes="65vw"
          />
        </div>
      </SectionContainer>
    </div>
  );
}

export function StillProjectPage({ project }: { project: StillProject }) {
  const neighbours = getNeighbours(project);
  const config =
    project.slug === "rode-microphone"
      ? projectPageContent.rode
      : project.slug === "autonomous-rover"
        ? projectPageContent.rover
        : project.slug === "interior-visualization"
          ? projectPageContent.interiors
          : projectPageContent.exteriors;
  const note =
    project.slug === "rode-microphone"
      ? projectPageContent.independentStudyLabel
      : undefined;
  const galleryItems: readonly GalleryImage[] = project.images.map(
    (image, index) => {
      const chapter =
        project.slug === "interior-visualization"
          ? index < 2
            ? projectPageContent.interiors.chapters[0].title
            : index < 5
              ? projectPageContent.interiors.chapters[1].title
              : projectPageContent.interiors.chapters[2].title
          : undefined;

      return {
        image,
        caption: image.role ?? image.alt,
        chapter,
      };
    },
  );

  return (
    <MediaLightbox
      accent={project.accent}
      items={galleryItems}
      title={project.title}
    >
      <main className={`case-page case-page--${project.slug}`}>
        <ProjectHero
          accent={project.accent}
          expandLabel={`Open ${project.cover.role?.toLowerCase()} in full screen`}
          galleryIndex={0}
          heading={config.heading}
          image={project.cover}
          label={config.pageLabel}
          note={note}
          subtitle={project.subtitle}
        />
        <ProjectIntro
          capabilities={project.capabilities}
          description={project.description}
        />
        {project.slug === "rode-microphone" ? (
          <RodeGallery project={project} />
        ) : null}
        {project.slug === "autonomous-rover" ? (
          <RoverGallery project={project} />
        ) : null}
        {project.slug === "interior-visualization" ? (
          <InteriorGallery project={project} />
        ) : null}
        {project.slug === "exterior-visualization" ? (
          <ExteriorGallery project={project} />
        ) : null}
        <ProjectNavigation next={neighbours.next} previous={neighbours.previous} />
        <ProjectContactCta />
      </main>
    </MediaLightbox>
  );
}
