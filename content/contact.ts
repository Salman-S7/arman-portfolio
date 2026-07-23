import { artistProfile } from "./artist";
import type { ContactDetails } from "@/types";

export const contactDetails = {
  name: artistProfile.name,
  title: artistProfile.title,
  location: artistProfile.location,
  email: artistProfile.email,
  phoneDisplay: artistProfile.phoneDisplay,
  phoneHref: artistProfile.phoneHref,
  artstation: artistProfile.artstation,
} as const satisfies ContactDetails;

export const contactContent = {
  heading: ["Let’s build", "the next", "visual experience."],
  introduction:
    "For product visualization, CGI, architectural animation, environment creation, commercial content or creative collaboration, share the project requirements below.",
  submitLabel: "Start the Conversation",
  projectTypes: [
    "Product Visualization",
    "Product Animation",
    "CGI Advertisement",
    "Architectural Visualization",
    "Architectural Animation",
    "Environment Creation",
    "Commercial Project",
    "Other",
  ],
} as const;
