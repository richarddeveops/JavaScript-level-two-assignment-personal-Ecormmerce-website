const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

function loadProducts() {
  const source = read("assets/js/products.js");
  const sandbox = {};
  vm.runInNewContext(source + "\nthis.products = products;", sandbox);
  return sandbox.products;
}

test("catalogue contains all 53 unique products", () => {
  const products = loadProducts();

  assert.equal(products.length, 53);
  assert.equal(new Set(products.map(product => product.id)).size, 53);
});

test("catalogue retains the expected department totals", () => {
  const products = loadProducts();
  const counts = {};

  for (const product of products) {
    counts[product.category] = (counts[product.category] || 0) + 1;
  }

  assert.equal(counts.Audio, 10);
  assert.equal(counts.Phones, 11);
  assert.equal(counts.Computers, 11);
  assert.equal(counts.Wearables, 9);
  assert.equal(counts.Accessories, 5);
  assert.equal(counts.Gaming, 7);
});

test("every catalogue entry has a valid local image path and product details", () => {
  const products = loadProducts();

  for (const product of products) {
    assert.ok(product.name);
    assert.ok(product.category);
    assert.ok(product.price > 0);
    assert.ok(product.image.startsWith("assets/images/"));
    assert.ok(fs.existsSync(path.join(root, product.image)), "Missing image: " + product.image);
  }
});

test("storefront logic contains the required page and shopping functions", () => {
  const sources = [
    "core.js", "commerce.js", "shared.js", "landing.js", "shop.js",
    "product.js", "cart.js", "checkout.js", "account.js", "contact.js"
  ].map(file => read("assets/js/" + file)).join("\\n");

  for (const functionName of [
    "getCart", "addToCart", "changeCartQuantity", "removeFromCart",
    "getWishlist", "toggleWishlist", "renderProducts", "updateShop",
    "setupHomePage", "setupHero", "setupProductPage", "renderCart",
    "setupCheckoutPage", "setupSigninPage", "setupContactPage", "setupHeader"
  ]) {
    assert.match(sources, new RegExp("function " + functionName + "\\\\("));
  }
});

test("storefront scripts use classic deferred loading rather than module imports", () => {
  for (const page of [
    "index.html", "shop.html", "product.html", "cart.html",
    "checkout.html", "about.html", "contact.html", "signin.html"
  ]) {
    const html = read(page);
    assert.match(html, /assets\/js\/products\.js" defer/);
    assert.match(html, /assets\/js\/multipage\.js" defer/);
    assert.doesNotMatch(html, /type="module"/);
  }
});
