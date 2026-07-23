import { artistProfile } from "./artist";

export const homeContent = {
  profile: {
    label: "Profile",
    index: "01",
    heading: ["From first", "concept to", "final frame."],
    paragraphs: [
      "I’m Arman Shaikh, a 3D Artist and Generalist based in Pune, Maharashtra, India.",
      "My work spans the complete 3D production pipeline—from concept development and modeling to texturing, lighting, animation, rendering and final compositing.",
      "I create product visualizations, CGI advertisements, architectural visuals, immersive environments and cinematic animations for commercial and creative applications.",
    ],
    facts: [
      { label: "Based in", value: artistProfile.location },
      { label: "Experience", value: "4+ Years" },
      { label: "Current Role", value: "3D Generalist" },
      { label: "Current Studio", value: "Designimation Studio" },
    ],
  },
  pillars: [
    {
      title: "Objects",
      description:
        "Product visualization, hard-surface modeling, material development and product animation.",
      href: "/work/rode-microphone",
      cta: "Explore Product Work",
      media: "objects",
    },
    {
      title: "Spaces",
      description:
        "Architectural visualization, immersive environments, interior lighting and exterior storytelling.",
      href: "/work/interior-visualization",
      cta: "Explore Architectural Work",
      media: "spaces",
    },
    {
      title: "Motion",
      description:
        "Product animation, CGI advertisements, commercial films and anamorphic visuals.",
      href: "/work/product-animation",
      cta: "Explore Motion Work",
      media: "motion",
    },
  ],
  rode: {
    label: "Product Visualization",
    index: "02",
    heading: ["Detail,", "material", "and control."],
    displayTitle: ["RØDE Microphone", "Product Visualization Study"],
    cta: "View Case Study",
  },
  rover: {
    label: "Concept Visualization",
    index: "03",
    heading: ["Engineered", "for an", "unseen world."],
    displayTitle: ["Autonomous Rover", "Product Concept"],
    cta: "Explore the Rover",
  },
  showreel: {
    label: "Showreel",
    index: "04",
    heading: ["The full", "picture,", "in motion."],
    description:
      "A curated showreel featuring product visualization, CGI, architectural animation, environments and commercial motion work.",
    playLabel: "Play Showreel",
    dialogTitle: "Arman Shaikh — 3D Artist & Generalist Showreel",
  },
  interiors: {
    label: "Interior Visualization",
    index: "05",
    heading: ["Light that", "shapes", "the space."],
    displayTitle: "Interior Worlds",
    chapters: [
      {
        title: "Sunlit Rustic Interior",
        focus: "Natural light, atmosphere, aged materials and volumetric depth.",
      },
      {
        title: "Contemporary Bedroom",
        focus:
          "Interior lighting, furniture visualization, material balance and night ambience.",
      },
      {
        title: "Contemporary Living Space",
        focus:
          "Spatial composition, daylight, décor visualization and architectural presentation.",
      },
    ],
    cta: "Explore Interior Worlds",
  },
  motion: {
    label: "Motion Work",
    index: "06",
    heading: ["Visuals", "built to", "move."],
    description:
      "Product films, CGI advertisements, architectural animation, environments, anamorphic content and commercial motion.",
    cta: "View All Motion Work",
  },
  exteriors: {
    label: "Exterior Visualization",
    index: "07",
    heading: ["Architecture", "in context."],
    displayTitle: "Built Environments",
    cta: "Explore Built Environments",
  },
  capabilities: {
    label: "Capabilities",
    index: "08",
    heading: ["Complete", "3D production."],
    introduction:
      "From initial concept to final delivery, I contribute across the complete 3D production pipeline.",
  },
  software: {
    heading: ["Tools behind", "the work."],
    description:
      "A flexible production toolkit for modeling, visualization, real-time environments, animation and post-production.",
  },
  experience: {
    label: "Experience",
    index: "09",
    heading: ["Built through", "real production."],
  },
  about: {
    heading: ["Creativity,", "built with", "technical precision."],
    paragraphs: [
      "I’m Arman Shaikh, a 3D Artist and Generalist based in Pune, Maharashtra, India.",
      "With more than four years of professional industry experience, I create high-quality product visualizations, CGI advertisements, architectural visuals, immersive environments and cinematic animations.",
    ],
    primaryCta: "More About Arman",
    secondaryCta: "View ArtStation",
  },
  contact: {
    label: "Contact",
    index: "10",
    eyebrow: "Have an idea?",
    heading: ["Let’s turn it", "into a visual", "experience."],
    description:
      "For product visualization, CGI, architectural animation, environment creation or creative collaboration, get in touch directly.",
    actions: {
      project: "Start a Project",
      email: "Send Email",
      phone: "Call",
      artstation: "View ArtStation",
    },
  },
} as const;
