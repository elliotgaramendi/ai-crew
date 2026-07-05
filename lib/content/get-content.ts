import "server-only";

import content from "@/data/ai-crew.content.json";

export function getContent() {
  return structuredClone(content);
}
