const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const pages = ["index.html", "shop.html", "product.html", "cart.html", "checkout.html", "about.html", "contact.html", "signin.html"];
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("all eight storefront routes are separate HTML documents", () => {
  for (const page of pages) {
    assert.ok(fs.existsSync(path.join(root, page)), "Missing page: " + page);
    const html = read(page);
    assert.match(html, /<html lang="en"/i);
    assert.match(html, /<main\\b[^>]*id="main-content"/i);
    assert.equal((html.match(/<h1\\b/g) || []).length, 1, page + " must have one primary heading");
    assert.match(html, /<header\\b/);
    assert.match(html, /<nav\\b/);
    assert.match(html, /<footer\\b/);
    assert.match(html, /assets\\/js\\/products.js/);
    assert.match(html, /assets\\/js\\/core.js/);
    assert.match(html, /assets\\/js\\/commerce.js/);
    assert.match(html, /assets\\/js\\/shared.js/);
    assert.match(html, /defer/);
    assert.match(html, /assets\\/css\\/multipage.css/);
    assert.doesNotMatch(html, /assets\\/js\\/multipage.js/);
  }
});

test("landing page clearly introduces the store and demo limitations", () => {
  const html = read("index.html");
  assert.match(html, /Objects for/);
  assert.match(html, /NO LIVE INVENTORY OR PAYMENTS/i);
  assert.match(html, /illustrative sample data/i);
  assert.match(html, /href="shop.html"/);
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
    for (const match of html.matchAll(/<img\\b[^>]*>/g)) {
      const tag = match[0];
      const src = tag.match(/src="([^"]+)"/)?.[1];
      const alt = tag.match(/alt="([^"]*)"/)?.[1];
      assert.ok(alt?.trim(), page + " has an image without alt text");
      if (src && !/^(https?:|data:|\\/\\/)/i.test(src)) {
        assert.ok(fs.existsSync(path.join(root, src)), "Missing image: " + src);
      }
    }
  }
});

test("catalogue remains complete and all product image paths are valid", () => {
  const source = read("assets/js/products.js");
  const sandbox = {};
  vm.runInNewContext(source + "\\nthis.products = products;", sandbox);
  const products = sandbox.products;
  assert.equal(products.length, 53);
  assert.equal(new Set(products.map(product => product.id)).size, 53);
  for (const product of products) {
    assert.ok(product.name && product.category && product.price > 0);
    assert.ok(fs.existsSync(path.join(root, product.image)), "Missing image: " + product.image);
  }
});

test("shared storefront logic persists cart, wishlist and theme across pages", () => {
  const js = ["core.js", "commerce.js", "shared.js"].map(file => read("assets/js/" + file)).join("\\n");
  assert.match(js, /saveData\\("cart"/);
  assert.match(js, /saveData\\("wishlist"/);
  assert.match(js, /saveData\\("theme"/);
  assert.match(js, /product\\.html\\?id=/);
});

test("checkout and contact flows explicitly avoid real transactions or message delivery", () => {
  const js = ["checkout.js", "contact.js"].map(file => read("assets/js/" + file)).join("\\n");
  assert.match(js, /No payment is processed/);
  assert.match(js, /does not send or store messages/);
  assert.match(js, /DEMO ORDER CREATED/i);
});
