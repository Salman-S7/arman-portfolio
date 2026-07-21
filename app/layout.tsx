import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";

export const metadata: Metadata = {
  title: { default: "Arman Shaikh — 3D Artist", template: "%s" },
  description: "Portfolio of Arman Shaikh, a 3D artist based in Pune, Maharashtra, creating digital worlds with depth and dimension since 2020.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body id="top"><SiteHeader />{children}<SiteFooter /></body>
    </html>
  );
}
