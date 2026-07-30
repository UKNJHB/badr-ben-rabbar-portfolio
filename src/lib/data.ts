/**
 * Language-independent project data (URLs, slugs, ordering).
 * All user-facing copy lives in src/i18n/{en,fr}.json keyed by slug.
 */
export const projectSlugs = [
  "smart-datacenter",
  "smart-medical-center",
  "honeypot-infrastructure",
  "python-learning-lab",
] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export interface ProjectMeta {
  slug: ProjectSlug;
  /** Hero (full-width) showcase panel */
  hero: boolean;
  github?: string;
  /** urn:li:ugcPost:… identifier for the LinkedIn embed */
  linkedinUrn?: string;
}

export const projects: ProjectMeta[] = [
  {
    slug: "smart-datacenter",
    hero: true,
    github: "https://github.com/UKNJHB/PFM105.Smart-Datacenter-Self-Healing",
    linkedinUrn: "urn:li:ugcPost:7462261434413064192",
  },
  {
    slug: "smart-medical-center",
    hero: false,
    github: "https://github.com/UKNJHB/SMC-Cisco-Project",
    linkedinUrn: "urn:li:ugcPost:7425642668006744064",
  },
  {
    slug: "honeypot-infrastructure",
    hero: false,
    linkedinUrn: "urn:li:ugcPost:7432486905004310529",
  },
  {
    slug: "python-learning-lab",
    hero: false,
    github: "https://github.com/UKNJHB/my-python-projects",
    linkedinUrn: "urn:li:ugcPost:7443052634430873601",
  },
];

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}

export function linkedinPostUrl(urn: string): string {
  return `https://www.linkedin.com/feed/update/${urn}`;
}

export function linkedinEmbedUrl(urn: string): string {
  return `https://www.linkedin.com/embed/feed/update/${urn}`;
}

export const socials = {
  linkedin: "https://www.linkedin.com/in/badre-ben-rabbar-21b1a8284",
  github: "https://github.com/UKNJHB",
  instagram: "https://www.instagram.com/badr.ansa/",
  linkedinDisplay: "www.linkedin.com/in/badre-ben-rabbar-21b1a8284",
  githubDisplay: "github.com/UKNJHB",
  instagramDisplay: "instagram.com/badr.ansa",
};
