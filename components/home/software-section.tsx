import { SectionContainer } from "@/components/ui";
import { homeContent, software } from "@/content";
import { HomeSectionHeading } from "./home-section-heading";

export function SoftwareSection() {
  const { description, heading } = homeContent.software;

  return (
    <section
      aria-labelledby="software-heading"
      className="home-software home-section"
    >
      <SectionContainer>
        <div className="home-software-heading-row">
          <HomeSectionHeading
            heading={heading}
            headingId="software-heading"
          />
          <p>{description}</p>
        </div>
        <ol className="home-software-list">
          {software.map((tool, index) => (
            <li key={tool}>
              <span>0{index + 1}</span>
              <strong>{tool}</strong>
            </li>
          ))}
        </ol>
      </SectionContainer>
    </section>
  );
}
