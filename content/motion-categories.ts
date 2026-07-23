import type { MotionCategory } from "@/types";

export const motionCategories = [
  {
    kind: "motion",
    slug: "product-animation",
    title: "Product Animation",
    description:
      "Product films and animated visual studies created to communicate form, function, material and visual identity through motion.",
    videos: [
      { title: "Product Animation Short", youtubeId: "3ECPPMq79T4" },
      { title: "Clothing Ad", youtubeId: "wvDYkauiQGY" },
      { title: "Product Animation 1", youtubeId: "zsoERsQpmlc" },
      { title: "Product Animation 2", youtubeId: "hVaUZF9qQqc" },
      { title: "New Product Animation", youtubeId: "EGFMMMTbtE8" },
      { title: "Logo Reveal", youtubeId: "k2Wy3gsv3ys" },
    ],
    accent: "gold",
  },
  {
    kind: "motion",
    slug: "environment",
    title: "Environment",
    description:
      "Digital environments and moving visual studies focused on atmosphere, scale, space and cinematic presentation.",
    videos: [
      { title: "Environment Short 1", youtubeId: "WJXiwL-TS3M" },
      { title: "Environment Video", youtubeId: "0dX5h1LmQto" },
      { title: "Environment 1", youtubeId: "eOhYayPizpU" },
      { title: "Environment 2", youtubeId: "Tn2z5bySFdA" },
      { title: "Environment 3", youtubeId: "Atq1uj9ieJk" },
    ],
    accent: "cool-blue",
  },
  {
    kind: "motion",
    slug: "cgi",
    title: "CGI",
    description:
      "CGI advertisements and visual experiments combining digital objects, environments, effects and commercial storytelling.",
    videos: [
      { title: "Ad CGI", youtubeId: "ZuYhijAJkkU" },
      { title: "CGI Short", youtubeId: "RylcX8bW50Y" },
      { title: "CGI 1", youtubeId: "0zvx0yjbBMc" },
      { title: "CGI 2", youtubeId: "7NfhxXTGzXI" },
      { title: "CGI 3", youtubeId: "u_ZWQbeOgVY" },
    ],
    accent: "gold",
  },
  {
    kind: "motion",
    slug: "architectural-animation",
    title: "Architectural Animation",
    description:
      "Animated architectural experiences that communicate space, structure, lighting and movement through built environments.",
    videos: [
      { title: "New Architectural Animation", youtubeId: "8ZvlSd-FlPg" },
      { title: "Architectural Animation", youtubeId: "HehREnVoj5U" },
      { title: "Architectural Animation 2", youtubeId: "-3WO4o6iwZo" },
    ],
    accent: "warm-amber",
  },
  {
    kind: "motion",
    slug: "anamorphic",
    title: "Anamorphic",
    description:
      "Perspective-driven motion visuals designed to create depth, illusion and visual impact beyond the conventional frame.",
    videos: [
      { title: "Anamorphic Video 2", youtubeId: "vv0LO-S68HM" },
      { title: "Anamorphic Video", youtubeId: "wVL2QRKuRds" },
    ],
    accent: "cool-blue",
  },
  {
    kind: "motion",
    slug: "commercial",
    title: "Commercial",
    description:
      "Commercial visual content combining cinematic presentation, CGI and purposeful motion.",
    videos: [{ title: "Commercial 1", youtubeId: "GpDcQhduvOo" }],
    accent: "black",
  },
] as const satisfies readonly MotionCategory[];

export const motionVideoCount = motionCategories.reduce(
  (total, category) => total + category.videos.length,
  0,
);

export function getMotionCategory(slug: string) {
  return motionCategories.find((category) => category.slug === slug);
}
