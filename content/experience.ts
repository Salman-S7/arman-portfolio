import type { ExperienceEntry } from "@/types";

export const experience = [
  {
    id: "freelance-3d-artist",
    role: "Freelance 3D Artist",
    period: "January 2022 – October 2022",
    description: [
      "Started my professional journey as a freelance 3D artist, delivering product visualizations, CGI content and animation projects for clients across multiple industries while building a strong foundation in professional 3D production workflows.",
    ],
  },
  {
    id: "nits-vadodara",
    organization: "NITS Vadodara",
    role: "3D Artist",
    period: "October 2022 – April 2023",
    description: [
      "Worked on commercial visualization projects, creating high-quality 3D assets, environments, lighting setups and animations while collaborating with cross-functional creative teams.",
    ],
  },
  {
    id: "clever-minds",
    organization: "Clever Minds",
    role: "Senior 3D Artist",
    period: "April 2023 – September 2025",
    description: [
      "Led the development of premium product visualizations, CGI advertisements, architectural animations and creative marketing content. Collaborated closely with designers, marketers and clients to deliver visually engaging commercial projects.",
    ],
  },
  {
    id: "designimation-studio",
    organization: "Designimation Studio",
    role: "3D Generalist",
    period: "October 2025 – Present",
    description: [
      "Currently working across the complete 3D production pipeline—from concept development and modeling to texturing, lighting, animation, rendering and final compositing.",
      "The work includes product visualizations, CGI advertisements, architectural renderings, immersive environments and cinematic animations.",
    ],
    isCurrent: true,
  },
] as const satisfies readonly ExperienceEntry[];
