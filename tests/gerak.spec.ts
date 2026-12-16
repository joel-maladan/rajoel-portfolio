import { test, expect } from "@playwright/test";

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("konten langsung terlihat tanpa intro dan tanpa sapuan", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-intro]")).toBeHidden();
    await expect(page.locator("html")).not.toHaveClass(/gerak/);
    const gambar = page.locator(".unggulan img").first();
    await gambar.scrollIntoViewIfNeeded();
    await expect(gambar).toBeVisible();
    await expect(page.getByRole("heading", { name: "ayo ngobrol" })).toBeVisible();
  });
});

test("intro tampil di kunjungan pertama dan tidak diulang dalam sesi yang sama", async ({ page }) => {
  await page.goto("/", { waitUntil: "commit" });
  const intro = page.locator("[data-intro]");
  await expect(intro).toBeVisible();
  await expect(intro).toBeHidden({ timeout: 3000 });

  await page.locator("[data-nav]").getByRole("link", { name: "karya" }).click();
  await expect(page).toHaveURL(/\/karya\/$/);
  await page.locator("[data-nav]").getByRole("link", { name: "rajoel, ke beranda" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(intro).toBeHidden();
  await page.waitForTimeout(400);
  await expect(intro).toBeHidden();
});
