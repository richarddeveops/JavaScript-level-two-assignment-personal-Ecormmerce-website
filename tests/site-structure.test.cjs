const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((match) => [match[1], match[2]]));
}

test("document exposes accessible landmarks and one primary heading", () => {
  assert.match(html, /<html\s+lang="en"/i);
  assert.match(html, /<main\b[^>]*id="main-content"/i);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /<header\b/);
  assert.match(html, /<nav\b/);
  assert.match(html, /<footer\b/);
});

test("document IDs are unique", () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual([...new Set(duplicates)], []);
});

test("every local in-page link points to an existing element", () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const links = [...html.matchAll(/<a\b[^>]*>/g)].map((match) => attributes(match[0]));
  const missing = links.map((link) => link.href).filter((href) => href?.startsWith("#") && href.length > 1)
    .map((href) => href.slice(1)).filter((id) => !ids.has(id));
  assert.deepEqual([...new Set(missing)], []);
});

test("every authored image has alternative text and a real local asset", () => {
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => attributes(match[0]));
  assert.ok(images.length > 0);
  for (const image of images) {
    assert.ok(image.alt?.trim(), `Missing alt text for ${image.src || "image"}`);
    if (image.src && !/^(https?:|data:|\/\/)/i.test(image.src)) {
      assert.ok(fs.existsSync(path.join(root, image.src)), `Missing image asset: ${image.src}`);
    }
  }
});

test("demo limitations are disclosed in the storefront itself", () => {
  assert.match(html, /NO LIVE INVENTORY OR PAYMENTS/i);
  assert.match(html, /illustrative demo data/i);
  assert.match(html, /No payment is processed/i);
  assert.match(html, /no email is stored or sent/i);
});

test("catalogue IDs and local image references are valid", async () => {
  const { products } = await import("../assets/js/products.js");
  const ids = products.map((product) => product.id);
  assert.equal(new Set(ids).size, ids.length, "Product IDs must be unique");
  assert.equal(products.length, 53);
  for (const product of products) {
    assert.ok(product.name?.trim(), `Product ${product.id} needs a name`);
    assert.ok(product.category?.trim(), `Product ${product.id} needs a category`);
    assert.ok(Number.isFinite(product.price) && product.price > 0, `Product ${product.id} needs a positive price`);
    assert.ok(Array.isArray(product.specs), `Product ${product.id} needs a specs array`);
    assert.ok(fs.existsSync(path.join(root, product.image)), `Product ${product.id} image is missing: ${product.image}`);
  }
});

test("dynamic product and order dialogs clearly identify demo context", () => {
  const app = fs.readFileSync(path.join(root, "assets/js/app.js"), "utf8");
  assert.match(app, /const isDemoListing = true/);
  assert.match(app, /Demo checkout/);
  assert.match(app, /Demo order confirmation/);
  assert.match(app, /Demo order history/);
  assert.match(app, /Local demo administration/);
  assert.ok(app.includes('aria-label="Decrease ${product.name} quantity"'));
  assert.ok(app.includes('aria-label="Increase ${product.name} quantity"'));
});
