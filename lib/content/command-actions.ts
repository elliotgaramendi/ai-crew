import "server-only";

import type { SiteContent } from "@/lib/content/schema";
import type { CommandAction, CommandGroup } from "@/types/command";

const GROUP_ORDER = ["Navigation", "Actions", "Projects", "Research", "Contact"];

function createId(prefix: string, value: string) {
  return `${prefix}:${value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function createAction(
  action: Omit<CommandAction, "href"> & { href?: string | null },
) {
  if (!action.href) {
    return null;
  }

  return {
    ...action,
    href: action.href,
  } satisfies CommandAction;
}

function isCommandAction(
  action: CommandAction | null,
): action is CommandAction {
  return Boolean(action);
}

export function createCommandGroups(content: SiteContent): CommandGroup[] {
  const actions = [
    ...content.navigation.map((item) =>
      createAction({
        id: createId("navigation", item.href),
        label: item.label,
        href: item.href,
        group: "Navigation",
        description: `Jump to ${item.label}`,
        keywords: [item.sectionId, item.label],
      }),
    ),
    ...content.hero.actions.map((item) =>
      createAction({
        id: createId("action", item.href ?? item.label),
        label: item.label,
        href: item.href,
        group: "Actions",
        external: item.external,
        keywords: [item.label, "hero", "cta"],
      }),
    ),
    ...content.projects.items.map((project) =>
      createAction({
        id: createId("project", `${project.title}-${project.primaryCta?.href}`),
        label: project.primaryCta?.label ?? project.title,
        href: project.primaryCta?.href,
        group: "Projects",
        description: project.title,
        external: project.primaryCta?.external,
        keywords: [
          project.title,
          project.category,
          ...project.technologies,
          project.metric.label,
          project.metric.value,
        ],
      }),
    ),
    ...content.research.documents.map((document) =>
      createAction({
        id: createId("research", document.href ?? document.title),
        label: document.title,
        href: document.href,
        group: "Research",
        description: document.type,
        external: true,
        keywords: [document.title, document.type, "research", "docs"],
      }),
    ),
    ...content.contact.links.map((link) =>
      createAction({
        id: createId("contact", link.href ?? link.label),
        label: link.label,
        href: link.href,
        group: "Contact",
        external: link.external,
        keywords: [link.label, "contact", "social"],
      }),
    ),
  ].filter(isCommandAction);

  return GROUP_ORDER.map((heading) => ({
    heading,
    actions: actions.filter((action) => action.group === heading),
  })).filter((group) => group.actions.length > 0);
}
