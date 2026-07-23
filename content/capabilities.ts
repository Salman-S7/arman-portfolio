import type { CapabilityGroup } from "@/types";

export const coreSkills = [
  "3D Modeling",
  "Product Visualization",
  "Product Animation",
  "CGI & VFX",
  "Architectural Visualization",
  "Architectural Animation",
  "Environment Creation",
  "Lighting & Look Development",
  "Texturing & Material Creation",
  "Rendering",
  "Motion Graphics",
  "Post-Production",
] as const;

export const capabilityGroups = [
  {
    id: "create",
    title: "Create",
    capabilities: [
      "Concept Development",
      "3D Modeling",
      "Product Visualization",
      "Architectural Visualization",
      "Environment Creation",
    ],
  },
  {
    id: "surface",
    title: "Surface",
    capabilities: ["Texturing", "Material Creation", "Look Development"],
  },
  {
    id: "illuminate",
    title: "Illuminate",
    capabilities: ["Lighting", "Rendering", "Visual Composition"],
  },
  {
    id: "move",
    title: "Move",
    capabilities: [
      "Product Animation",
      "Architectural Animation",
      "CGI & VFX",
      "Motion Graphics",
      "Post-Production",
    ],
  },
] as const satisfies readonly CapabilityGroup[];
