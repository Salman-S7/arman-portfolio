"use client";

import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from "@/lib/youtube";
import { classNames } from "@/lib/class-names";
import { YouTubeThumbnail } from "./youtube-thumbnail";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

type VideoDialogProps = {
  youtubeId: string;
  title: string;
  playLabel: string;
  sizes?: string;
  variant?: "showreel" | "featured" | "card";
};

export function VideoDialog({
  youtubeId,
  title,
  playLabel,
  sizes = "(max-width: 768px) 100vw, 50vw",
  variant = "card",
}: VideoDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = `video-dialog-${youtubeId}`;

  const closeDialog = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    const dialog = dialogRef.current;
    const focusable = dialog
      ? Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      : [];

    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => focusable[0]?.focus(), 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [closeDialog, isOpen]);

  const dialog = isOpen ? (
    <div
      className="video-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeDialog();
        }
      }}
    >
      <div
        aria-labelledby={titleId}
        aria-modal="true"
        className="video-dialog-modal"
        ref={dialogRef}
        role="dialog"
      >
        <div className="video-dialog-header">
          <h2 id={titleId}>{title}</h2>
          <button
            aria-label={`Close ${title}`}
            className="video-dialog-close"
            onClick={closeDialog}
            type="button"
          >
            <span>Close</span>
            <X aria-hidden="true" size={20} strokeWidth={1.5} />
          </button>
        </div>
        <div className="video-dialog-player">
          <iframe
            allow="encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            src={getYouTubeEmbedUrl(youtubeId, true)}
            title={title}
          />
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <a
        aria-haspopup="dialog"
        aria-label={`${playLabel}: ${title}`}
        className={classNames(
          "video-dialog-trigger",
          `video-dialog-trigger--${variant}`,
          variant === "showreel" && "home-showreel-trigger",
        )}
        href={getYouTubeWatchUrl(youtubeId)}
        onClick={(event) => {
          if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }
          event.preventDefault();
          setIsOpen(true);
        }}
        ref={triggerRef}
        rel="noopener noreferrer"
        target="_blank"
      >
        <YouTubeThumbnail sizes={sizes} title={title} youtubeId={youtubeId} />
        <span
          className={classNames(
            "video-dialog-play",
            variant === "showreel" && "home-showreel-play",
          )}
        >
          <Play aria-hidden="true" fill="currentColor" size={20} />
          {playLabel}
        </span>
      </a>
      {dialog && typeof document !== "undefined"
        ? createPortal(dialog, document.body)
        : null}
    </>
  );
}
