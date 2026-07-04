import { sectionIds, type SectionId } from "@/config/site";

export type NavigationItem = {
  label: string;
  sectionId: SectionId;
  href: `#${SectionId}`;
};

export const mainNavigation = [
  {
    label: "Crew",
    sectionId: sectionIds.crew,
    href: `#${sectionIds.crew}`,
  },
  {
    label: "DNA",
    sectionId: sectionIds.dna,
    href: `#${sectionIds.dna}`,
  },
  {
    label: "Research",
    sectionId: sectionIds.research,
    href: `#${sectionIds.research}`,
  },
  {
    label: "Projects",
    sectionId: sectionIds.projects,
    href: `#${sectionIds.projects}`,
  },
  {
    label: "Stack",
    sectionId: sectionIds.stack,
    href: `#${sectionIds.stack}`,
  },
  {
    label: "Contact",
    sectionId: sectionIds.contact,
    href: `#${sectionIds.contact}`,
  },
] as const satisfies readonly NavigationItem[];
