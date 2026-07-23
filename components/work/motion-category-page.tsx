import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { VideoDialog } from "@/components/media";
import { SectionContainer, SectionLabel } from "@/components/ui";
import {
  motionCategories,
  motionPageContent,
  projectPageContent,
} from "@/content";
import type { MotionCategory, MotionVideo } from "@/types";
import { ProjectContactCta } from "./project-structure";

function VideoCard({
  video,
  index,
  featured = false,
}: {
  video: MotionVideo;
  index: number;
  featured?: boolean;
}) {
  return (
    <article className={featured ? "motion-video motion-video--featured" : "motion-video"}>
      <VideoDialog
        playLabel={motionPageContent.playLabel}
        sizes={featured ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
        title={video.title}
        variant={featured ? "featured" : "card"}
        youtubeId={video.youtubeId}
      />
      <div className="motion-video-meta">
        <span>0{index + 1}</span>
        <h2>{video.title}</h2>
        <code>{video.youtubeId}</code>
      </div>
    </article>
  );
}

export function MotionCategoryPage({
  category,
}: {
  category: MotionCategory;
}) {
  const index = motionCategories.findIndex(
    (item) => item.slug === category.slug,
  );
  const previous =
    motionCategories[(index - 1 + motionCategories.length) % motionCategories.length];
  const next = motionCategories[(index + 1) % motionCategories.length];
  const [featured, ...remaining] = category.videos;

  return (
    <main className="motion-page" data-accent={category.accent}>
      <header className="motion-category-hero">
        <SectionContainer>
          <SectionLabel>{motionPageContent.pageLabel}</SectionLabel>
          <div className="motion-category-heading">
            <h1>
              {category.title.split(" ").map((word) => (
                <span key={word}>{word}</span>
              ))}
            </h1>
            <div>
              <p>{category.description}</p>
              <span>
                {category.videos.length}{" "}
                {category.videos.length === 1 ? "video" : "videos"}
              </span>
            </div>
          </div>
        </SectionContainer>
      </header>

      <section aria-labelledby="featured-film-heading" className="motion-featured">
        <SectionContainer>
          <p className="motion-section-label" id="featured-film-heading">
            {motionPageContent.featuredLabel}
          </p>
          <VideoCard featured index={0} video={featured} />
        </SectionContainer>
      </section>

      {remaining.length ? (
        <section aria-labelledby="more-films-heading" className="motion-grid-section">
          <SectionContainer>
            <h2 className="motion-section-label" id="more-films-heading">
              {motionPageContent.remainingLabel}
            </h2>
            <div className="motion-video-grid">
              {remaining.map((video, videoIndex) => (
                <VideoCard
                  index={videoIndex + 1}
                  key={video.youtubeId}
                  video={video}
                />
              ))}
            </div>
          </SectionContainer>
        </section>
      ) : null}

      <nav aria-label="Motion category navigation" className="case-navigation">
        <Link href={`/work/${previous.slug}`} prefetch={false}>
          <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.5} />
          <span>
            <small>{projectPageContent.previousLabel}</small>
            {previous.title}
          </span>
        </Link>
        <Link className="case-navigation-return" href="/work">
          {motionPageContent.returnLabel}
        </Link>
        <Link href={`/work/${next.slug}`} prefetch={false}>
          <span>
            <small>{projectPageContent.nextLabel}</small>
            {next.title}
          </span>
          <ArrowRight aria-hidden="true" size={18} strokeWidth={1.5} />
        </Link>
      </nav>
      <ProjectContactCta />
    </main>
  );
}
