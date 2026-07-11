import { describe, expect, it } from "vitest";

import { getContent } from "@/lib/content";
import { createCommandGroups } from "@/lib/content/command-actions";

describe("command actions", () => {
  it("builds grouped actions from normalized content", () => {
    const groups = createCommandGroups(getContent());

    expect(groups.map((group) => group.heading)).toEqual([
      "Navigation",
      "Actions",
      "Projects",
      "Research",
      "Contact",
    ]);
  });

  it("includes navigation, project and contact actions", () => {
    const actions = createCommandGroups(getContent()).flatMap(
      (group) => group.actions,
    );

    expect(actions).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ href: "#crew", label: "Crew" }),
        expect.objectContaining({
          description: "Discogs Data Pipeline & Analytics API",
          group: "Projects",
        }),
        expect.objectContaining({
          href: "mailto:elliotgaramendi@gmail.com",
          label: "Email",
        }),
      ]),
    );
  });

  it("does not expose private infrastructure systems as commands", () => {
    const actions = createCommandGroups(getContent()).flatMap(
      (group) => group.actions,
    );
    const actionText = JSON.stringify(actions);

    expect(actionText).not.toContain("JupyterLab");
    expect(actionText).not.toContain("Grafana");
    expect(actionText).not.toContain("SingleStore Studio");
    expect(actionText).not.toContain("Federated Query Layer");
  });
});
