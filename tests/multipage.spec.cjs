const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/shop.html");
  await page.evaluate(() => {
    localStorage.setItem("currentUser", JSON.stringify({
      id: 1,
      name: "Demo User",
      email: "demo@example.com"
    }));
    localStorage.setItem("users", JSON.stringify([{
      id: 1,
      name: "Demo User",
      email: "demo@example.com",
      password: "example123"
    }]));
  });
});
test("all eight storefront pages load and share navigation", async ({page}) => {
  for (const route of ["/","/shop.html","/product.html?id=1","/cart.html","/checkout.html","/about.html","/contact.html","/signin.html","/login.html","/signup.html"]) {
    await page.goto(route);
    await expect(page.locator("header.site-header")).toBeVisible();
    await expect(page.locator("footer.site-footer")).toBeVisible();
    await expect(page.locator("#main-content")).toBeVisible();
  }
});
test("landing page introduces VOLT and links into the shop", async ({page}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Objects for");
  await expect(page.locator(".demo-disclaimer")).toContainText("NO LIVE INVENTORY OR PAYMENTS");
  await expect(page.locator("#featured-grid .product-card")).toHaveCount(4);
  await page.getByRole("link",{name:/Explore the edit/i}).first().click();
  await expect(page).toHaveURL(/index.html#catalogue/);
});
test("index page is the primary product listing and filters the catalogue", async ({page}) => {
  await page.goto("/");
  const cards = page.locator("#product-grid .product-card");
  await expect(cards).toHaveCount(12);
  await page.locator('[data-category="Fashion"]').click();
  await expect(cards).toHaveCount(4);
  await page.locator('[data-category="All"]').click();
  await page.locator("#product-search").fill("hoodie");
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText("Essential Streetwear Hoodie");
});
test("landing hero cycles through all four featured products and exposes manual controls", async ({page}) => {
  await page.goto("/");
  await expect(page.locator("[data-hero-slide]")).toHaveCount(4);
  await expect(page.locator("#hero-feature-caption")).toContainText("STUDIO WIRELESS");
  await page.locator('[data-hero-slide="2"]').click();
  await expect(page.locator("#hero-feature-caption")).toContainText("AIRLITE ULTRABOOK 14");
  await expect(page.locator('[data-hero-slide="2"]')).toHaveAttribute("aria-pressed","true");
  await expect(page.locator(".ticker-track")).toBeVisible();
});
test("shop renders product images and reveals cards as they enter view", async ({page}) => {
  await page.goto("/shop.html");
  const cards=page.locator("#product-grid .product-card");
  await expect(cards).toHaveCount(12);
  const firstCard=cards.first();
  await firstCard.scrollIntoViewIfNeeded();
  await expect(firstCard).toHaveClass(/is-revealed/);
  const image=firstCard.locator("img");
  await expect.poll(()=>image.evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
});
test("shop filters, searches and sorts the catalogue", async ({page}) => {
  await page.goto("/shop.html");
  await expect(page.locator("#product-grid .product-card")).toHaveCount(12);
  await page.locator('[data-category="Electronics"]').click();
  await expect(page.locator("#product-grid .product-card")).toHaveCount(4);
  await page.locator('[data-category="Fashion"]').click();
  await expect(page.locator("#product-grid .product-card")).toHaveCount(4);
  await page.locator('[data-category="Accessories"]').click();
  await expect(page.locator("#product-grid .product-card")).toHaveCount(4);
  await page.locator('[data-category="All"]').click();
  await page.locator("#product-search").fill("Nova Pro");
  await expect(page.locator("#product-grid .product-card")).toHaveCount(1);
});
test("product detail route resolves product IDs and adds to shared cart", async ({page}) => {
  await page.goto("/product.html?id=1");
  await expect(page.locator(".product-detail-copy h1")).toContainText("Studio Wireless Headphones");
  await page.locator("#product-quantity").fill("2");
  await page.locator("#product-add").click();
  await expect(page.locator("#cart-count")).toHaveText("02");
  await page.goto("/cart.html");
  await expect(page.locator(".cart-row")).toHaveCount(1);
  await expect(page.locator(".cart-row")).toContainText("Studio Wireless Headphones");
});
test("cart quantities persist and checkout creates a local demo order", async ({page}) => {
  await page.goto("/product.html?id=2");
  await page.locator("#product-add").click();
  await page.goto("/cart.html");
  await page.locator('[data-qty="2"][data-delta="1"]').click();
  await expect(page.locator(".cart-row")).toContainText("2");
  await page.goto("/checkout.html");
  await page.locator("#co-name").fill("Demo Customer");
  await page.locator("#co-email").fill("demo@example.com");
  await page.locator("#co-phone").fill("08000000000");
  await page.locator("#co-address").fill("1 Demo Street");
  await page.locator("#co-city").fill("Lagos");
  await page.locator("#checkout-form button[type=button]").click();
  await expect(page.locator("#checkout-page")).toContainText("DEMO ORDER CREATED");
  await expect(page.locator("#checkout-page")).toContainText("No payment was taken");
});
test("cart removal asks for confirmation before deleting an item", async ({page}) => {
  await page.goto("/product.html?id=1");
  await page.locator("#product-add").click();
  await page.goto("/cart.html");
  await page.locator(".remove-item").click();
  await expect(page.locator("#remove-modal")).toBeVisible();
  await expect(page.locator("#remove-modal-message")).toContainText("Studio Wireless Headphones");
  await page.locator("#cancel-remove").click();
  await expect(page.locator(".cart-row")).toHaveCount(1);
  await page.locator(".remove-item").click();
  await page.locator("#remove-modal .button-primary").click();
  await expect(page.locator(".cart-row")).toHaveCount(0);
});
test("wishlist and theme preferences are shared across pages", async ({page}) => {
  await page.goto("/shop.html");
  const wishlistButton = page.locator('[data-wish="1"]');
  await expect(wishlistButton).toBeVisible();
  await wishlistButton.click({ timeout: 5000 });
  await expect(page.locator('[data-wish="1"]')).toHaveAttribute("aria-pressed","true");

  const arcticThemeButton = page.locator('[data-theme-choice="arctic"]');
  await expect(arcticThemeButton).toBeVisible();
  await arcticThemeButton.click({ timeout: 5000 });
  await expect(page.locator("html")).toHaveAttribute("data-theme","arctic");

  await page.goto("/about.html");
  await expect(page.locator("html")).toHaveAttribute("data-theme","arctic");
  await page.goto("/shop.html");
  await expect(page.locator('[data-wish="1"]')).toHaveAttribute("aria-pressed","true");
});
test("sign-in and registration clearly remain demo-only", async ({page}) => {
  await page.goto("/signin.html");
  await page.locator('[data-auth-mode="register"]').click();
  await page.locator("#register-name").fill("Demo User");
  await page.locator("#register-email").fill("demo@example.com");
  await page.locator("#register-password").fill("example123");
  await page.locator("#register-form button[type=button]").click();
  await expect(page.locator("#auth-feedback")).toContainText("password is discarded");
  await expect(page.locator("#account-status")).toContainText("Demo User");
});
test("contact form previews but does not send messages", async ({page}) => {
  await page.goto("/contact.html");
  await page.locator("#contact-name").fill("Demo");
  await page.locator("#contact-email").fill("demo@example.com");
  await page.locator("#contact-subject").fill("Question");
  await page.locator("#contact-message").fill("Hello");
  await page.locator("#contact-form button[type=button]").click();
  await expect(page.locator("#contact-feedback")).toContainText("does not send");
});

test("dedicated signup validates details and login starts a user session", async ({page}) => {
  await page.goto("/signup.html");
  await page.evaluate(() => localStorage.removeItem("currentUser"));
  await page.locator("#signup-name").fill("New Demo User");
  await page.locator("#signup-email").fill("new-demo@example.com");
  await page.locator("#signup-password").fill("sample123");
  await page.locator("#signup-confirm-password").fill("sample123");
  await page.getByRole("button", {name:/Create account/i}).click();
  await expect(page).toHaveURL(/login.html/);
  await expect(page.locator("#login-feedback")).toContainText("account is ready");
  await page.locator("#login-email").fill("new-demo@example.com");
  await page.locator("#login-password").fill("sample123");
  await page.getByRole("button", {name:/Log in/i}).click();
  await expect(page).toHaveURL(/index.html/);
  await expect(page.locator("#user-greeting")).toContainText("NEW");
});

test("signed-out visitors cannot open the shopping bag", async ({page}) => {
  await page.goto("/shop.html");
  await page.evaluate(() => localStorage.removeItem("currentUser"));
  await page.goto("/cart.html");
  await expect(page).toHaveURL(/login.html/);
});
