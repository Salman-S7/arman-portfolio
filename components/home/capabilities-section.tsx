import { SectionContainer } from "@/components/ui";
import { capabilityGroups, homeContent } from "@/content";
import { HomeSectionHeading } from "./home-section-heading";

export function CapabilitiesSection() {
  const { capabilities } = homeContent;

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="home-capabilities home-section"
      data-accent="gold"
    >
      <SectionContainer>
        <div className="home-capabilities-heading-row">
          <HomeSectionHeading
            heading={capabilities.heading}
            headingId="capabilities-heading"
            index={capabilities.index}
            label={capabilities.label}
          />
          <p>{capabilities.introduction}</p>
        </div>

        <div className="home-capability-groups">
          {capabilityGroups.map((group, index) => (
            <article key={group.id}>
              <p>0{index + 1}</p>
              <h3>{group.title}</h3>
              <ul>
                {group.capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
