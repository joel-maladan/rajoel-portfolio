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
    await expect(page.getByRole("link", { name: /primalinc branding/ })).toBeVisible();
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

  test("tautan lihat semua mendarat di tab yang benar", async ({ page }) => {
    await page.goto("/");
    await tombol(page, "branding").click();
    await page.getByRole("link", { name: "lihat semua branding" }).click();
    await expect(page).toHaveURL(/\/karya\/#branding$/);
    await expect(tombol(page, "branding")).toHaveAttribute("aria-expanded", "true");
    await expect(tombol(page, "ui/ux")).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("tab kategori di halaman karya", () => {
  test("tab pertama terbuka saat dimuat", async ({ page }) => {
    await page.goto("/karya/");
    await expect(tombol(page, "ui/ux")).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: /primalinc app/ }).first()).toBeVisible();
  });

  test("html awal sudah membuka tab pertama, sebelum javascript jalan", async ({ request }) => {
    const html = await (await request.get("/karya/")).text();
    const status = [...html.matchAll(/class="tab__tombol"[^>]*aria-expanded="(true|false)"/g)].map((m) => m[1]);
    expect(status).toEqual(["true", "false", "false", "false"]);
  });

  test("gambar dan stiker di tab yang terbuka terlihat saat halaman dibuka langsung", async ({ page }) => {
    await page.goto("/karya/#poster");
    const panel = page.locator("#panel-poster");
    const gambar = panel.locator("img").first();
    await expect.poll(() => gambar.evaluate((el) => getComputedStyle(el).visibility), { timeout: 4000 }).toBe("visible");
    const stiker = panel.locator(".sticker").first();
    await expect.poll(() => stiker.evaluate((el) => Number(getComputedStyle(el).opacity)), { timeout: 4000 }).toBe(1);
  });

  test("hash url membuka tab yang diminta", async ({ page }) => {
    await page.goto("/karya/#poster");
    await expect(tombol(page, "poster")).toHaveAttribute("aria-expanded", "true");
    await expect(tombol(page, "ui/ux")).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("link", { name: /poster peksiminas/ })).toBeVisible();
  });

  test("halaman karya memuat semua karya", async ({ page }) => {
    await page.goto("/karya/");
    const jumlah: Record<string, number> = { "ui/ux": 1, branding: 1, poster: 2, "social media": 1 };
    for (const [nama, n] of Object.entries(jumlah)) {
      if ((await tombol(page, nama).getAttribute("aria-expanded")) !== "true") await tombol(page, nama).click();
      const panel = page.locator(`#${await tombol(page, nama).getAttribute("aria-controls")}`);
      await expect(panel.locator('a[href^="/karya/"]')).toHaveCount(n);
      await expect(panel.locator('a[href^="/karya/"]').first()).toBeVisible();
    }
  });
});
