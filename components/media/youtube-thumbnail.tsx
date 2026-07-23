"use client";

import Image from "next/image";
import { useState } from "react";
import {
  getYouTubeThumbnailFallbackUrl,
  getYouTubeThumbnailUrl,
} from "@/lib/youtube";
import { classNames } from "@/lib/class-names";

type YouTubeThumbnailProps = {
  youtubeId: string;
  title: string;
  className?: string;
  sizes?: string;
};

export function YouTubeThumbnail({
  youtubeId,
  title,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: YouTubeThumbnailProps) {
  const primary = getYouTubeThumbnailUrl(youtubeId);
  const fallback = getYouTubeThumbnailFallbackUrl(youtubeId);
  const [src, setSrc] = useState(primary);

  return (
    <span className={classNames("youtube-thumbnail", className)}>
      <Image
        alt={`Thumbnail for ${title}`}
        className="youtube-thumbnail__image"
        fill
        onError={() => {
          if (src !== fallback) {
            setSrc(fallback);
          }
        }}
        sizes={sizes}
        src={src}
      />
    </span>
  );
}
