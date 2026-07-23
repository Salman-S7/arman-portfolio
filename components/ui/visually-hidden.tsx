import type { HTMLAttributes } from "react";
import { classNames } from "@/lib/class-names";

export function VisuallyHidden({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={classNames("visually-hidden", className)} {...props} />
  );
}
