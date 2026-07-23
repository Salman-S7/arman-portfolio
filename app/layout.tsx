import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { getSiteUrl } from "@/lib/site-url";
import { displayFont, editorialFont, monoFont } from "./fonts";
import "./routes.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Arman Shaikh — 3D Artist & Generalist",
    template: "%s — Arman Shaikh",
  },
  description:
    "Portfolio of Arman Shaikh, a 3D Artist and Generalist based in Pune, specializing in product visualization, CGI, architectural visualization, environments and cinematic animation.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Arman Shaikh — 3D Artist & Generalist",
    description:
      "Portfolio of Arman Shaikh, a 3D Artist and Generalist based in Pune, specializing in product visualization, CGI, architectural visualization, environments and cinematic animation.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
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
