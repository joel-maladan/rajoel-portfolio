import { test, expect } from "@playwright/test";

test.describe("highlight kursor", () => {
  test("mengikuti mouse dan jadi label buka di atas kartu karya", async ({ page, isMobile }) => {
    test.skip(isMobile, "tidak dipakai di layar sentuh");
    await page.goto("/karya/");
    const kursor = page.locator("[data-kursor]");
    // Sebelum mouse bergerak kotaknya transparan (opacity 0), lalu muncul halus.
    await expect(kursor).toHaveCSS("opacity", "0");
    const kartu = page.locator('a[data-karya][href="/karya/primalinc-app/"]');
    await kartu.hover();
    await expect(kursor).toHaveCSS("opacity", "1");
    await expect(kursor).toHaveAttribute("data-mode", "buka");
    await expect(kursor.getByText("buka")).toBeVisible();
    await page.getByRole("heading", { level: 1 }).hover();
    await expect(kursor).toHaveAttribute("data-mode", "");
  });

  test("tetap aktif setelah pindah halaman", async ({ page, isMobile }) => {
    test.skip(isMobile, "tidak dipakai di layar sentuh");
    await page.goto("/");
    await page.mouse.move(200, 200);
    await page.locator("[data-nav] .nav__utama").getByRole("link", { name: "karya" }).click();
    await expect(page).toHaveURL(/\/karya\/$/);
    await page.mouse.move(300, 300);
    await expect(page.locator("html")).toHaveClass(/kursor-aktif/);
    await expect(page.locator("[data-kursor]")).toBeVisible();
  });
});

test("highlight kursor tidak aktif di HP", async ({ page, isMobile }) => {
  test.skip(!isMobile, "khusus HP");
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/kursor-aktif/);
});

test.describe("kursor saat hemat gerak", () => {
  test.use({ reducedMotion: "reduce" });
  test("tidak aktif", async ({ page }) => {
    await page.goto("/");
    await page.mouse.move(200, 200);
    await expect(page.locator("html")).not.toHaveClass(/kursor-aktif/);
  });
});
