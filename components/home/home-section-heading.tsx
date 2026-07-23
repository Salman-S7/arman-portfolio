import { DisplayHeading, SectionLabel } from "@/components/ui";
import { classNames } from "@/lib/class-names";

type HomeSectionHeadingProps = {
  label?: string;
  index?: string;
  heading: readonly string[];
  headingId?: string;
  className?: string;
};

export function HomeSectionHeading({
  label,
  index,
  heading,
  headingId,
  className,
}: HomeSectionHeadingProps) {
  return (
    <header className={classNames("home-section-heading", className)}>
      {label ? <SectionLabel index={index}>{label}</SectionLabel> : null}
      <DisplayHeading id={headingId}>
        {heading.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </DisplayHeading>
    </header>
  );
}
