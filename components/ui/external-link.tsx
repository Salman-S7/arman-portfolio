import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes } from "react";
import { classNames } from "@/lib/class-names";

type ExternalLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export function ExternalLink({
  children,
  className,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      {...props}
      className={classNames("external-link", className)}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} />
    </a>
  );
}
