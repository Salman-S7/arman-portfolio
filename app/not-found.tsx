import type { Metadata } from "next";
import Link from "next/link";
import { ArtworkImage } from "@/components/home/artwork-image";
import { SectionContainer, SectionLabel } from "@/components/ui";
import { notFoundContent } from "@/content";
import { defaultSocialImage } from "@/lib/metadata";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found — Arman Shaikh" },
  description: notFoundContent.description,
  robots: { index: false, follow: false },
  openGraph: {
    title: "Page Not Found — Arman Shaikh",
    description: notFoundContent.description,
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Page Not Found — Arman Shaikh",
    description: notFoundContent.description,
    images: [defaultSocialImage],
  },
};

export default function NotFound() {
  return (
    <main className="not-found-route">
      <SectionContainer className="not-found-grid">
        <div>
          <SectionLabel>{notFoundContent.label}</SectionLabel>
          <h1>
            {notFoundContent.heading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p>{notFoundContent.description}</p>
          <div className="not-found-actions">
            <Link href="/">{notFoundContent.homeCta}</Link>
            <Link href="/work">{notFoundContent.workCta}</Link>
          </div>
        </div>
        <figure>
          <ArtworkImage
            image={notFoundContent.image}
            preload
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </figure>
      </SectionContainer>
    </main>
  );
}
