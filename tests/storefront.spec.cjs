const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#product-grid .product-card").first()).toBeVisible();
});

test("landing page, themes and hero controls render", async ({ page }) => {
  await expect(page).toHaveTitle(/VOLT MARKET/i);
  await expect(page.locator("#main-content h1")).toContainText("Objects for");
  await expect(page.locator(".demo-disclaimer")).toContainText("NO LIVE INVENTORY OR PAYMENTS");
  await page.locator('label[for="theme-arctic"]').click();
  await expect.poll(() => page.locator("body").evaluate((node) => getComputedStyle(node).getPropertyValue("--acid").trim())).toBe("#2864d8");
  await page.locator('label[for="theme-obsidian"]').click();
  await page.locator('.hero-slide-controls label[for="hero-feature-2"]').click();
  await expect(page.locator(".hero-slide:nth-child(2)")).toHaveCSS("opacity", "1");
});

test("category filters, search and empty state work", async ({ page }) => {
  await page.locator("#category-tabs button[data-category=\"Phones\"]").click();
  await expect(page.locator("#product-grid .product-card")).toHaveCount(11);
  await page.locator("#product-search").fill("Nova Pro");
  await expect(page.locator("#product-grid .product-card")).toHaveCount(1);
  await page.locator("#product-search").fill("no matching device");
  await expect(page.locator("#empty-state")).toBeVisible();
});

test("product details disclose sample catalogue data", async ({ page }) => {
  await page.locator("#product-grid .product-title-btn").first().click();
  await expect(page.locator("#product-dialog")).toHaveClass(/show/);
  await expect(page.locator("#product-modal-title")).toBeVisible();
  await expect(page.locator("#product-dialog-content .demo-product-notice")).toContainText("ILLUSTRATIVE DEMO ENTRY");
});

test("shopping bag and checkout complete a simulated order", async ({ page }) => {
  await page.locator("#product-grid .product-visual-plus").first().click();
  await page.locator("#cart-open").click();
  await expect(page.locator("#drawer")).toHaveClass(/show/);
  await expect(page.locator("#drawer-content")).toContainText("Studio Wireless Headphones");
  await page.locator("#checkout-start").click();
  const checkout = page.locator("#checkout-dialog");
  await expect(checkout).toBeVisible();
  await checkout.locator("#co-name").fill("Demo Customer");
  await checkout.locator("#co-email").fill("demo@example.com");
  await checkout.locator("#co-phone").fill("08000000000");
  await checkout.locator("#co-address").fill("1 Demo Street");
  await checkout.locator("#co-city").fill("Lagos");
  await checkout.locator("button[type=submit]").click();
  const confirmation = page.locator("dialog[open]").filter({ hasText: "Thank you." });
  await expect(confirmation).toContainText("No payment was taken");
  await confirmation.locator("#order-done").click();
  await page.locator(".site-footer button.text-link").filter({ hasText: "Order history" }).click();
  const history = page.locator("dialog[open]").filter({ hasText: "Order history." });
  await expect(history).toContainText("Demo Customer");
  await history.locator("[data-close]").click();
  await page.locator(".site-footer button.text-link").filter({ hasText: "Demo admin" }).click();
  const admin = page.locator("dialog[open]").filter({ hasText: "LOCAL DEMONSTRATION ONLY" });
  await expect(admin).toContainText("Store overview.");
  await admin.locator("[data-close]").click();
});

test("wishlist and mobile navigation remain usable", async ({ page }) => {
  await page.locator("#product-grid .wish-toggle").first().click();
  await expect(page.locator("#wishlist-count")).toHaveText("1");
  await page.locator("#wishlist-open").click();
  await expect(page.locator("#drawer")).toHaveClass(/show/);
  await expect(page.locator("#drawer-content")).toContainText("Studio Wireless Headphones");
  await page.locator("#drawer-close").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("#menu-toggle").click();
  await expect(page.locator("#menu-toggle")).toHaveAttribute("aria-expanded", "true");
});

test("account profile remains local to the current browser", async ({ page }) => {
  await page.locator("#account-open").click();
  const account = page.locator("#account-dialog");
  await expect(account).toBeVisible();
  await account.locator("#account-name").fill("Demo Account");
  await account.locator("#account-email").fill("account@example.com");
  await account.locator("#account-form button[type=submit]").click();
  await expect(account).not.toBeVisible();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("volt-user")).name)).toBe("Demo Account");
  await page.locator("#account-open").click();
  await expect(account).toContainText("Welcome back, Demo Account");
});
