const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const pages = ["index.html", "shop.html", "product.html", "cart.html", "checkout.html", "about.html", "contact.html", "signin.html", "login.html", "signup.html"];
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("all storefront routes are separate HTML documents", () => {
  for (const page of pages) {
    assert.ok(fs.existsSync(path.join(root, page)), "Missing page: " + page);
    const html = read(page);
    assert.match(html, /<html lang="en"/i);
    assert.match(html, /<main\b[^>]*id="main-content"/i);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, page + " must have one primary heading");
    assert.match(html, /<header\b/);
    assert.match(html, /<nav\b/);
    assert.match(html, /<footer\b/);
    assert.ok(html.includes("assets/js/products.js"));
    assert.ok(html.includes("assets/js/core.js"));
    assert.ok(html.includes("assets/js/commerce.js"));
    assert.ok(html.includes("assets/js/shared.js"));
    assert.ok(html.includes("assets/css/multipage.css"));
    assert.ok(!html.includes("assets/js/multipage.js"));
    assert.match(html, /defer/);
  }
});

test("landing page clearly introduces the store and demo limitations", () => {
  const html = read("index.html");
  assert.match(html, /Objects for/);
  assert.match(html, /NO LIVE INVENTORY OR PAYMENTS/i);
  assert.match(html, /illustrative sample data/i);
  assert.ok(html.includes('href="shop.html"'));
});

test("sign-in page distinguishes local demo profiles from real authentication", () => {
  const html = read("signin.html");
  const js = read("assets/js/account.js");
  assert.match(html, /Sign in/);
  assert.match(html, /Create account/);
  assert.match(html, /No server authentication/);
  assert.match(js, /password is discarded/);
  assert.match(js, /password field is not stored or verified/);
});

test("all authored local images on static pages have alt text and exist", () => {
  for (const page of pages) {
    const html = read(page);
    for (const match of html.matchAll(/<img\b[^>]*>/g)) {
      const tag = match[0];
      const src = tag.match(/src="([^"]+)"/)?.[1];
      const alt = tag.match(/alt="([^"]*)"/)?.[1];
      assert.ok(alt?.trim(), page + " has an image without alt text");
      if (src && !src.startsWith("http") && !src.startsWith("data:") && !src.startsWith("//")) {
        assert.ok(fs.existsSync(path.join(root, src)), "Missing image: " + src);
      }
    }
  }
});

test("catalogue remains complete and all product image paths are valid", () => {
  const source = read("assets/js/products.js");
  const sandbox = {};
  vm.runInNewContext(source + "\nthis.products = products;", sandbox);
  const products = sandbox.products;
  assert.equal(products.length, 61);
  assert.equal(new Set(products.map(product => product.id)).size, 61);
  assert.equal(products.filter(product => product.category === "Fashion").length, 8);
  for (const product of products) {
    assert.ok(product.name && product.category && product.price > 0);
    assert.ok(fs.existsSync(path.join(root, product.image)), "Missing image: " + product.image);
  }
});

test("shared storefront logic keeps each signed-in user cart separate", () => {
  const js = ["core.js", "commerce.js", "shared.js"].map(file => read("assets/js/" + file)).join("\n");
  assert.ok(js.includes("saveData(getCartStorageKey(), cart)"));
  assert.ok(js.includes("getCartStorageKey"));
  assert.ok(js.includes('saveData("wishlist"'));
  assert.ok(js.includes('saveData("theme"'));
  assert.ok(js.includes("product.html?id="));
});

test("checkout and contact flows explicitly avoid real transactions or message delivery", () => {
  const js = ["checkout.js", "contact.js"].map(file => read("assets/js/" + file)).join("\n");
  assert.ok(js.includes("No payment is processed"));
  assert.ok(js.includes("does not send or store messages"));
  assert.match(js, /DEMO ORDER CREATED/i);
});

test("account pages provide registration, login and protected user sessions", () => {
  const signup = read("signup.html");
  const login = read("login.html");
  const auth = read("assets/js/auth.js");
  assert.match(signup, /signup-name/);
  assert.match(signup, /signup-email/);
  assert.match(signup, /signup-password/);
  assert.match(signup, /signup-confirm-password/);
  assert.ok(auth.includes('localStorage.setItem("users"'));
  assert.ok(auth.includes('localStorage.setItem("currentUser"'));
  assert.ok(auth.includes("password.length < 6"));
  assert.ok(auth.includes("password !== confirmPassword"));
  assert.ok(auth.includes("protectedPages"));
  assert.ok(login.includes("logIn()"));
});
