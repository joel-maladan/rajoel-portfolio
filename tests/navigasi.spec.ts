import { test, expect } from "@playwright/test";

test("link about dan kontak di nav menggulir ke section yang benar", async ({ page }) => {
  await page.goto("/karya/");
  await page.locator("[data-nav]").getByRole("link", { name: "about" }).click();
  await expect(page).toHaveURL(/\/#about$/);
  await expect(page.getByRole("heading", { name: /radja daffa ramadhan/ })).toBeInViewport();

  await page.locator("[data-nav]").getByRole("link", { name: "kontak" }).click();
  await expect(page.getByRole("link", { name: "radjaramadhan.jul@gmail.com" }).last()).toBeInViewport();
});

test("nav punya home, tanpa unduh pdf, dan menandai halaman aktif", async ({ page }) => {
  const nav = page.locator("[data-nav] .nav__utama");
  await page.goto("/karya/");
  await expect(nav.getByRole("link", { name: "unduh pdf" })).toHaveCount(0);
  await expect(nav.getByRole("link", { name: "karya" })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "home" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(nav.getByRole("link", { name: "home" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "karya" })).not.toHaveAttribute("aria-current");
});

test("pdf portofolio tetap bisa dibuka dari footer", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.getByRole("link", { name: /lihat pdf portofolio/ }).getAttribute("href");
  expect(href).toBeTruthy();
  const res = await request.get(href!);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("pdf");
});

test("case study berakhir dengan tautan ke karya berikutnya", async ({ page }) => {
  await page.goto("/karya/primalinc-app/");
  await page.getByRole("link", { name: /karya berikutnya/ }).click();
  await expect(page).toHaveURL(/\/karya\/primalinc-branding\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "primalinc branding" })).toBeVisible();
});

test("case study menampilkan peran, durasi, tahun, dan prestasi", async ({ page }) => {
  await page.goto("/karya/poster-peksiminas/");
  const meta = page.locator(".cs-meta");
  await expect(meta).toContainText("ideasi, konsep, dan ilustrasi");
  await expect(meta).toContainText("6 jam");
  await expect(meta).toContainText("2026");
  await expect(meta).toContainText("harapan 2, peksiminas");
});
