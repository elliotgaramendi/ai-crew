import "server-only";

import rawContent from "@/data/ai-crew.content.json";
import { normalizeContent } from "@/lib/content/normalize";
import { contentSchema } from "@/lib/content/schema";

export function getContent() {
  const result = contentSchema.safeParse(rawContent);

  if (!result.success) {
    const [issue] = result.error.issues;
    const path = issue?.path.join(".") || "content";

    throw new Error(`Invalid content at ${path}`);
  }

  return structuredClone(normalizeContent(result.data));
}
