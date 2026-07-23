"use client";

import { Maximize2 } from "lucide-react";
import type { ReactNode } from "react";
import { useMediaLightbox } from "./media-lightbox";
import styles from "./media-lightbox.module.css";

type GalleryTriggerProps = {
  children: ReactNode;
  index: number;
  label: string;
};

export function GalleryTrigger({
  children,
  index,
  label,
}: GalleryTriggerProps) {
  const { open } = useMediaLightbox();

  return (
    <button
      aria-label={label}
      className={styles.trigger}
      onClick={(event) => open(index, event.currentTarget)}
      type="button"
    >
      {children}
      <span aria-hidden="true" className={styles.triggerIndicator}>
        <Maximize2 size={14} strokeWidth={1.5} />
        Expand
      </span>
    </button>
  );
}
