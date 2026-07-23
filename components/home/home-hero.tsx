import Link from "next/link";
import { ArrowDown, Play } from "lucide-react";
import { ArtworkImage } from "./artwork-image";
import { artistProfile, heroContent, stillProjects } from "@/content";

export function HomeHero() {
  const microphone = stillProjects[0].cover;

  return (
    <section aria-labelledby="home-hero-title" className="home-hero">
      <div aria-hidden="true" className="home-hero-grid" />
      <div className="home-hero-copy">
        <p className="home-hero-name">{heroContent.name}</p>
        <h1 className="home-hero-title" id="home-hero-title">
          <span>3D Artist</span>
          <span>&amp; Generalist</span>
        </h1>
        <p className="home-hero-tagline">
          {heroContent.heading.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <p className="home-hero-summary">{heroContent.supportingText}</p>
        <div className="home-hero-actions">
          <Link className="home-primary-action" href="/work">
            <span>{heroContent.primaryCta}</span>
            <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />
          </Link>
          <a className="home-secondary-action" href="#showreel">
            <Play aria-hidden="true" fill="currentColor" size={13} />
            <span>{heroContent.secondaryCta}</span>
          </a>
        </div>
      </div>

      <div className="home-hero-media">
        <ArtworkImage
          className="home-hero-product"
          image={microphone}
          preload
          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 56vw, 48vw"
        />
        <p className="home-hero-media-note">
          <span>{stillProjects[0].category}</span>
          <span>{stillProjects[0].subtitle}</span>
        </p>
      </div>

      <dl className="home-hero-metadata">
        {heroContent.metadata.map((item) => (
          <div key={item}>
            <dt className="visually-hidden">Artist detail</dt>
            <dd>{item}</dd>
          </div>
        ))}
      </dl>

      <p className="visually-hidden">{artistProfile.experienceSummary}</p>
    </section>
  );
}
