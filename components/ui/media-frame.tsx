import type { HTMLAttributes, ReactNode } from "react";
import { classNames } from "@/lib/class-names";
import type { ProjectAccent } from "@/types";

type MediaFrameProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  caption?: ReactNode;
  aspect?: "auto" | "landscape" | "cinematic" | "portrait" | "square";
  accent?: ProjectAccent;
};

export function MediaFrame({
  children,
  caption,
  aspect = "auto",
  accent,
  className,
  ...props
}: MediaFrameProps) {
  return (
    <figure
      className={classNames(
        "media-frame",
        `media-frame--${aspect}`,
        className,
      )}
      data-accent={accent}
      {...props}
    >
      <div className="media-frame__content">{children}</div>
      {caption ? (
        <figcaption className="media-frame__caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
