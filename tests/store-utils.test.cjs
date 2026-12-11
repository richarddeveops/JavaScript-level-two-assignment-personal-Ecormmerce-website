const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

test("normalizes valid cart rows and merges duplicate product ids", async () => {
  const store = await import("../assets/js/app.js");

  assert.deepEqual(
    store.normalizeCart([
      { id: 1, qty: 2 },
      { id: "1", qty: 3 },
      { id: 999, qty: 1 },
      { id: 2, qty: -1 }
    ]),
    [{ id: 1, qty: 5 }]
  );
});

test("caps cart quantities and rejects malformed values", async () => {
  const store = await import("../assets/js/app.js");

  assert.deepEqual(
    store.normalizeCart([
      { id: 2, qty: 200 },
      { id: 3, qty: "no" }
    ]),
    [{ id: 2, qty: 99 }]
  );
});

test("calculates subtotal using known products only", async () => {
  const store = await import("../assets/js/app.js");

  assert.equal(
    store.cartSubtotal(
      [{ id: 1, qty: 2 }, { id: 999, qty: 5 }],
      [{ id: 1, price: 100 }]
    ),
    200
  );
});

test("normalizes wishlist ids, removes duplicates and unknown ids", async () => {
  const store = await import("../assets/js/app.js");

  assert.deepEqual(
    store.normalizeWishlist([1, "2", 2, 8, 99, "bad"]),
    [1, 2, 8]
  );
});

test("normalizes account profile and lowercases email", async () => {
  const store = await import("../assets/js/app.js");

  assert.deepEqual(
    store.normalizeAccount({
      name: "  Ray  ",
      email: "RAY@EXAMPLE.COM"
    }),
    {
      name: "Ray",
      email: "ray@example.com",
      createdAt: null
    }
  );
});

test("rejects invalid account profile data", async () => {
  const store = await import("../assets/js/app.js");

  assert.equal(
    store.normalizeAccount({ name: "", email: "bad" }),
    null
  );
});


test("catalogue includes every product department and local product image", async () => {
  const source = fs.readFileSync(path.join(__dirname, "../assets/js/products.js"), "utf8");
  const sandbox = {};
  vm.runInNewContext(source + "\nthis.products = products;", sandbox);
  const products = sandbox.products;
  const counts = products.reduce((groups, product) => {
    groups[product.category] = (groups[product.category] || 0) + 1;
    return groups;
  }, {});

  assert.equal(products.length, 53);
  assert.equal(counts.Audio, 10);
  assert.equal(counts.Phones, 11);
  assert.equal(counts.Computers, 11);
  assert.equal(counts.Wearables, 9);
  assert.equal(counts.Accessories, 5);
  assert.equal(counts.Gaming, 7);

  for (const product of products) {
    assert.ok(product.image.startsWith("assets/images/"));
    assert.ok(product.name);
    assert.ok(product.category);
    assert.ok(product.price > 0);
  }
});
