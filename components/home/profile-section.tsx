import { homeContent } from "@/content";
import { SectionContainer } from "@/components/ui";
import { HomeSectionHeading } from "./home-section-heading";

export function ProfileSection() {
  const { profile } = homeContent;

  return (
    <section
      aria-labelledby="profile-heading"
      className="home-profile home-section"
    >
      <SectionContainer>
        <HomeSectionHeading
          heading={profile.heading}
          headingId="profile-heading"
          index={profile.index}
          label={profile.label}
        />
        <div className="home-profile-layout">
          <div className="home-profile-copy">
            {profile.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="home-profile-facts">
            {profile.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionContainer>
    </section>
  );
}
