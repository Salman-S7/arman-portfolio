export type ProjectAccent =
  | "gold"
  | "cool-blue"
  | "warm-amber"
  | "daylight"
  | "black";

export type ArtistProfile = {
  name: string;
  title: string;
  location: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  artstation: string;
  showreelUrl: string;
  showreelYoutubeId: string;
  experienceSummary: string;
  biography: readonly string[];
  portrait: ImageAsset;
  software: readonly string[];
  skills: readonly string[];
};

export type ExperienceEntry = {
  id: string;
  organization?: string;
  role: string;
  period: string;
  description: readonly string[];
  isCurrent?: boolean;
};

export type CapabilityGroup = {
  id: string;
  title: string;
  capabilities: readonly string[];
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  role?: string;
  objectPosition?: string;
};

export type GalleryImage = {
  image: ImageAsset;
  caption: string;
  chapter?: string;
};

export type ComparisonConfig = {
  before: ImageAsset;
  after: ImageAsset;
  beforeLabel: string;
  afterLabel: string;
  initialPosition?: number;
};

export type Viewpoint = {
  id: string;
  label: string;
  image: ImageAsset;
};

export type StillProject = {
  kind: "still";
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  capabilities: readonly string[];
  cover: ImageAsset;
  images: readonly ImageAsset[];
  accent: ProjectAccent;
};

export type MotionVideo = {
  title: string;
  youtubeId: string;
};

export type MotionCategory = {
  kind: "motion";
  slug: string;
  title: string;
  description: string;
  videos: readonly MotionVideo[];
  accent: ProjectAccent;
};

export type NavigationItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ContactDetails = {
  name: string;
  title: string;
  location: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  artstation: string;
};

export type ProjectMetadataItem = {
  label: string;
  value: string;
};

export type ProcessStage = {
  index: string;
  title: string;
  description: string;
  image: ImageAsset;
};

export type WorkFilter =
  | "all"
  | "product"
  | "cgi"
  | "architecture"
  | "environment"
  | "motion";
