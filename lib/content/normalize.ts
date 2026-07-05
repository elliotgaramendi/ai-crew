import type { LinkTarget, SiteContent } from "@/lib/content/schema";

const ABSOLUTE_URL_PATTERN = /^[a-z][a-z\d+\-.]*:/i;

function normalizeString(value: string | null | undefined) {
  const normalized = value?.trim();

  return normalized ? normalized : null;
}

function inferExternal(href: string) {
  return ABSOLUTE_URL_PATTERN.test(href) && !href.startsWith("mailto:");
}

function normalizeLink(link: LinkTarget) {
  const href = normalizeString(link.href);

  if (!href) {
    return null;
  }

  return {
    ...link,
    href,
    external: link.external ?? inferExternal(href),
  };
}

function normalizeLinks(links: LinkTarget[]) {
  return links
    .map(normalizeLink)
    .filter((link): link is NonNullable<ReturnType<typeof normalizeLink>> =>
      Boolean(link),
    );
}

export function normalizeContent(content: SiteContent): SiteContent {
  return {
    ...content,
    locale: content.locale ?? "en",
    availableLocales:
      content.availableLocales.length > 0 ? content.availableLocales : ["en"],
    seo: {
      ...content.seo,
      image: normalizeString(content.seo.image),
      keywords: content.seo.keywords ?? [],
    },
    navigation: content.navigation ?? [],
    hero: {
      ...content.hero,
      eyebrow: normalizeString(content.hero.eyebrow),
      description: normalizeString(content.hero.description),
      actions: normalizeLinks(content.hero.actions ?? []),
      commandHint: normalizeString(content.hero.commandHint),
      visual: content.hero.visual
        ? {
            ...content.hero.visual,
            fallbackLabel: normalizeString(content.hero.visual.fallbackLabel),
          }
        : undefined,
    },
    stats: {
      ...content.stats,
      eyebrow: normalizeString(content.stats.eyebrow),
      description: normalizeString(content.stats.description),
      items: content.stats.items ?? [],
    },
    crew: {
      ...content.crew,
      eyebrow: normalizeString(content.crew.eyebrow),
      description: normalizeString(content.crew.description),
      items: (content.crew.items ?? []).map((member) => ({
        ...member,
        avatar: normalizeString(member.avatar),
        accent: normalizeString(member.accent),
        currentFocus: normalizeString(member.currentFocus),
        tech: member.tech ?? [],
        links: normalizeLinks(member.links ?? []),
      })),
    },
    dna: {
      ...content.dna,
      eyebrow: normalizeString(content.dna.eyebrow),
      description: normalizeString(content.dna.description),
      quote: normalizeString(content.dna.quote),
      principles: content.dna.principles ?? [],
    },
    research: {
      ...content.research,
      eyebrow: normalizeString(content.research.eyebrow),
      description: normalizeString(content.research.description),
      threads: content.research.threads ?? [],
      documents: (content.research.documents ?? [])
        .map((document) => ({
          ...document,
          href: normalizeString(document.href),
        }))
        .filter((document) => Boolean(document.href)),
      metrics: content.research.metrics ?? [],
    },
    projects: {
      ...content.projects,
      eyebrow: normalizeString(content.projects.eyebrow),
      description: normalizeString(content.projects.description),
      items: (content.projects.items ?? []).map((project) => ({
        ...project,
        architectureFlow: project.architectureFlow ?? [],
        primaryCta: project.primaryCta
          ? normalizeLink(project.primaryCta) ?? undefined
          : undefined,
        technologies: project.technologies ?? [],
        links: normalizeLinks(project.links ?? []),
        visualIdea: normalizeString(project.visualIdea),
        diagram: project.diagram
          ? {
              ...project.diagram,
              nodes: project.diagram.nodes ?? [],
            }
          : undefined,
      })),
    },
    systems: {
      ...content.systems,
      eyebrow: normalizeString(content.systems.eyebrow),
      description: normalizeString(content.systems.description),
      items: (content.systems.items ?? []).map((system) => ({
        ...system,
        href: normalizeString(system.href),
        public: system.public ?? false,
        tags: system.tags ?? [],
      })),
    },
    technologies: {
      ...content.technologies,
      eyebrow: normalizeString(content.technologies.eyebrow),
      description: normalizeString(content.technologies.description),
      categories: content.technologies.categories ?? [],
      items: (content.technologies.items ?? []).map((technology) => ({
        ...technology,
        icon: normalizeString(technology.icon),
      })),
    },
    contact: {
      ...content.contact,
      eyebrow: normalizeString(content.contact.eyebrow),
      description: normalizeString(content.contact.description),
      links: normalizeLinks(content.contact.links ?? []),
    },
    footer: {
      ...content.footer,
      lines: content.footer.lines ?? [],
    },
  };
}
