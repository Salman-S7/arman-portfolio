"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import {
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
  useCallback,
  useRef,
  useState,
} from "react";
import type { Viewpoint } from "@/types";
import { useMediaLightbox } from "./media-lightbox";
import styles from "./viewpoint-explorer.module.css";

type ViewpointExplorerProps = {
  description: string;
  label: string;
  viewpoints: readonly Viewpoint[];
};

export function ViewpointExplorer({
  description,
  label,
  viewpoints,
}: ViewpointExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const { open } = useMediaLightbox();

  const select = useCallback(
    (index: number, focus = false) => {
      const next = (index + viewpoints.length) % viewpoints.length;
      setActiveIndex(next);
      if (focus) {
        tabsRef.current[next]?.focus();
      }
    },
    [viewpoints.length],
  );

  if (viewpoints.length === 0) {
    return null;
  }

  const active = viewpoints[activeIndex];

  const applySwipe = (start: { x: number; y: number }, end: { x: number; y: number }) => {
    if (
      Math.abs(end.x - start.x) > 55 &&
      Math.abs(end.y - start.y) < 80
    ) {
      select(activeIndex + (end.x < start.x ? 1 : -1));
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }
    pointerStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (start) {
      applySwipe(start, { x: event.clientX, y: event.clientY });
    }
  };

  const handleTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (start && touch) {
      applySwipe(start, { x: touch.clientX, y: touch.clientY });
    }
  };

  return (
    <section
      aria-labelledby="viewpoint-explorer-heading"
      className={styles.explorer}
    >
      <header>
        <p>{label}</p>
        <div>
          <h2 id="viewpoint-explorer-heading">{label}</h2>
          <p>{description}</p>
        </div>
      </header>
      <div
        aria-label="Swipe or drag horizontally to change rover viewpoint"
        className={styles.stage}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onTouchEnd={handleTouchEnd}
        onTouchStart={handleTouchStart}
      >
        <Image
          alt={active.image.alt}
          className={styles.image}
          fill
          key={active.image.src}
          sizes="(max-width: 768px) 100vw, 92vw"
          src={active.image.src}
          style={{ objectPosition: active.image.objectPosition }}
        />
        <button
          aria-label={`Open ${active.label.toLowerCase()} in full screen`}
          className={styles.expand}
          onClick={(event) => open(activeIndex, event.currentTarget)}
          type="button"
        >
          <Maximize2 aria-hidden="true" size={15} strokeWidth={1.5} />
          Expand
        </button>
      </div>
      <div className={styles.controls}>
        <div
          aria-label="Rover viewpoints"
          className={styles.tabs}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              select(activeIndex + (event.key === "ArrowRight" ? 1 : -1), true);
            } else if (event.key === "Home") {
              event.preventDefault();
              select(0, true);
            } else if (event.key === "End") {
              event.preventDefault();
              select(viewpoints.length - 1, true);
            }
          }}
          role="tablist"
        >
          {viewpoints.map((viewpoint, index) => (
            <button
              aria-controls="rover-viewpoint-panel"
              aria-selected={index === activeIndex}
              id={`rover-viewpoint-tab-${viewpoint.id}`}
              key={viewpoint.id}
              onClick={() => select(index)}
              ref={(element) => {
                tabsRef.current[index] = element;
              }}
              role="tab"
              tabIndex={index === activeIndex ? 0 : -1}
              type="button"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {viewpoint.label}
            </button>
          ))}
        </div>
        <div
          aria-label="Viewpoint navigation"
          className={styles.stepControls}
          role="group"
        >
          <span aria-live="polite">
            {activeIndex + 1} / {viewpoints.length}
          </span>
          <button
            aria-label="Previous viewpoint"
            onClick={() => select(activeIndex - 1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <button
            aria-label="Next viewpoint"
            onClick={() => select(activeIndex + 1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>
      <div
        aria-labelledby={`rover-viewpoint-tab-${active.id}`}
        className={styles.status}
        id="rover-viewpoint-panel"
        role="tabpanel"
      >
        {active.label}
      </div>
    </section>
  );
}
