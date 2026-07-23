import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { artistProfile } from "@/content";
import {
  defaultSocialImage,
  siteDescription,
  siteTitle,
} from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { displayFont, editorialFont, monoFont } from "./fonts";
import "./routes.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "Arman Shaikh Portfolio",
  title: {
    default: siteTitle,
    template: "%s — Arman Shaikh",
  },
  description: siteDescription,
  authors: [{ name: artistProfile.name, url: siteUrl }],
  creator: artistProfile.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: artistProfile.name,
    locale: "en_IN",
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [defaultSocialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#070707",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl.toString()}#person`,
        name: artistProfile.name,
        jobTitle: artistProfile.title,
        email: artistProfile.email,
        telephone: artistProfile.phoneDisplay,
        url: siteUrl.toString(),
        image: new URL(artistProfile.portrait.src, siteUrl).toString(),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        sameAs: [artistProfile.artstation],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl.toString()}#website`,
        name: "Arman Shaikh Portfolio",
        description: siteDescription,
        url: siteUrl.toString(),
        inLanguage: "en-IN",
        author: { "@id": `${siteUrl.toString()}#person` },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
      </head>
      <body
        className={`${displayFont.variable} ${editorialFont.variable} ${monoFont.variable}`}
        id="top"
      >
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
