import { WorkArchive } from "@/components/work/work-archive";
import { SectionContainer, SectionLabel } from "@/components/ui";
import { workArchiveContent } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Selected Work — Arman Shaikh",
  description: workArchiveContent.introduction,
  path: "/work",
});

export default function WorkPage() {
  return (
    <main className="work-page">
      <header className="route-hero work-archive-hero">
        <SectionContainer>
          <SectionLabel>{workArchiveContent.label}</SectionLabel>
          <div className="route-hero-grid">
            <h1>
              {workArchiveContent.heading.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{workArchiveContent.introduction}</p>
          </div>
        </SectionContainer>
      </header>
      <SectionContainer className="work-archive">
        <WorkArchive />
      </SectionContainer>
    </main>
  );
}
