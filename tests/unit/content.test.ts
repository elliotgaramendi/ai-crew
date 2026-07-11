import { describe, expect, it } from "vitest";

import rawContent from "@/data/ai-crew.content.json";
import { normalizeContent } from "@/lib/content/normalize";
import { contentSchema } from "@/lib/content/schema";

describe("content contract", () => {
  it("parses the editable JSON with the Zod schema", () => {
    const result = contentSchema.safeParse(rawContent);

    expect(result.success).toBe(true);
  });

  it("normalizes content into the public shape used by UI and API", () => {
    const parsed = contentSchema.parse(rawContent);
    const content = normalizeContent(parsed);

    expect(content.site.name).toBe("AI Crew");
    expect(content.availableLocales).toContain("en");
    expect(content.crew.items).toHaveLength(4);
    expect(content.projects.items).toHaveLength(2);
    expect(content.technologies.items).toHaveLength(24);
  });

  it("does not expose secret tokens in content", () => {
    const parsed = contentSchema.parse(rawContent);
    const content = normalizeContent(parsed);

    expect(JSON.stringify(content)).not.toContain("token=");
  });

  it("marks internal systems as non-public by default", () => {
    const parsed = contentSchema.parse(rawContent);
    const content = normalizeContent(parsed);

    expect(content.systems.items.every((system) => system.public === false)).toBe(
      true,
    );
  });
});
