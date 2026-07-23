import { classNames } from "@/lib/class-names";
import type { ProjectMetadataItem } from "@/types";

type ProjectMetadataProps = {
  items: readonly ProjectMetadataItem[];
  className?: string;
};

export function ProjectMetadata({
  items,
  className,
}: ProjectMetadataProps) {
  return (
    <dl className={classNames("project-metadata", className)}>
      {items.map((item) => (
        <div className="project-metadata__item" key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
