import { artistProfile } from "./artist";
import type { NavigationItem } from "@/types";

export const primaryNavigation = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
  {
    label: "ArtStation",
    href: artistProfile.artstation,
    external: true,
  },
] as const satisfies readonly NavigationItem[];

export const brandNavigation = {
  label: "ARMAN.",
  href: "/",
} as const satisfies NavigationItem;

export const projectNavigation = {
  label: "Start a Project",
  href: "/contact",
} as const satisfies NavigationItem;
