import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { classNames } from "@/lib/class-names";

type TextLinkProps = ComponentProps<typeof Link>;

export function TextLink({
  children,
  className,
  ...props
}: TextLinkProps) {
  return (
    <Link className={classNames("foundation-text-link", className)} {...props}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" size={15} strokeWidth={1.5} />
    </Link>
  );
}
