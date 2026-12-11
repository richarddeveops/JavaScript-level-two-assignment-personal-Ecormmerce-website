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

test("catalogue contains all 61 unique products, including eight Fashion products", () => {
  const products = loadProducts();
  assert.equal(products.length, 61);
  assert.equal(new Set(products.map(product => product.id)).size, 61);
  assert.equal(products.filter(product => product.category === "Fashion").length, 8);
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
  assert.equal(counts.Fashion, 8);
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

test("storefront functions are split into shared and page-specific files", () => {
  const files = [
    "core.js", "auth.js", "commerce.js", "shared.js", "landing.js", "shop.js",
    "product.js", "cart.js", "checkout.js", "account.js", "contact.js"
  ];
  const sources = files.map(file => read("assets/js/" + file)).join("\n");
  for (const functionName of [
    "getCart", "getCartStorageKey", "addToCart", "changeCartQuantity", "removeFromCart",
    "getWishlist", "toggleWishlist", "renderProducts", "updateShop",
    "setupHomePage", "setupHero", "setupProductPage", "renderCart",
    "setupCheckoutPage", "setupSigninPage", "setupContactPage", "setupHeader",
    "signUp", "logIn", "signOut", "protectPage", "renderOrderHistory"
  ]) {
    assert.match(sources, new RegExp("function " + functionName + "\\("));
  }
});

test("each page loads shared scripts before its own page script", () => {
  const expected = {
    "index.html": "landing.js",
    "shop.html": "shop.js",
    "product.html": "product.js",
    "cart.html": "cart.js",
    "checkout.html": "checkout.js",
    "about.html": "about.js",
    "contact.html": "contact.js",
    "signin.html": "account.js",
    "login.html": "",
    "signup.html": ""
  };
  for (const [page, pageScript] of Object.entries(expected)) {
    const html = read(page);
    const scripts = [...html.matchAll(new RegExp('<script src="([^"]+)" defer>', "g"))].map(match => match[1]);
    assert.deepEqual(scripts.slice(0, 5), [
      "assets/js/products.js", "assets/js/core.js", "assets/js/auth.js",
      "assets/js/commerce.js", "assets/js/shared.js"
    ], page + " must load shared scripts in order");
    if (pageScript) assert.equal(scripts[5], "assets/js/" + pageScript);
    else assert.equal(scripts.length, 5);
    assert.doesNotMatch(html, new RegExp('type="module"'));
    assert.doesNotMatch(html, new RegExp('assets/js/multipage.js'));
  }
});
