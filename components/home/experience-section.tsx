import { SectionContainer } from "@/components/ui";
import { experience, homeContent } from "@/content";
import { HomeSectionHeading } from "./home-section-heading";

export function ExperienceSection() {
  const { heading, index, label } = homeContent.experience;

  return (
    <section
      aria-labelledby="experience-heading"
      className="home-experience home-section"
      data-accent="gold"
    >
      <SectionContainer>
        <HomeSectionHeading
          heading={heading}
          headingId="experience-heading"
          index={index}
          label={label}
        />

        <ol className="home-timeline">
          {experience.map((entry, entryIndex) => (
            <li
              data-current={"isCurrent" in entry && entry.isCurrent}
              key={entry.id}
            >
              <div className="home-timeline-marker">
                <span>0{entryIndex + 1}</span>
              </div>
              <div className="home-timeline-role">
                {"organization" in entry ? <p>{entry.organization}</p> : null}
                <h3>{entry.role}</h3>
                <time>{entry.period}</time>
              </div>
              <div className="home-timeline-copy">
                {entry.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </SectionContainer>
    </section>
  );
}
