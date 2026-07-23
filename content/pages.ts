import { artistProfile } from "./artist";
import { contactDetails } from "./contact";
import { stillProjects } from "./still-projects";

export const workArchiveContent = {
  label: "Work / Selected Portfolio",
  heading: ["Products.", "Spaces.", "Motion."],
  introduction:
    "Explore product visualization, CGI, architectural work, environments and cinematic animation by Arman Shaikh.",
  groups: { stills: "Stills", motion: "Motion" },
  filters: [
    { value: "all", label: "All" },
    { value: "product", label: "Product" },
    { value: "cgi", label: "CGI" },
    { value: "architecture", label: "Architecture" },
    { value: "environment", label: "Environment" },
    { value: "motion", label: "Motion" },
  ],
  stillCta: "View Project",
  motionCta: "Explore Category",
} as const;

export const projectPageContent = {
  independentStudyLabel: "Independent visualization study.",
  capabilitiesLabel: "Capabilities",
  returnLabel: "Return to Work",
  previousLabel: "Previous",
  nextLabel: "Next",
  metadataTitles: {
    "rode-microphone": "RØDE Microphone Visualization — Arman Shaikh",
    "autonomous-rover": "Autonomous Rover — Arman Shaikh",
    "interior-visualization": "Interior Worlds — Arman Shaikh",
    "exterior-visualization": "Built Environments — Arman Shaikh",
  },
  rode: {
    pageLabel: "Product Visualization / Study",
    heading: ["RØDE", "Microphone"],
    galleryLabels: {
      grille: "Material and mesh detail",
      light: "Light studio study",
      controls: "Control-panel detail",
      pair: "Dark and light studies",
    },
    comparison: {
      label: "Dark / Light Study",
      description:
        "The same product explored through two contrasting studio-lighting treatments.",
      beforeLabel: "Dark Studio",
      afterLabel: "Light Studio",
    },
  },
  rover: {
    pageLabel: "Concept Visualization",
    heading: ["Autonomous", "Rover"],
    galleryLabels: {
      environment: "Environmental presentation",
      comparison: "Front and rear studies",
      top: "Top view",
      strip: "Four-view study",
    },
    explorer: {
      label: "Viewpoint Explorer",
      description: "Four rendered perspectives of the autonomous rover concept.",
      viewpoints: [
        { id: "environment", label: "Environmental three-quarter" },
        { id: "front", label: "Front three-quarter" },
        { id: "rear", label: "Rear three-quarter" },
        { id: "top", label: "Top view" },
      ],
    },
  },
  interiors: {
    pageLabel: "Architectural Visualization",
    heading: ["Interior", "Worlds"],
    chapters: [
      {
        index: "01",
        title: "Sunlit Rustic Interior",
        description:
          "Natural light, atmosphere, aged materials and volumetric depth.",
      },
      {
        index: "02",
        title: "Contemporary Bedroom",
        description:
          "Interior lighting, furniture visualization, material balance and night ambience.",
      },
      {
        index: "03",
        title: "Contemporary Living Space",
        description:
          "Spatial composition, daylight, décor visualization and architectural presentation.",
      },
    ],
  },
  exteriors: {
    pageLabel: "Exterior Visualization",
    heading: ["Built", "Environments"],
    dayLabel: "Day",
    nightLabel: "Night",
    galleryLabels: {
      pair: "Modern villa — day and night",
      residence: "Residential visualization",
      entrance: "Development entrance",
      street: "Architecture in street context",
      corporate: "Landscaped corporate courtyard",
    },
    comparison: {
      label: "Day / Night Study",
      description:
        "A single architectural composition examined across changing light, atmosphere, and time of day.",
      alignmentNote:
        "Presented side by side because the supplied day and night renders use different framing.",
    },
  },
  contact: {
    label: "Project enquiry",
    heading: ["Have a project", "in mind?"],
    description:
      "For product visualization, CGI, architectural animation, environment creation or creative collaboration, get in touch directly.",
    cta: "Start a Project",
  },
} as const;

export const motionPageContent = {
  pageLabel: "Motion Category",
  featuredLabel: "Featured film",
  remainingLabel: "More in this category",
  playLabel: "Play Film",
  returnLabel: "Return to Work",
} as const;

export const aboutPageContent = {
  label: "About / Arman Shaikh",
  heading: ["Creativity,", "built with", "technical precision."],
  factsLabel: "Profile",
  biographyLabel: "Biography",
  softwareLabel: "Software",
  skillsLabel: "Core skills and capabilities",
  journeyLabel: "Professional journey",
  journeyHeading: ["Built through", "real production."],
  showreelLabel: "Showreel",
  showreelHeading: ["The work,", "in motion."],
  selectedLabel: "Selected work",
  selectedHeading: ["Objects and", "spaces."],
  facts: [
    { label: "Name", value: artistProfile.name },
    { label: "Role", value: artistProfile.title },
    { label: "Based in", value: artistProfile.location },
    { label: "Experience", value: "4+ years of professional experience" },
    { label: "Current role", value: "3D Generalist" },
    { label: "Current studio", value: "Designimation Studio" },
  ],
  selectedProjects: [stillProjects[0], stillProjects[2]],
} as const;

export const contactPageContent = {
  label: "Contact / Start a Project",
  heading: ["Let’s build", "the next", "visual experience."],
  informationLabel: "Direct contact",
  formLabel: "Project requirements",
  endpointNotice:
    "Online form delivery requires NEXT_PUBLIC_CONTACT_FORM_ENDPOINT. Until it is configured, no message will be sent through this form.",
  emailFallback: `Email ${contactDetails.email} directly`,
  fields: {
    name: "Name",
    email: "Email",
    company: "Company or Studio",
    projectType: "Project Type",
    budget: "Budget Range — optional",
    timeline: "Timeline — optional",
    details: "Project Details",
  },
  placeholders: {
    details:
      "Share the project objective, intended deliverables and any useful context.",
  },
  requiredLabel: "Required",
  chooseProjectType: "Choose a project type",
  validationSummary: "Please review the highlighted fields.",
  validationMessages: {
    name: "Enter your name.",
    email: "Enter a valid email address.",
    projectType: "Choose a project type.",
    details: "Describe the project requirements.",
  },
  submittingMessage: "Sending your project requirements…",
  successMessage:
    "Your project requirements were sent successfully. Arman will respond using the email address you provided.",
  failureMessage:
    "The form could not send your message. No message was sent. Please use the direct email link instead.",
  unconfiguredMessage:
    "Online form delivery is not configured. No message was sent. Please use the direct email link instead.",
} as const;

export const notFoundContent = {
  label: "Error / 404",
  heading: ["This frame", "does not", "exist."],
  description:
    "The page may have moved, changed or disappeared beyond the edge of the composition.",
  homeCta: "Return Home",
  workCta: "Explore Work",
  image: stillProjects[1].images[0],
} as const;
