import type { HTMLAttributes, ReactNode } from "react";
import { classNames } from "@/lib/class-names";

type DisplayHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  editorial?: boolean;
};

export function DisplayHeading({
  as: Heading = "h2",
  children,
  className,
  editorial = false,
  ...props
}: DisplayHeadingProps) {
  return (
    <Heading
      className={classNames(
        "display-heading",
        editorial && "display-heading--editorial",
        className,
      )}
      {...props}
    >
      {children}
    </Heading>
  );
}
