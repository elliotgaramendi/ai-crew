import { expect, test } from "@playwright/test";

test("content API returns normalized public content", async ({ request }) => {
  const response = await request.get("/api/content");
  const content = await response.json();

  expect(response.ok()).toBe(true);
  expect(content.site.name).toBe("AI Crew");
  expect(content.crew.items).toHaveLength(4);
  expect(content.projects.items).toHaveLength(2);
  expect(content.technologies.items).toHaveLength(24);
  expect(JSON.stringify(content)).not.toContain("token=");
});
