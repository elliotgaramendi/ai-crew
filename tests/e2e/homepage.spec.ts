import { expect, test } from "@playwright/test";

test("homepage renders the main experience", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /we build intelligent systems/i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
});

test("navbar anchors navigate to page sections", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "Crew" }).click();

  await expect(page).toHaveURL(/#crew$/);
  await expect(
    page.getByRole("heading", {
      name: /four builders/i,
    }),
  ).toBeVisible();
});

test("command palette opens from keyboard and navigates", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("ControlOrMeta+K");
  await expect(page.getByPlaceholder("Search AI Crew...")).toBeVisible();

  await page.getByPlaceholder("Search AI Crew...").fill("projects");
  await page.getByRole("option", { name: /projects/i }).first().click();

  await expect(page).toHaveURL(/#projects$/);
});

test("theme toggle persists the manual preference", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("ai-crew-theme", "dark");
  });

  await page.goto("/");
  await page.getByTestId("theme-toggle").click();

  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("ai-crew-theme")))
    .toBe("light");
});
