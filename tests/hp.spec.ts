import { test, expect } from "@playwright/test";

for (const path of ["/", "/karya/", "/karya/primalinc-app/"]) {
  test(`${path} tidak punya scroll horizontal di HP`, async ({ page }) => {
    await page.goto(path);
    const lebar = await page.evaluate(() => ({ dokumen: document.documentElement.scrollWidth, layar: window.innerWidth }));
    expect(lebar.dokumen).toBeLessThanOrEqual(lebar.layar);
  });
}

test("baris sebar tetap satu baris di HP", async ({ page }) => {
  await page.goto("/");
  for (const baris of await page.locator(".spread").all()) {
    const tinggi = await baris.evaluate((el) => {
      const spans = [...el.querySelectorAll("span")].map((s) => s.getBoundingClientRect().top);
      return Math.max(...spans) - Math.min(...spans);
    });
    expect(tinggi).toBeLessThan(2);
  }
});

test("menu HP bisa dibuka dan berisi tautan utama", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "menu" }).click();
  const menu = page.locator("#menu-hp");
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "karya" })).toBeVisible();
  await menu.getByRole("link", { name: "karya" }).click();
  await expect(page).toHaveURL(/\/karya\/$/);
});

test("baris foto picture bisa digeser dan caption terlihat", async ({ page }) => {
  await page.goto("/");
  const baris = page.locator(".picture__foto");
  await baris.scrollIntoViewIfNeeded();
  const bisaGeser = await baris.evaluate((el) => el.scrollWidth > el.clientWidth);
  expect(bisaGeser).toBe(true);
  await expect(page.locator(".foto figcaption").first()).toBeVisible();
});
