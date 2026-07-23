import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { classNames } from "@/lib/class-names";

type PrimaryLinkProps = ComponentProps<typeof Link>;

export function PrimaryLink({
  children,
  className,
  ...props
}: PrimaryLinkProps) {
  return (
    <Link className={classNames("primary-link", className)} {...props}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
    </Link>
  );
}
