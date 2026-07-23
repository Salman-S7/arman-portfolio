import type { MetadataRoute } from "next";
import { motionCategories, stillProjects } from "@/content";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const staticPaths = ["/", "/work", "/about", "/process", "/contact"];
  const workPaths = [
    ...stillProjects.map((project) => `/work/${project.slug}`),
    ...motionCategories.map((category) => `/work/${category.slug}`),
  ];

  return [...staticPaths, ...workPaths].map((path) => ({
    url: new URL(path, origin).toString(),
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path === "/work" ? 0.9 : 0.7,
  }));
}
