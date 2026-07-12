export const sectionIds = {
  hero: "hero",
  crew: "crew",
  dna: "dna",
  research: "research",
  projects: "projects",
  stack: "stack",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export const siteConfig = {
  name: "IAgent Crew",
  shortName: "AI Crew",
  description: "AI Engineering Lab building intelligent systems.",
  url: "https://aiagentcrew.dev/",
  sectionIds,
} as const;
