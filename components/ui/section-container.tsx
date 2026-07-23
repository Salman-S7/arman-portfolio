import type { HTMLAttributes, ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type SectionContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function SectionContainer({
  children,
  className,
  ...props
}: SectionContainerProps) {
  return (
    <div className={classNames("section-container", className)} {...props}>
      {children}
    </div>
  );
}
