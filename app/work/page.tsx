import type { Metadata } from "next";
import { WorkArchive } from "@/components/work/work-archive";
import { SectionContainer, SectionLabel } from "@/components/ui";
import { workArchiveContent } from "@/content";

export const metadata: Metadata = {
  title: { absolute: "Selected Work — Arman Shaikh" },
  description: workArchiveContent.introduction,
  alternates: { canonical: "/work" },
};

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
