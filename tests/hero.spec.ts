import { test, expect } from "@playwright/test";

test("hero punya CTA lihat portofolio yang membuka PDF di tab baru", async ({ page, request }) => {
  await page.goto("/");
  const cta = page.locator(".hero").getByRole("link", { name: "lihat portofolio" });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute("target", "_blank");
  const res = await request.get((await cta.getAttribute("href"))!);
  expect(res.status()).toBe(200);
});

test("tanda tangan pixel dilukis ulang: pixelnya muncul lalu hilang", async ({ page }) => {
  await page.goto("/");
  const piksel = page.locator("[data-hero-ttd] rect");
  await expect(piksel).toHaveCount(116);
  const terlihat = () => piksel.evaluateAll((r) => r.filter((x) => getComputedStyle(x).opacity === "1").length);
  await expect.poll(terlihat, { timeout: 5000 }).toBe(116);
  await expect.poll(terlihat, { timeout: 8000 }).toBeLessThan(116);
});

test("wordmark tetap terbaca sebagai satu kata", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "rajoel" })).toBeVisible();
});

test.describe("hemat gerak", () => {
  test.use({ reducedMotion: "reduce" });
  test("tanda tangan tampil utuh dan foto tidak goyang", async ({ page }) => {
    await page.goto("/");
    const terlihat = await page
      .locator("[data-hero-ttd] rect")
      .evaluateAll((r) => r.filter((x) => getComputedStyle(x).opacity === "1").length);
    expect(terlihat).toBe(116);
    await expect(page.locator(".hero__foto")).toHaveCSS("animation-name", "none");
  });
});
