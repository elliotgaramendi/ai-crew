import { z } from "zod";

const localeSchema = z.enum(["en", "es"]);

export const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().nullable().optional(),
  external: z.boolean().optional(),
});

export const metricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  description: z.string().nullable().optional(),
});

export const sectionSchema = z.object({
  id: z.string().min(1),
  eyebrow: z.string().nullable().optional(),
  title: z.string().min(1),
  description: z.string().nullable().optional(),
});

export const technologySchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().nullable().optional(),
});

export const crewMemberSchema = z.object({
  name: z.string().min(1),
  initials: z.string().min(1),
  role: z.string().min(1),
  specialty: z.string().min(1),
  description: z.string().min(1),
  avatar: z.string().nullable().optional(),
  accent: z.string().nullable().optional(),
  yearsExperience: z.number().nonnegative().optional(),
  tech: z.array(z.string().min(1)).optional().default([]),
  currentFocus: z.string().nullable().optional(),
  links: z.array(linkSchema).optional().default([]),
});

export const projectSchema = z.object({
  title: z.string().min(1),
  category: z.string().min(1),
  problem: z.string().min(1),
  solution: z.string().min(1),
  architectureFlow: z.array(z.string().min(1)).optional().default([]),
  outcome: z.string().min(1),
  metric: metricSchema,
  primaryCta: linkSchema.optional(),
  technologies: z.array(z.string().min(1)).optional().default([]),
  links: z.array(linkSchema).optional().default([]),
  visualIdea: z.string().nullable().optional(),
  diagram: z
    .object({
      type: z.string().min(1),
      nodes: z.array(z.string().min(1)).optional().default([]),
    })
    .optional(),
});

const systemSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  href: z.string().nullable().optional(),
  public: z.boolean().optional().default(false),
  tags: z.array(z.string().min(1)).optional().default([]),
});

const researchDocumentSchema = z.object({
  title: z.string().min(1),
  href: z.string().nullable().optional(),
  type: z.string().min(1),
});

const contentBlockSchema = sectionSchema.extend({
  items: z.array(metricSchema).optional().default([]),
});

export const contentSchema = z.object({
  locale: localeSchema.optional().default("en"),
  availableLocales: z.array(localeSchema).optional().default(["en"]),
  site: z.object({
    name: z.string().min(1),
    shortName: z.string().min(1),
    description: z.string().min(1),
    url: z.string().min(1),
    location: z.string().min(1),
    institution: z.object({
      program: z.string().min(1),
      university: z.string().min(1),
    }),
  }),
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    keywords: z.array(z.string().min(1)).optional().default([]),
    image: z.string().nullable().optional(),
  }),
  navigation: z
    .array(
      z.object({
        label: z.string().min(1),
        sectionId: z.string().min(1),
        href: z.string().min(1),
      }),
    )
    .optional()
    .default([]),
  hero: sectionSchema.extend({
    actions: z.array(linkSchema).optional().default([]),
    commandHint: z.string().nullable().optional(),
    visual: z
      .object({
        type: z.string().min(1),
        fallbackLabel: z.string().nullable().optional(),
      })
      .optional(),
  }),
  stats: contentBlockSchema,
  crew: sectionSchema.extend({
    items: z.array(crewMemberSchema).optional().default([]),
  }),
  dna: sectionSchema.extend({
    quote: z.string().nullable().optional(),
    principles: z
      .array(
        z.object({
          label: z.string().min(1),
          description: z.string().min(1),
        }),
      )
      .optional()
      .default([]),
  }),
  research: sectionSchema.extend({
    threads: z.array(z.string().min(1)).optional().default([]),
    documents: z.array(researchDocumentSchema).optional().default([]),
    metrics: z.array(metricSchema).optional().default([]),
  }),
  projects: sectionSchema.extend({
    items: z.array(projectSchema).optional().default([]),
  }),
  systems: sectionSchema.extend({
    items: z.array(systemSchema).optional().default([]),
  }),
  technologies: sectionSchema.extend({
    categories: z.array(z.string().min(1)).optional().default([]),
    items: z.array(technologySchema).optional().default([]),
  }),
  contact: sectionSchema.extend({
    links: z.array(linkSchema).optional().default([]),
  }),
  footer: z.object({
    brand: z.string().min(1),
    lines: z.array(z.string().min(1)).optional().default([]),
    credits: z.string().min(1),
  }),
});

export type RawSiteContent = z.input<typeof contentSchema>;
export type SiteContent = z.output<typeof contentSchema>;
export type LinkTarget = z.output<typeof linkSchema>;
export type StatItem = z.output<typeof metricSchema>;
export type SectionContent = z.output<typeof sectionSchema>;
export type Technology = z.output<typeof technologySchema>;
export type Project = z.output<typeof projectSchema>;
export type CrewMember = z.output<typeof crewMemberSchema>;
export type NormalizedSiteContent = SiteContent;
