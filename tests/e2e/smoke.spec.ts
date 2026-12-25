import { test, expect } from "@playwright/test";

test("home renders a single h1 hero", async ({ page }) => {
  await page.goto("/");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toBeVisible();
  await expect(h1).toContainText("Index your memory");
});

test("flashcard demo flips and navigates", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("button", { name: /Flashcard:/ });
  await card.scrollIntoViewIfNeeded();
  await expect(card).toContainText("Mitochondria");
  await card.click();
  await expect(card).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Next card" }).click();
  await expect(card).toContainText("Osmosis");
});

test("primary navigation reaches pricing", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Pricing" }).first().click();
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

const WIDTHS = [320, 375, 390, 414, 768, 1024, 1440];
for (const width of WIDTHS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflows).toBe(false);
  });
}

test("health endpoint responds ok", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body.status).toBe("ok");
});
