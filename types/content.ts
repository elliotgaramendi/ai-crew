import type { SectionId } from "@/config/site";

export type LinkTarget = {
  label: string;
  href: string;
  external?: boolean;
};

export type StatItem = {
  label: string;
  value: string;
  description?: string;
};

export type SectionContent = {
  id: SectionId;
  eyebrow?: string;
  title: string;
  description?: string;
};

export type NormalizedSiteContent = {
  site: {
    name: string;
    description: string;
  };
  navigation: Array<{
    label: string;
    href: string;
  }>;
  hero: SectionContent & {
    actions: LinkTarget[];
    stats: StatItem[];
  };
};
