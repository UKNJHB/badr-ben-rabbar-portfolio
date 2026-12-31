/**
 * Language-independent verified portfolio metadata, asset paths, and external URLs.
 * Every LinkedIn URN below was verified against its Snowflake timestamp and PDF screenshot.
 */
export const projectSlugs = [
  "smart-datacenter",
  "clinic-suivi",
  "noor-smart-vision",
  "medical-network-infrastructure",
  "universal-ai-workforce",
  "honeypot-infrastructure",
  "python-learning-lab",
] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export type ProjectStatusKey = "completed" | "in_progress" | "concept";

export interface ProjectMeta {
  slug: ProjectSlug;
  primary: boolean;
  statusKey: ProjectStatusKey;
  image?: string;
  imageFit?: "cover" | "contain";
  imageBg?: "default" | "dark" | "light" | "indigo" | "charcoal";
  gallery?: string[];
  imageIsEvidence: boolean;
  github?: string;
  liveUrl?: string;
  linkedinUrn?: string;
  linkedinUrl?: string;
}

export const projects: ProjectMeta[] = [
  {
    slug: "smart-datacenter",
    primary: true,
    statusKey: "completed",
    image: "/assets/aistudio/image_11c177a4.png",
    imageFit: "contain",
    gallery: ["/assets/aistudio/image_531218e1.png"],
    imageIsEvidence: false,
    github: "https://github.com/UKNJHB/PFM105.Smart-Datacenter-Self-Healing",
    linkedinUrn: "urn:li:ugcPost:7462261434413064192",
  },
  {
    slug: "clinic-suivi",
    primary: true,
    statusKey: "completed",
    image: "/assets/aistudio/image_e5da60cb.png",
    imageFit: "cover",
    gallery: ["/assets/aistudio/image_7a151f6c.png"],
    imageIsEvidence: true,
    linkedinUrn: "urn:li:ugcPost:7538561655983476737",
  },
  {
    slug: "noor-smart-vision",
    primary: true,
    statusKey: "in_progress",
    image: "/assets/aistudio/image_2ee52425.png",
    imageFit: "contain",
    imageBg: "dark",
    imageIsEvidence: false,
    linkedinUrl: "https://www.linkedin.com/company/noor-smart-vision-assistant",
  },
  {
    slug: "medical-network-infrastructure",
    primary: true,
    statusKey: "completed",
    image: "/assets/aistudio/image_0fe1d3ae.png",
    imageFit: "contain",
    imageIsEvidence: false,
    github: "https://github.com/UKNJHB/SMC-Cisco-Project",
    linkedinUrn: "urn:li:ugcPost:7425642668006744064",
  },
  {
    slug: "universal-ai-workforce",
    primary: true,
    statusKey: "in_progress",
    image: "/assets/aistudio/Screenshot_2026-12-31_153145_338fd807.png",
    imageFit: "contain",
    imageBg: "charcoal",
    imageIsEvidence: false,
    github: "https://github.com/UKNJHB/universal-ai-workforce",
    liveUrl: "https://udify.app/workflow/CB6tdUgB3DI8Lu1l",
  },
  {
    slug: "honeypot-infrastructure",
    primary: false,
    statusKey: "completed",
    image: "/assets/aistudio/image_8620c131.png",
    imageFit: "contain",
    imageBg: "light",
    imageIsEvidence: false,
  },
  {
    slug: "python-learning-lab",
    primary: false,
    statusKey: "completed",
    image: "/assets/aistudio/image_f57448ed.png",
    imageFit: "contain",
    imageBg: "indigo",
    imageIsEvidence: false,
    github: "https://github.com/UKNJHB/my-python-projects",
    liveUrl: "https://uknjhb.github.io/my-python-projects/",
    linkedinUrn: "urn:li:ugcPost:7443052634430873601",
  },
];

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}

export function linkedinPostUrl(urn: string): string {
  return `https://www.linkedin.com/feed/update/${urn}`;
}

export type ExperienceCategory =
  | "all"
  | "hackathons"
  | "conferences"
  | "leadership"
  | "entrepreneurship"
  | "community";

export interface ExperienceMeta {
  id: string;
  category: Exclude<ExperienceCategory, "all">;
  image?: string;
  imageAspect?: "landscape" | "square" | "banner";
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  linkedinUrn?: string;
  secondaryLinkedinUrn?: string;
  github?: string;
}

/**
 * Verified Snowflake URN mapping from uploaded LinkedIn PDF:
 * - 7447321410701651968: EST Laâyoune Web Platform Development Challenge
 * - 7517939121693302784 (2026-10-19): LCOY Morocco 2026 4-day reflection
 * - 7517945888951119873 (2026-10-19): LCOY Morocco 2026 Official Delegate certificate (Page 1)
 * - 7518056413789847552 (2026-10-19): LCOY Mock COP representing Egypt (Page 7)
 * - 7521649785833984000 (2026-10-29): ASCIC 2026 Hackathon (Page 6)
 * - 7528494437384122368 (2026-11-17): AI & Human Rights – CIDH Africa (Page 5)
 * - 7538561655983476737 (2026-12-15): Clinic Suivi PIE entrepreneurial project (Page 4)
 * - 7539396502272495616 (2026-12-17): AUSIM Regional Connect 2026 (Page 3)
 * - 7539771017242607617 (2026-12-18): MasterClass AI – L'IA, de l'outil au système (Page 2)
 */
export const experiences: ExperienceMeta[] = [
  {
    id: "masterclass-ai-2026",
    category: "conferences",
    image: "/assets/experiences/ausim-masterclass-ai-2026.png",
    imageAspect: "landscape",
    imagePosition: "object-center",
    linkedinUrn: "urn:li:ugcPost:7539771017242607617",
  },
  {
    id: "ausim-regional-connect-2026",
    category: "conferences",
    image: "/assets/aistudio/image_a9054739.png",
    imageAspect: "square",
    imageFit: "contain",
    linkedinUrn: "urn:li:ugcPost:7539396502272495616",
  },
  {
    id: "clinic-suivi-pie-2026",
    category: "entrepreneurship",
    image: "/assets/aistudio/image_17b268bc.png",
    imageAspect: "square",
    imageFit: "contain",
    linkedinUrn: "urn:li:ugcPost:7538561655983476737",
  },
  {
    id: "cidh-ai-human-rights-2026",
    category: "conferences",
    image: "/assets/aistudio/image_9924103e.png",
    imageAspect: "square",
    imagePosition: "object-center",
    linkedinUrn: "urn:li:ugcPost:7528494437384122368",
  },
  {
    id: "ascic-2026",
    category: "hackathons",
    image: "/assets/experiences/ascic-2026-hackathon.png",
    imageAspect: "landscape",
    imagePosition: "object-center",
    linkedinUrn: "urn:li:ugcPost:7521649785833984000",
  },
  {
    id: "lcoy-mock-cop-2026",
    category: "leadership",
    image: "/assets/aistudio/image_28199bae.png",
    imageAspect: "landscape",
    imagePosition: "object-[center_30%]",
    linkedinUrn: "urn:li:ugcPost:7518056413789847552",
  },
  {
    id: "lcoy-morocco-2026",
    category: "leadership",
    image: "/assets/aistudio/image_bc27469d.png",
    imageAspect: "square",
    imagePosition: "object-[center_18%]",
    linkedinUrn: "urn:li:ugcPost:7517945888951119873",
    secondaryLinkedinUrn: "urn:li:ugcPost:7517939121693302784",
  },
  {
    id: "est-laayoune-challenge-2026",
    category: "hackathons",
    image: "/assets/experiences/est-laayoune-challenge.png",
    imageAspect: "landscape",
    imagePosition: "object-center",
    linkedinUrn: "urn:li:ugcPost:7447321410701651968",
    github: "https://github.com/UKNJHB/EST.Laayoune",
  },
  {
    id: "caedel-bootcamp-2025",
    category: "entrepreneurship",
    image: "/assets/experiences/caedel-bootcamp-2025.png",
    imageAspect: "landscape",
    imagePosition: "object-center",
    linkedinUrn: "urn:li:ugcPost:7319735450049400832",
  },
  {
    id: "public-speaking-lycee-2022",
    category: "leadership",
    image: "/assets/aistudio/image_498aad12.png",
    imageAspect: "landscape",
    imagePosition: "object-center",
    linkedinUrn: "urn:li:ugcPost:7218143319556583424",
  },
];

export const socials = {
  linkedin: "https://www.linkedin.com/in/badre-ben-rabbar-21b1a8284",
  github: "https://github.com/UKNJHB",
  instagram: "https://www.instagram.com/badr.ansa/",
  linkedinDisplay: "linkedin.com/in/badre-ben-rabbar-21b1a8284",
  githubDisplay: "github.com/UKNJHB",
  instagramDisplay: "instagram.com/badr.ansa",
  mcsLinkedin: "https://www.linkedin.com/company/mcs-morocco-cyber-security/",
  mcsInstagram: "https://www.instagram.com/mcs_community_ma/",
  mcsFacebook: "https://www.facebook.com/profile.php?id=61592575206109",
  mcsWhatsapp: "https://chat.whatsapp.com/IasqxXyttpAFVzNbidHlq0",
};

export const PROFILE_IMAGE_PATH = "/assets/profile/badre-ben-rabbar.png";
export const MCS_LOGO_PATH = "/assets/community/mcs-logo.png";
