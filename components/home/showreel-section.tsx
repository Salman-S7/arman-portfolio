import { SectionContainer } from "@/components/ui";
import { artistProfile, homeContent } from "@/content";
import { HomeSectionHeading } from "./home-section-heading";
import { ShowreelDialog } from "./showreel-dialog";

export function ShowreelSection() {
  const { showreel } = homeContent;

  return (
    <section
      aria-labelledby="showreel-heading"
      className="home-showreel home-section"
      id="showreel"
    >
      <SectionContainer>
        <div className="home-showreel-heading-row">
          <HomeSectionHeading
            heading={showreel.heading}
            headingId="showreel-heading"
            index={showreel.index}
            label={showreel.label}
          />
          <p>{showreel.description}</p>
        </div>
        <ShowreelDialog
          dialogTitle={showreel.dialogTitle}
          playLabel={showreel.playLabel}
          thumbnailTitle={showreel.dialogTitle}
          youtubeId={artistProfile.showreelYoutubeId}
        />
      </SectionContainer>
    </section>
  );
}
