import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { YouTubeThumbnail } from "@/components/media";
import { SectionContainer } from "@/components/ui";
import { homeContent, motionCategories, stillProjects } from "@/content";
import { ArtworkImage } from "./artwork-image";

export function PillarsSection() {
  const objectsImage = stillProjects[1].images[2];
  const spacesImage = stillProjects[2].images[5];
  const motionVideo = motionCategories[0].videos[0];

  return (
    <section className="home-pillars home-section">
      <h2 className="visually-hidden">Objects, Spaces and Motion</h2>
      <SectionContainer className="home-pillars-grid">
        {homeContent.pillars.map((pillar, index) => (
          <article
            className={`home-pillar home-pillar--${pillar.media}`}
            key={pillar.title}
          >
            <Link
              aria-label={`${pillar.cta}: ${pillar.title}`}
              className="home-pillar-media"
              href={pillar.href}
              prefetch={false}
            >
              {index === 0 ? (
                <ArtworkImage
                  image={objectsImage}
                  sizes="(max-width: 768px) 100vw, 42vw"
                />
              ) : null}
              {index === 1 ? (
                <ArtworkImage
                  image={spacesImage}
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
              ) : null}
              {index === 2 ? (
                <YouTubeThumbnail
                  sizes="(max-width: 768px) 100vw, 100vw"
                  title={motionVideo.title}
                  youtubeId={motionVideo.youtubeId}
                />
              ) : null}
            </Link>
            <div className="home-pillar-copy">
              <p className="home-pillar-number">0{index + 1}</p>
              <div>
                <h2>{pillar.title}</h2>
                <p>{pillar.description}</p>
                <Link
                  className="home-inline-link"
                  href={pillar.href}
                  prefetch={false}
                >
                  <span>{pillar.cta}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </SectionContainer>
    </section>
  );
}
