import { coreSkills } from "./capabilities";
import { software } from "./software";
import type { ArtistProfile, ImageAsset } from "@/types";

export const artistPortrait = {
  src: "/images/arman-shaikh.jpg",
  alt: "Arman Shaikh seated in a dark suit and white shirt, looking to the left.",
  width: 908,
  height: 904,
  aspectRatio: "227 / 226",
  role: "Professional portrait",
  objectPosition: "center",
} as const satisfies ImageAsset;

export const artistProfile = {
  name: "Arman Shaikh",
  title: "3D Artist & Generalist",
  location: "Pune, Maharashtra, India",
  email: "armanshaikh3d@gmail.com",
  phoneDisplay: "+91 87887 49294",
  phoneHref: "tel:+918788749294",
  artstation: "https://www.artstation.com/hod_arman",
  showreelUrl: "https://youtu.be/5EYPrzdNaF0",
  showreelYoutubeId: "5EYPrzdNaF0",
  experienceSummary: "More than four years of professional industry experience",
  biography: [
    "Hi, I’m Arman Shaikh, a 3D Artist and Generalist based in Pune, Maharashtra, India.",
    "With more than four years of professional industry experience, I specialize in creating high-quality 3D product visualizations, CGI advertisements, architectural visualizations, immersive environments and cinematic animations.",
    "My work spans the complete 3D production pipeline—from concept development and modeling to texturing, lighting, animation, rendering and post-production.",
    "I primarily work with Blender, Autodesk 3ds Max and Unreal Engine 5, supported by Adobe After Effects and Spline.",
    "Whether the goal is a product launch, architectural walkthrough, commercial CGI film or real-time interactive experience, I focus on creating visuals that communicate clearly, tell compelling stories and leave a lasting impression.",
    "I’m passionate about innovation and continuous learning, and I regularly explore new tools, workflows and visual techniques. Every project is an opportunity to transform an idea into a polished and engaging visual experience.",
  ],
  portrait: artistPortrait,
  software,
  skills: coreSkills,
} as const satisfies ArtistProfile;

export const heroContent = {
  name: "Arman Shaikh",
  title: "3D Artist & Generalist",
  heading: ["Products. Spaces. Stories.", "Brought to life in 3D."],
  supportingText:
    "With more than four years of professional industry experience, I create high-quality product visualizations, CGI advertisements, architectural visuals, immersive environments and cinematic animations.",
  primaryCta: "Explore Selected Work",
  secondaryCta: "Play Showreel",
  metadata: [
    "Pune, India",
    "4+ Years of Experience",
    "Available for Creative Projects",
  ],
} as const;
