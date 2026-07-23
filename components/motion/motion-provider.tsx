"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  motionConfig,
  motionSelectors,
  sectionTones,
} from "@/lib/motion-config";
import styles from "./motion-provider.module.css";

type MotionProviderProps = {
  children: ReactNode;
};

function markPending(elements: readonly HTMLElement[]) {
  for (const element of elements) {
    element.dataset.motionPending = "true";
  }
}

function clearPending(elements: readonly HTMLElement[]) {
  for (const element of elements) {
    delete element.dataset.motionPending;
  }
}

function elementsWithin(selector: string, owner: Element) {
  return Array.from(owner.querySelectorAll<HTMLElement>(selector)).filter(
    (element) => element.closest(motionSelectors.sectionGroups) === owner,
  );
}

function createSectionReveals(root: HTMLElement, simple: boolean) {
  const sections = Array.from(
    root.querySelectorAll<HTMLElement>(motionSelectors.sectionGroups),
  );

  for (const section of sections) {
    const text = elementsWithin(motionSelectors.textTargets, section);
    const metadata = elementsWithin(motionSelectors.metadataTargets, section);

    if (!text.length && !metadata.length) {
      continue;
    }

    if (text.length) {
      gsap.set(text, { autoAlpha: 0, y: simple ? 10 : 18 });
    }
    if (metadata.length) {
      gsap.set(metadata, { autoAlpha: 0, y: simple ? 7 : 12 });
    }
    const pending = [...text, ...metadata];
    markPending(pending);

    const timeline = gsap.timeline({
      paused: true,
      onComplete: () => clearPending(pending),
    });

    if (text.length) {
      timeline.to(text, {
        autoAlpha: 1,
        duration: simple ? 0.5 : motionConfig.revealDuration,
        ease: motionConfig.ease,
        stagger: simple ? 0.03 : motionConfig.stagger,
        y: 0,
        clearProps: "opacity,visibility,transform",
      });
    }
    if (metadata.length) {
      timeline.to(
        metadata,
        {
          autoAlpha: 1,
          duration: simple ? 0.42 : 0.55,
          ease: motionConfig.ease,
          stagger: simple ? 0.025 : 0.045,
          y: 0,
          clearProps: "opacity,visibility,transform",
        },
        text.length ? 0.14 : 0,
      );
    }

    ScrollTrigger.create({
      animation: timeline,
      trigger: section,
      start: motionConfig.revealStart,
      once: true,
      onLeave: () => {
        timeline.progress(1);
        clearPending(pending);
      },
    });
  }
}

function createMediaReveals(root: HTMLElement, simple: boolean) {
  const media = gsap.utils
    .toArray<HTMLElement>(motionSelectors.mediaTargets, root)
    .filter(
      (target) =>
        !target.closest(
          ".case-hero, .about-route-hero, .not-found-route, section[aria-labelledby='image-comparison-heading']",
        ),
    );

  const revealMedia = media.filter(
    (target) => target.getBoundingClientRect().top >= window.innerHeight,
  );

  if (!revealMedia.length) {
    return;
  }

  const revealOffset = simple ? 8 : 14;
  gsap.set(revealMedia, {
    y: revealOffset,
    willChange: "transform",
  });
  markPending(revealMedia);

  ScrollTrigger.batch(revealMedia, {
    batchMax: 2,
    interval: 0.08,
    once: true,
    start: "top 88%",
    onEnter: (batch) => {
      const elements = batch as HTMLElement[];
      gsap.to(elements, {
        duration: simple ? 0.5 : motionConfig.mediaDuration,
        ease: motionConfig.ease,
        stagger: simple ? 0.035 : 0.08,
        y: 0,
        overwrite: "auto",
        clearProps: "transform,willChange",
        onComplete: () => clearPending(elements),
      });
    },
  });
}

function createTimelineMotion(root: HTMLElement) {
  const timelines = gsap.utils.toArray<HTMLElement>(
    ".home-timeline, .about-journey ol",
    root,
  );

  for (const timeline of timelines) {
    gsap.fromTo(
      timeline,
      { "--timeline-progress": 0 },
      {
        "--timeline-progress": 1,
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 78%",
          end: "bottom 72%",
          scrub: 0.35,
        },
      },
    );

    const entries = Array.from(timeline.querySelectorAll<HTMLElement>("li"));
    for (const entry of entries) {
      gsap.set(entry, { autoAlpha: 0, y: 12 });
      markPending([entry]);
      ScrollTrigger.create({
        trigger: entry,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(entry, {
            autoAlpha: 1,
            duration: 0.58,
            ease: motionConfig.ease,
            y: 0,
            clearProps: "opacity,visibility,transform",
            onComplete: () => clearPending([entry]),
          });
        },
        onLeave: () => {
          gsap.set(entry, {
            autoAlpha: 1,
            y: 0,
            clearProps: "opacity,visibility,transform",
          });
          clearPending([entry]);
        },
      });
    }
  }
}

function createSkippedRevealSafety(root: HTMLElement) {
  ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      if (self.progress <= 0) {
        return;
      }
      const pending = Array.from(
        root.querySelectorAll<HTMLElement>('[data-motion-pending="true"]'),
      );
      for (const element of pending) {
        if (element.getBoundingClientRect().top >= 0) {
          continue;
        }
        gsap.killTweensOf(element);
        gsap.set(element, {
          autoAlpha: 1,
          y: 0,
          clearProps: "opacity,visibility,transform,willChange",
        });
        clearPending([element]);
      }
    },
  });
}

function createSectionToneMotion(root: HTMLElement) {
  for (const tone of sectionTones) {
    const section = root.querySelector<HTMLElement>(tone.selector);
    if (!section) {
      continue;
    }
    const finalColor = window.getComputedStyle(section).backgroundColor;
    gsap.fromTo(
      section,
      { backgroundColor: tone.from },
      {
        backgroundColor: finalColor,
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      },
    );
  }
}

function createParallax(root: HTMLElement) {
  const targets = gsap.utils.toArray<HTMLElement>(
    [
      ".home-rode-detail .home-artwork-image",
      ".home-interior-living .home-artwork-image",
      ".home-exterior-mountain .home-artwork-image",
      ".case-wide-detail .home-artwork-image",
      ".about-route-hero figure .home-artwork-image",
    ].join(","),
    root,
  );

  for (const target of targets) {
    gsap.fromTo(
      target,
      { yPercent: -2 },
      {
        yPercent: 3,
        ease: "none",
        scrollTrigger: {
          trigger: target.parentElement ?? target,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }
}

function createHeroMotion(root: HTMLElement, pathname: string) {
  const simple = window.matchMedia("(max-width: 767px)").matches;

  if (pathname === "/") {
    const identity = root.querySelector(".home-hero-name");
    const heading = gsap.utils.toArray<HTMLElement>(
      ".home-hero-title > span",
      root,
    );
    const copy = gsap.utils.toArray<HTMLElement>(
      ".home-hero-tagline, .home-hero-summary, .home-hero-actions",
      root,
    );
    const metadata = gsap.utils.toArray<HTMLElement>(
      ".home-hero-metadata > div",
      root,
    );
    const artwork = root.querySelector(".home-hero-product");
    const annotation = root.querySelector(".home-hero-media-note");

    gsap.set(heading, {
      autoAlpha: 0,
      clipPath: "inset(0 0 100% 0)",
      yPercent: 30,
    });

    const identityAndMetadata = [identity, ...metadata].filter(
      (target): target is Element => target !== null,
    );
    const timeline = gsap.timeline({ defaults: { ease: motionConfig.ease } });

    if (identityAndMetadata.length) {
      timeline.fromTo(
        identityAndMetadata,
        { autoAlpha: 0, y: 10 },
        {
          autoAlpha: 1,
          duration: 0.45,
          stagger: 0.05,
          y: 0,
          clearProps: "opacity,visibility,transform",
        },
      );
    }
    timeline
      .to(
        heading,
        {
          autoAlpha: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: simple ? 0.54 : 0.72,
          stagger: simple ? 0.05 : 0.09,
          yPercent: 0,
          clearProps: "opacity,visibility,transform,clipPath",
        },
        0.08,
      )
      .fromTo(
        copy,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          duration: simple ? 0.45 : 0.55,
          stagger: simple ? 0.035 : 0.07,
          y: 0,
          clearProps: "opacity,visibility,transform",
        },
        0.32,
      );
    if (artwork) {
      timeline.fromTo(
        artwork,
        {
          autoAlpha: 0,
          scale: simple ? 1.015 : 1.04,
          y: simple ? 10 : 22,
        },
        {
          autoAlpha: 1,
          duration: simple ? 0.68 : 1,
          scale: 1,
          y: 0,
          clearProps: "opacity,visibility,transform",
        },
        0.16,
      );
    }
    if (annotation) {
      timeline.fromTo(
        annotation,
        { autoAlpha: 0, x: 10 },
        {
          autoAlpha: 1,
          duration: 0.4,
          x: 0,
          clearProps: "opacity,visibility,transform",
        },
        0.74,
      );
    }

    return;
  }

  const hero = root.querySelector<HTMLElement>(
    ".route-hero, .case-hero, .motion-category-hero, .about-route-hero, .not-found-route",
  );
  if (!hero) {
    return;
  }

  const label = hero.querySelector(".section-label");
  const heading = gsap.utils.toArray<HTMLElement>("h1 > span", hero);
  const supporting = gsap.utils.toArray<HTMLElement>(
    ".route-hero-grid > p, .case-hero-meta, .motion-category-heading > div, .about-route-identity, .not-found-grid > div > p, .not-found-actions",
    hero,
  );
  const artwork = hero.querySelector<HTMLElement>(
    ".case-hero-media, figure, .not-found-artwork",
  );

  gsap.set(heading, {
    autoAlpha: 0,
    clipPath: "inset(0 0 100% 0)",
    yPercent: 24,
  });

  const timeline = gsap.timeline({ defaults: { ease: motionConfig.ease } });
  if (label) {
    timeline.fromTo(
      label,
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        duration: 0.4,
        y: 0,
        clearProps: "opacity,visibility,transform",
      },
    );
  }
  timeline
    .to(
      heading,
      {
        autoAlpha: 1,
        clipPath: "inset(0 0 0% 0)",
        duration: simple ? 0.52 : 0.65,
        stagger: simple ? 0.04 : 0.07,
        yPercent: 0,
        clearProps: "opacity,visibility,transform,clipPath",
      },
      0.08,
    )
    .fromTo(
      supporting,
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        duration: 0.5,
        stagger: 0.06,
        y: 0,
        clearProps: "opacity,visibility,transform",
      },
      0.28,
    );
  if (artwork) {
    timeline.fromTo(
      artwork,
      {
        autoAlpha: 0,
        scale: simple ? 1.01 : 1.025,
        y: simple ? 8 : 14,
      },
      {
        autoAlpha: 1,
        duration: simple ? 0.58 : 0.8,
        scale: 1,
        y: 0,
        clearProps: "opacity,visibility,transform",
      },
      0.22,
    );
  }
}

export function MotionProvider({ children }: MotionProviderProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pointerFrameRef = useRef<number | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const content = contentRef.current;
      if (!root || !content) {
        return;
      }

      root.dataset.motionReady = "true";

      if (reducedMotion) {
        gsap.set([root, content], { clearProps: "all" });
        return;
      }

      const veil = root.querySelector<HTMLElement>("[data-page-veil]");
      const pageEntry = gsap.timeline();
      pageEntry
        .set(veil, { autoAlpha: 0.88 })
        .fromTo(
          content,
          { autoAlpha: 0.86, y: 18 },
          {
            autoAlpha: 1,
            duration: motionConfig.pageDuration,
            ease: motionConfig.ease,
            y: 0,
            clearProps: "opacity,visibility,transform",
          },
        )
        .to(
          veil,
          {
            autoAlpha: 0,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "opacity,visibility",
          },
          0,
        );

      createHeroMotion(root, pathname);
      const simple = window.matchMedia("(max-width: 767px)").matches;
      createSectionReveals(root, simple);
      createTimelineMotion(root);
      createSectionToneMotion(root);
      createSkippedRevealSafety(root);

      const mediaQueries = gsap.matchMedia();
      mediaQueries.add("(min-width: 768px)", () => {
        createMediaReveals(root, false);
      });
      mediaQueries.add("(max-width: 767px)", () => {
        createMediaReveals(root, true);
      });
      mediaQueries.add(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
        () => {
          createParallax(root);
          const heroMedia = root.querySelector<HTMLElement>(".home-hero-media");
          const heroArtwork =
            root.querySelector<HTMLElement>(".home-hero-product");
          if (!heroMedia || !heroArtwork) {
            return;
          }

          gsap.to(heroArtwork, {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: ".home-hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });

          const moveX = gsap.quickTo(heroArtwork, "x", {
            duration: 0.45,
            ease: "power2.out",
          });
          const moveY = gsap.quickTo(heroArtwork, "y", {
            duration: 0.45,
            ease: "power2.out",
          });

          const handlePointerMove = (event: PointerEvent) => {
            if (document.querySelector('[role="dialog"]')) {
              return;
            }
            if (pointerFrameRef.current !== null) {
              cancelAnimationFrame(pointerFrameRef.current);
            }
            pointerFrameRef.current = requestAnimationFrame(() => {
              const bounds = heroMedia.getBoundingClientRect();
              const x =
                ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
              const y =
                ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;
              moveX(x);
              moveY(y);
            });
          };
          const handlePointerLeave = () => {
            moveX(0);
            moveY(0);
          };

          heroMedia.addEventListener("pointermove", handlePointerMove);
          heroMedia.addEventListener("pointerleave", handlePointerLeave);
          return () => {
            heroMedia.removeEventListener("pointermove", handlePointerMove);
            heroMedia.removeEventListener("pointerleave", handlePointerLeave);
          };
        },
      );

      let active = true;
      const refresh = () => {
        if (active) {
          ScrollTrigger.refresh();
        }
      };
      void document.fonts.ready.then(refresh);

      const heroImage = root.querySelector<HTMLImageElement>(
        ".home-hero img, .case-hero img, .about-route-hero img",
      );
      if (heroImage && !heroImage.complete) {
        heroImage.addEventListener("load", refresh, { once: true });
      }

      return () => {
        active = false;
        if (pointerFrameRef.current !== null) {
          cancelAnimationFrame(pointerFrameRef.current);
          pointerFrameRef.current = null;
        }
        heroImage?.removeEventListener("load", refresh);
        mediaQueries.revert();
      };
    },
    {
      dependencies: [pathname, reducedMotion],
      revertOnUpdate: true,
      scope: rootRef,
    },
  );

  return (
    <div className={styles.shell} data-motion-page ref={rootRef}>
      <div aria-hidden="true" className={styles.veil} data-page-veil />
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
