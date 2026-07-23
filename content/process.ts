import { stillProjects } from "./still-projects";
import type { ProcessStage } from "@/types";

const [rode, rover, interiors, exteriors] = stillProjects;

export const processContent = {
  label: "Process / Production Pipeline",
  heading: ["From idea", "to final", "delivery."],
  introduction:
    "Every project moves through a considered production process that balances creative direction, visual quality and technical execution.",
  overviewHeading: ["A complete", "production pipeline."],
  overviewCopy:
    "Each stage supports the next, allowing creative direction, visual detail and technical execution to develop as one connected process.",
  relatedLabel: "Related project examples",
  relatedHeading: ["The process", "in finished work."],
  softwareLabel: "Production tools",
  softwareHeading: ["Tools across", "the pipeline."],
} as const;

export const processStages = [
  {
    index: "01",
    title: "Concept Development",
    description:
      "Understanding the objective, audience, visual direction, references and intended final experience.",
    image: rover.images[0],
  },
  {
    index: "02",
    title: "Modeling",
    description:
      "Building accurate products, architectural spaces, environments and supporting 3D assets.",
    image: rode.images[0],
  },
  {
    index: "03",
    title: "Texturing and Materials",
    description:
      "Developing surfaces, physical properties and visual detail to give every object and environment its own character.",
    image: rode.images[1],
  },
  {
    index: "04",
    title: "Lighting and Look Development",
    description:
      "Shaping atmosphere, depth, composition and visual focus through controlled lighting and look development.",
    image: interiors.images[0],
  },
  {
    index: "05",
    title: "Animation",
    description:
      "Bringing products, cameras, environments and graphic elements to life through purposeful movement.",
    image: rover.images[2],
  },
  {
    index: "06",
    title: "Rendering",
    description:
      "Producing high-quality final frames while balancing realism, visual quality and technical optimization.",
    image: exteriors.images[2],
  },
  {
    index: "07",
    title: "Post-Production",
    description:
      "Refining colour, effects, compositing and final delivery using Adobe After Effects and supporting tools.",
    image: interiors.images[5],
  },
] as const satisfies readonly ProcessStage[];
