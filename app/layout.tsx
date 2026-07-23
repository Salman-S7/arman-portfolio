import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { displayFont, editorialFont, monoFont } from "./fonts";

export const metadata: Metadata = {
  title: {
    default: "Arman Shaikh — 3D Artist & Generalist",
    template: "%s — Arman Shaikh",
  },
  description:
    "Portfolio of Arman Shaikh, a 3D Artist and Generalist based in Pune, specializing in product visualization, CGI, architectural visualization, environments and cinematic animation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${displayFont.variable} ${editorialFont.variable} ${monoFont.variable}`}
        id="top"
      >
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
