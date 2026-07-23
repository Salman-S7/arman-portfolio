"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import type { ComparisonConfig } from "@/types";
import styles from "./image-comparison.module.css";

type ImageComparisonProps = {
  config: ComparisonConfig;
  description: string;
  label: string;
};

export function ImageComparison({
  config,
  description,
  label,
}: ImageComparisonProps) {
  const isEnhanced = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const [position, setPosition] = useState(config.initialPosition ?? 50);

  return (
    <section
      aria-labelledby="image-comparison-heading"
      className={styles.study}
      data-enhanced={isEnhanced}
    >
      <header>
        <p>{label}</p>
        <div>
          <h2 id="image-comparison-heading">{label}</h2>
          <p>{description}</p>
        </div>
      </header>
      <div className={styles.frame}>
        <figure className={styles.before}>
          <div className={styles.media}>
            <Image
              alt={config.before.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              src={config.before.src}
              style={{
                objectFit: "contain",
                objectPosition: config.before.objectPosition,
              }}
            />
          </div>
          <figcaption>{config.beforeLabel}</figcaption>
        </figure>
        <figure
          className={styles.after}
          style={
            isEnhanced
              ? { clipPath: `inset(0 0 0 ${position}%)` }
              : undefined
          }
        >
          <div className={styles.media}>
            <Image
              alt={config.after.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              src={config.after.src}
              style={{
                objectFit: "contain",
                objectPosition: config.after.objectPosition,
              }}
            />
          </div>
          <figcaption>{config.afterLabel}</figcaption>
        </figure>
        {isEnhanced ? (
          <>
            <div
              aria-hidden="true"
              className={styles.divider}
              style={{ left: `${position}%` }}
            />
            <input
              aria-label={`${config.beforeLabel} and ${config.afterLabel} comparison`}
              aria-valuetext={`${Math.round(position)} percent ${config.beforeLabel}, ${100 - Math.round(position)} percent ${config.afterLabel}`}
              className={styles.range}
              max="100"
              min="0"
              onChange={(event) => setPosition(Number(event.currentTarget.value))}
              type="range"
              value={position}
            />
            <div aria-hidden="true" className={styles.overlayLabels}>
              <span>{config.beforeLabel}</span>
              <span>{config.afterLabel}</span>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
