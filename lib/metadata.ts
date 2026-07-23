import type { Metadata } from "next";

export const siteTitle = "Arman Shaikh — 3D Artist & Generalist";
export const siteDescription =
  "Portfolio of Arman Shaikh, a 3D Artist and Generalist based in Pune, specializing in product visualization, CGI, architectural visualization, environments and cinematic animation.";

export const defaultSocialImage = {
  url: "/images/arman-shaikh-social.jpg",
  width: 1200,
  height: 630,
  alt: "Arman Shaikh, 3D Artist and Generalist, alongside a dark microphone visualization.",
} as const;

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
}: PageMetadataOptions): Metadata {
  const socialImage = image
    ? {
        url: image,
        alt: imageAlt ?? title,
      }
    : defaultSocialImage;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Arman Shaikh",
      locale: "en_IN",
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
