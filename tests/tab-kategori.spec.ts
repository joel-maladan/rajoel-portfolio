import { test, expect, type Page } from "@playwright/test";

const tombol = (page: Page, nama: string) => page.locator(".tab__tombol").filter({ hasText: nama });

test.describe("tab kategori di home", () => {
  test("semua tab tertutup saat dimuat", async ({ page }) => {
    await page.goto("/");
    const semua = page.locator(".tab__tombol");
    await expect(semua).toHaveCount(4);
    for (const t of await semua.all()) await expect(t).toHaveAttribute("aria-expanded", "false");
  });

  test("membuka satu tab menutup tab lain", async ({ page }) => {
    await page.goto("/");
    await tombol(page, "ui/ux").click();
    await expect(tombol(page, "ui/ux")).toHaveAttribute("aria-expanded", "true");
    await tombol(page, "branding").click();
    await expect(tombol(page, "branding")).toHaveAttribute("aria-expanded", "true");
    await expect(tombol(page, "ui/ux")).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("link", { name: /primalinc branding/i })).toBeVisible();
  });

  test("karya unggulan tidak diulang di dalam tab", async ({ page }) => {
    await page.goto("/");
    const tabs = page.locator("[data-tabs]");
    for (const slug of ["primalinc-app", "poster-peksiminas", "poster-peksimida"]) {
      await expect(tabs.locator(`a[href="/karya/${slug}/"]`)).toHaveCount(0);
    }
    for (const slug of ["primalinc-app", "poster-peksiminas", "poster-peksimida"]) {
      await expect(page.locator(`.unggulan a[href="/karya/${slug}/"]`)).toHaveCount(1);
    }
  });

  test("html awal sudah menutup semua tab, sebelum javascript jalan", async ({ request }) => {
    const html = await (await request.get("/")).text();
    const status = [...html.matchAll(/class="tab__tombol"[^>]*aria-expanded="(true|false)"/g)].map((m) => m[1]);
    expect(status).toEqual(["false", "false", "false", "false"]);
  });

  test("tab bisa dibuka dengan keyboard", async ({ page }) => {
    await page.goto("/");
    await tombol(page, "poster").focus();
    await page.keyboard.press("Enter");
    await expect(tombol(page, "poster")).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Space");
    await expect(tombol(page, "poster")).toHaveAttribute("aria-expanded", "false");
  });
});
