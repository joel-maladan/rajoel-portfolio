import { test, expect } from "@playwright/test";

test("home menampilkan wordmark rajoel dan nama asli", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "rajoel" })).toBeVisible();
  await expect(page.getByText("radja ramadhan", { exact: false }).first()).toBeVisible();
});

test("dari home, pengunjung bisa membuka case study primalinc app", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /primalinc app/i }).first().click();
  await expect(page).toHaveURL(/\/karya\/primalinc-app\/?$/);
  await expect(page.getByRole("heading", { level: 1, name: "primalinc app" })).toBeVisible();
});

// Pola umum nomor HP Indonesia. Nomor asli sengaja tidak ditulis di repo.
const NOMOR_HP = /(\+62|\b0)8\d{1,2}[\s.-]?\d{3,4}[\s.-]?\d{3,5}/;

const halaman: [string, string][] = [
  ["/", "rajoel"],
  ["/karya/", "Semua karya"],
  ["/karya/primalinc-app/", "PrimaLinc App"],
  ["/karya/primalinc-branding/", "PrimaLinc Branding"],
  ["/karya/poster-peksiminas/", "Poster Peksiminas"],
  ["/karya/poster-peksimida/", "Poster Peksimida"],
  ["/karya/social-media/", "Social Media"],
];

for (const [path, judul] of halaman) {
  test(`${path} menampilkan judul "${judul}" dan tidak memuat nomor hp`, async ({ page, request }) => {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    expect(await res.text()).not.toMatch(NOMOR_HP);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(judul);
  });
}
