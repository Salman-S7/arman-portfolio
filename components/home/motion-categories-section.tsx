import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { YouTubeThumbnail } from "@/components/media";
import { SectionContainer, TextLink } from "@/components/ui";
import { homeContent, motionCategories } from "@/content";
import { HomeSectionHeading } from "./home-section-heading";

export function MotionCategoriesSection() {
  const { motion } = homeContent;

  return (
    <section
      aria-labelledby="motion-heading"
      className="home-motion home-section"
      data-accent="gold"
    >
      <SectionContainer>
        <div className="home-motion-heading-row">
          <HomeSectionHeading
            heading={motion.heading}
            headingId="motion-heading"
            index={motion.index}
            label={motion.label}
          />
          <p>{motion.description}</p>
        </div>

        <div className="home-motion-grid">
          {motionCategories.map((category, index) => {
            const featuredVideo = category.videos[0];

            return (
              <article
                className={`home-motion-card home-motion-card--${index + 1}`}
                data-accent={category.accent}
                key={category.slug}
              >
                <Link
                  aria-label={`Explore ${category.title}`}
                  className="home-motion-media"
                  href={`/work/${category.slug}`}
                  prefetch={false}
                >
                  <YouTubeThumbnail
                    sizes="(max-width: 768px) 100vw, 48vw"
                    title={featuredVideo.title}
                    youtubeId={featuredVideo.youtubeId}
                  />
                </Link>
                <div className="home-motion-card-copy">
                  <p>0{index + 1}</p>
                  <div>
                    <h3>{category.title}</h3>
                    <span>
                      {category.videos.length}{" "}
                      {category.videos.length === 1 ? "film" : "films"}
                    </span>
                  </div>
                  <Link
                    aria-label={`View ${category.title}`}
                    href={`/work/${category.slug}`}
                    prefetch={false}
                  >
                    <ArrowUpRight
                      aria-hidden="true"
                      size={20}
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="home-section-cta">
          <TextLink href="/work">{motion.cta}</TextLink>
        </div>
      </SectionContainer>
    </section>
  );
}
