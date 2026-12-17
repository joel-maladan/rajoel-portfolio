import { test, expect } from "@playwright/test";

const kartu = (page: import("@playwright/test").Page) => page.locator("[data-arsip] [data-kategori]:visible");

test.describe("archive di halaman karya", () => {
  test("semua karya tampil di grid saat dimuat", async ({ page }) => {
    await page.goto("/karya/");
    await expect(page.locator('[data-filter="semua"]')).toHaveAttribute("aria-pressed", "true");
    await expect(kartu(page)).toHaveCount(5);
  });

  test("html awal sudah memuat semua karya, sebelum javascript jalan", async ({ request }) => {
    const html = await (await request.get("/karya/")).text();
    expect([...html.matchAll(/data-kategori="/g)]).toHaveLength(5);
  });

  test("filter kategori menyaring grid dan menulis hash", async ({ page }) => {
    await page.goto("/karya/");
    const jumlah: Record<string, number> = { "ui-ux": 1, branding: 1, poster: 2, "social-media": 1 };
    for (const [kunci, n] of Object.entries(jumlah)) {
      await page.locator(`[data-filter="${kunci}"]`).click();
      await expect(page.locator(`[data-filter="${kunci}"]`)).toHaveAttribute("aria-pressed", "true");
      await expect(kartu(page)).toHaveCount(n);
      await expect(page).toHaveURL(new RegExp(`#${kunci}$`));
    }
  });

  test("hash url memilih filter", async ({ page }) => {
    await page.goto("/karya/#poster");
    await expect(page.locator('[data-filter="poster"]')).toHaveAttribute("aria-pressed", "true");
    await expect(kartu(page)).toHaveCount(2);
    await expect(page.getByRole("link", { name: /poster peksiminas/i })).toBeVisible();
  });

  test("tautan lihat semua dari home mendarat di filter yang benar", async ({ page }) => {
    await page.goto("/");
    await page.locator(".tab__tombol").filter({ hasText: "branding" }).click();
    await page.getByRole("link", { name: "lihat semua branding" }).click();
    await expect(page).toHaveURL(/\/karya\/#branding$/);
    await expect(page.locator('[data-filter="branding"]')).toHaveAttribute("aria-pressed", "true");
    await expect(kartu(page)).toHaveCount(1);
  });
});

test.describe("popup detail karya", () => {
  test("klik karya membuka popup, url berubah, dan back menutupnya", async ({ page }) => {
    await page.goto("/karya/");
    await page.locator('a[data-karya][href="/karya/poster-peksiminas/"]').click();
    const popup = page.locator("[data-popup]");
    await expect(popup).toBeVisible();
    await expect(page).toHaveURL(/\/karya\/poster-peksiminas\/$/);
    await expect(popup.getByRole("heading", { level: 1, name: "Poster Peksiminas" })).toBeVisible();
    await expect(popup.locator(".cs-meta")).toContainText("harapan 2, peksiminas");
    await page.goBack();
    await expect(popup).toBeHidden();
    await expect(page).toHaveURL(/\/karya\/$/);
    await page.goForward();
    await expect(popup).toBeVisible();
    await expect(page).toHaveURL(/\/karya\/poster-peksiminas\/$/);
  });

  test("Esc dan tombol tutup menutup popup", async ({ page }) => {
    await page.goto("/karya/");
    const popup = page.locator("[data-popup]");
    await page.locator('a[data-karya][href="/karya/primalinc-app/"]').click();
    await expect(popup).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(popup).toBeHidden();
    await expect(page).toHaveURL(/\/karya\/$/);
    await page.locator('a[data-karya][href="/karya/primalinc-app/"]').click();
    await expect(popup).toBeVisible();
    await page.getByRole("button", { name: "Tutup detail karya" }).click();
    await expect(popup).toBeHidden();
  });

  test("karya berikutnya di dalam popup mengganti isinya", async ({ page }) => {
    await page.goto("/karya/");
    await page.locator('a[data-karya][href="/karya/primalinc-app/"]').click();
    const popup = page.locator("[data-popup]");
    await popup.getByRole("link", { name: /karya berikutnya/ }).click();
    await expect(page).toHaveURL(/\/karya\/primalinc-branding\/$/);
    await expect(popup.getByRole("heading", { level: 1, name: "PrimaLinc Branding" })).toBeVisible();
    // Popup memakai replaceState saat berpindah karya: satu kali back langsung menutup popup.
    await page.goBack();
    await expect(popup).toBeHidden();
    await expect(page).toHaveURL(/\/karya\/$/);
  });

  test("karya dari home juga membuka popup", async ({ page }) => {
    await page.goto("/");
    await page.locator(".unggulan a[data-karya]").first().click();
    await expect(page.locator("[data-popup]")).toBeVisible();
    await expect(page).toHaveURL(/\/karya\/primalinc-app\/$/);
  });

  test("blok archive hanya tampil untuk karya yang punya foto proses", async ({ page }) => {
    await page.goto("/karya/poster-peksiminas/");
    await expect(page.locator("main [data-arsip-proses] img")).toHaveCount(3);
    await page.goto("/karya/poster-peksimida/");
    await expect(page.locator("main [data-arsip-proses]")).toHaveCount(0);
  });
});

test("tab filter aktif lebih tinggi dan tanpa garis bawah", async ({ page }) => {
  await page.goto("/karya/#poster");
  const aktif = page.locator('[data-filter="poster"]');
  const biasa = page.locator('[data-filter="semua"]');
  await expect(aktif).toHaveCSS("box-shadow", "none");
  await expect(biasa).not.toHaveCSS("box-shadow", "none");
  const [a, b] = await Promise.all([aktif.boundingBox(), biasa.boundingBox()]);
  expect(a!.height).toBeGreaterThan(b!.height);
});
