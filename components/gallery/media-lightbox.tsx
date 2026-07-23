"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import {
  createContext,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import type { GalleryImage, ProjectAccent } from "@/types";
import styles from "./media-lightbox.module.css";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
const MIN_SCALE = 1;
const MAX_SCALE = 3;
const SCALE_STEP = 0.5;

type LightboxContextValue = {
  open: (index: number, trigger: HTMLElement) => void;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useMediaLightbox() {
  const context = useContext(LightboxContext);

  if (!context) {
    throw new Error("Gallery controls must be rendered inside MediaLightbox.");
  }

  return context;
}

type MediaLightboxProps = {
  accent: ProjectAccent;
  children: ReactNode;
  items: readonly GalleryImage[];
  title: string;
};

type Point = { x: number; y: number };

export function MediaLightbox({
  accent,
  children,
  items,
  title,
}: MediaLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [scale, setScale] = useState(MIN_SCALE);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const pointerStartRef = useRef<Point | null>(null);
  const panStartRef = useRef<Point | null>(null);
  const offsetStartRef = useRef<Point>({ x: 0, y: 0 });
  const titleId = useId();
  const captionId = useId();
  const hasNavigation = items.length > 1;
  const isOpen = activeIndex !== null;

  const resetZoom = useCallback(() => {
    setScale(MIN_SCALE);
    setOffset({ x: 0, y: 0 });
  }, []);

  const open = useCallback(
    (index: number, trigger: HTMLElement) => {
      if (!items[index]) {
        return;
      }
      triggerRef.current = trigger;
      setActiveIndex(index);
    },
    [items],
  );

  const close = useCallback(() => {
    setActiveIndex(null);
    resetZoom();
  }, [resetZoom]);

  const changeImage = useCallback(
    (direction: -1 | 1) => {
      if (!hasNavigation) {
        return;
      }
      setActiveIndex((current) => {
        if (current === null) {
          return current;
        }
        return (current + direction + items.length) % items.length;
      });
      resetZoom();
    },
    [hasNavigation, items.length, resetZoom],
  );

  const clampOffset = useCallback((next: Point, nextScale = scale) => {
    const stage = stageRef.current;
    if (!stage || nextScale <= MIN_SCALE) {
      return { x: 0, y: 0 };
    }
    const maxX = (stage.clientWidth * (nextScale - 1)) / 2;
    const maxY = (stage.clientHeight * (nextScale - 1)) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, next.x)),
      y: Math.max(-maxY, Math.min(maxY, next.y)),
    };
  }, [scale]);

  const setControlledScale = useCallback(
    (nextScale: number) => {
      const bounded = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));
      setScale(bounded);
      setOffset((current) => clampOffset(current, bounded));
    },
    [clampOffset],
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    const focusable = dialog
      ? Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      : [];
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => focusable[0]?.focus(), 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowLeft" && hasNavigation) {
        event.preventDefault();
        changeImage(-1);
        return;
      }
      if (event.key === "ArrowRight" && hasNavigation) {
        event.preventDefault();
        changeImage(1);
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const currentFocusable = dialog
        ? Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
        : [];
      if (currentFocusable.length === 0) {
        return;
      }
      const first = currentFocusable[0];
      const last = currentFocusable[currentFocusable.length - 1];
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
      triggerRef.current?.focus();
    };
  }, [changeImage, close, hasNavigation, isOpen]);

  useEffect(() => {
    const handleResize = () => {
      setOffset((current) => clampOffset(current));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [clampOffset]);

  if (items.length === 0) {
    return children;
  }

  const activeItem =
    activeIndex === null ? null : items[activeIndex] ?? items[0];

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = { x: event.clientX, y: event.clientY };
    pointerStartRef.current = point;
    if (scale > MIN_SCALE) {
      panStartRef.current = point;
      offsetStartRef.current = offset;
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!panStartRef.current || scale <= MIN_SCALE) {
      return;
    }
    const next = {
      x: offsetStartRef.current.x + event.clientX - panStartRef.current.x,
      y: offsetStartRef.current.y + event.clientY - panStartRef.current.y,
    };
    setOffset(clampOffset(next));
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    if (
      start &&
      scale === MIN_SCALE &&
      Math.abs(event.clientX - start.x) > 55 &&
      Math.abs(event.clientY - start.y) < 80
    ) {
      changeImage(event.clientX < start.x ? 1 : -1);
    }
    pointerStartRef.current = null;
    panStartRef.current = null;
  };

  const dialog =
    activeItem && activeIndex !== null ? (
      <div
        className={styles.backdrop}
        data-accent={accent}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            close();
          }
        }}
      >
        <div
          aria-describedby={captionId}
          aria-labelledby={titleId}
          aria-modal="true"
          className={styles.dialog}
          ref={dialogRef}
          role="dialog"
        >
          <header className={styles.header}>
            <div>
              <p className={styles.eyebrow}>Full-screen gallery</p>
              <h2 id={titleId}>{title}</h2>
            </div>
            <button
              aria-label={`Close ${title} gallery`}
              className={styles.textControl}
              onClick={close}
              type="button"
            >
              Close
              <X aria-hidden="true" size={18} strokeWidth={1.5} />
            </button>
          </header>

          <div
            aria-label={
              scale > MIN_SCALE
                ? "Zoomed image. Drag to pan."
                : "Gallery image. Swipe horizontally to change image."
            }
            className={styles.stage}
            onPointerCancel={handlePointerUp}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onWheel={(event) => {
              event.preventDefault();
              setControlledScale(
                scale + (event.deltaY < 0 ? SCALE_STEP : -SCALE_STEP),
              );
            }}
            ref={stageRef}
          >
            <div
              className={styles.zoomPlane}
              style={{
                transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
              }}
            >
              <Image
                alt={activeItem.image.alt}
                fill
                sizes="100vw"
                src={activeItem.image.src}
                style={{
                  objectFit: "contain",
                  objectPosition: activeItem.image.objectPosition,
                }}
              />
            </div>
          </div>

          <footer className={styles.footer}>
            <div className={styles.caption} id={captionId}>
              {activeItem.chapter ? <span>{activeItem.chapter}</span> : null}
              <p>{activeItem.caption}</p>
              <strong aria-live="polite">
                {activeIndex + 1} / {items.length}
              </strong>
            </div>
            <div aria-label="Image zoom" className={styles.controls} role="group">
              <button
                aria-label="Zoom out"
                disabled={scale <= MIN_SCALE}
                onClick={() => setControlledScale(scale - SCALE_STEP)}
                type="button"
              >
                <Minus aria-hidden="true" size={17} />
              </button>
              <span aria-live="polite">{Math.round(scale * 100)}%</span>
              <button
                aria-label="Zoom in"
                disabled={scale >= MAX_SCALE}
                onClick={() => setControlledScale(scale + SCALE_STEP)}
                type="button"
              >
                <Plus aria-hidden="true" size={17} />
              </button>
              <button
                aria-label="Reset zoom"
                disabled={scale === MIN_SCALE && offset.x === 0 && offset.y === 0}
                onClick={resetZoom}
                type="button"
              >
                <RotateCcw aria-hidden="true" size={17} />
              </button>
            </div>
            {hasNavigation ? (
              <div
                aria-label="Gallery navigation"
                className={styles.controls}
                role="group"
              >
                <button
                  aria-label="Previous image"
                  onClick={() => changeImage(-1)}
                  type="button"
                >
                  <ChevronLeft aria-hidden="true" size={20} />
                </button>
                <button
                  aria-label="Next image"
                  onClick={() => changeImage(1)}
                  type="button"
                >
                  <ChevronRight aria-hidden="true" size={20} />
                </button>
              </div>
            ) : null}
          </footer>
        </div>
      </div>
    ) : null;

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {dialog && typeof document !== "undefined"
        ? createPortal(dialog, document.body)
        : null}
    </LightboxContext.Provider>
  );
}
