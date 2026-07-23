import type { HTMLAttributes } from "react";
import { classNames } from "@/lib/class-names";

type SectionLabelProps = HTMLAttributes<HTMLParagraphElement> & {
  index?: string;
  children: string;
};

export function SectionLabel({
  index,
  children,
  className,
  ...props
}: SectionLabelProps) {
  return (
    <p className={classNames("section-label", className)} {...props}>
      {index ? <span aria-hidden="true">{index} / </span> : null}
      {children}
    </p>
  );
}
