import { products } from "./products.js";

/*
  VOLT MARKET — MAIN JAVASCRIPT FILE

  This file contains the store's behaviour in one place:
  product filtering, cart, wishlist, account demo, checkout,
  order history, admin demo and theme switching.
*/

// --------------------------------------------------
// 1. SMALL HELPER FUNCTIONS
// --------------------------------------------------

const select = (selector, parent = document) => parent.querySelector(selector);

function formatMoney(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

function readStorage(key, fallback = null) {
  try {
    const savedValue = localStorage.getItem("volt-" + key);
    return savedValue === null ? fallback : JSON.parse(savedValue);
  } catch (error) {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem("volt-" + key, JSON.stringify(value));
  } catch (error) {
    // The store can still run if browser storage is unavailable.
  }
}

// These functions are exported so the small test file can check them.
export function normalizeCart(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  const cleanCart = new Map();

  items.forEach((item) => {
    const id = Number(item?.id);
    const quantity = Math.floor(Number(item?.qty));

    if (!products.some((product) => product.id === id)) {
      return;
    }

    if (!Number.isFinite(quantity) || quantity < 1) {
      return;
    }

    const previousQuantity = cleanCart.get(id) || 0;
    cleanCart.set(id, Math.min(99, previousQuantity + quantity));
  });

  return Array.from(cleanCart, ([id, qty]) => ({ id, qty }));
}

export function cartSubtotal(cartItems, productList = products) {
  return cartItems.reduce((total, item) => {
    const product = productList.find((entry) => entry.id === item.id);

    if (!product) {
      return total;
    }

    return total + product.price * item.qty;
  }, 0);
}

export function normalizeWishlist(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  const validIds = products.map((product) => product.id);

  return [...new Set(
    items
      .map(Number)
      .filter((id) => validIds.includes(id))
  )];
}

export function normalizeAccount(account) {
  if (!account || typeof account !== "object") {
    return null;
  }

  const name = String(account.name || "").trim().slice(0, 60);
  const email = String(account.email || "").trim().toLowerCase().slice(0, 120);

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return null;
  }

  return {
    name,
    email,
    createdAt: account.createdAt || null
  };
}

// --------------------------------------------------
// 2. STORE DATA AND CURRENT SHOPPING STATE
// --------------------------------------------------

let cart = normalizeCart(readStorage("cart", []));
let wishlist = normalizeWishlist(readStorage("wishlist", []));
let activeCategory = "All";
let searchText = "";
let sortOption = "featured";
let selectedFinish = readStorage("headphone-finish", "graphite");

const finishOptions = [
  { id: "graphite", label: "GRAPHITE", alt: "Studio headphones in graphite" },
  { id: "silver", label: "SILVER", alt: "Studio headphones in silver" },
  { id: "midnight", label: "MIDNIGHT", alt: "Studio headphones in midnight blue" }
];

if (!finishOptions.some((finish) => finish.id === selectedFinish)) {
  selectedFinish = "graphite";
}

let toastTimer;

// --------------------------------------------------
// 3. MESSAGES AND HEADER COUNTS
// --------------------------------------------------

function showMessage(message) {
  const toast = select("#toast");

  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function updateHeaderCounts() {
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartElement = select("#cart-count");
  const wishlistElement = select("#wishlist-count");

  if (cartElement) {
    cartElement.textContent = String(cartCount).padStart(2, "0");
  }

  if (wishlistElement) {
    wishlistElement.textContent = String(wishlist.length);
  }
}

// --------------------------------------------------
// 4. PRODUCT DISPLAY, SEARCH AND FILTERING
// --------------------------------------------------

function createFinishOptions(product, context = 'card') {
  if (product.id !== 1) {
    return "";
  }

  const finishLabels = finishOptions.map((finish) => {
    const checked = selectedFinish === finish.id ? "checked" : "";

    return `
      <input
        class="vm-variant-input"
        type="radio"
        name="vm-headphone-finish-${context}"
        id="vm-finish-${context}-${finish.id}"
        value="${finish.id}"
        ${checked}
        aria-label="${finish.label} finish"
      >

      <label
        class="vm-variant-panel vm-finish-${finish.id}"
        for="vm-finish-${context}-${finish.id}"
      >
        <img src="${product.image}" alt="${finish.alt}">
        <span>${finish.label}</span>
      </label>
    `;
  }).join("");

  return `
    <div class="vm-variant-accordion" role="group" aria-label="Headphone finish options">
      <span class="vm-variant-heading">AVAILABLE FINISHES</span>
      <div class="vm-variant-panels">
        ${finishLabels}
      </div>
    </div>
  `;
}

function createProductCard(product, index) {
  const number = String(index + 1).padStart(2, "0");
  const isSaved = wishlist.includes(product.id);
  const badgeClass = product.id === 1
    ? "product-badge"
    : "product-badge badge-outline";
  const finishClass = product.id === 1
    ? " vm-card-finish-" + selectedFinish
    : "";

  return `
    <article class="product-card${finishClass}" data-product-id="${product.id}">
      <div
        class="product-visual"
        data-view="${product.id}"
        role="button"
        tabindex="0"
        aria-label="View ${product.name} details"
      >
        <span class="product-number">
          ${number} / ${product.category.toUpperCase()}
        </span>

        ${product.tag
          ? `<span class="${badgeClass}">${product.tag}</span>`
          : ""}

        <button
          class="wish-toggle"
          type="button"
          data-wish="${product.id}"
          aria-pressed="${isSaved}"
          aria-label="${isSaved ? "Remove" : "Add"} ${product.name} ${isSaved ? "from" : "to"} wishlist"
        >
          ${isSaved ? "♥" : "♡"}
        </button>

        <img src="${product.image}" alt="${product.name}" loading="lazy">

        <button
          class="product-visual-plus"
          type="button"
          data-add="${product.id}"
          aria-label="Add ${product.name} to bag"
          title="Add to bag"
        >
          +
        </button>
      </div>

      ${createFinishOptions(product, "modal")}

      <div class="product-details">
        <div>
          <h3>
            <button
              type="button"
              class="product-title-btn"
              data-view="${product.id}"
            >
              ${product.name}
            </button>
          </h3>
          <p>${product.description}</p>
        </div>

        <strong>${formatMoney(product.price)}</strong>
      </div>
    </article>
  `;
}

function displayProducts() {
  let visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const searchableText = (
      product.name + " " +
      product.category + " " +
      product.description
    ).toLowerCase();

    return matchesCategory && searchableText.includes(searchText);
  });

  if (sortOption === "price-low") {
    visibleProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOption === "price-high") {
    visibleProducts.sort((a, b) => b.price - a.price);
  }

  if (sortOption === "name") {
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  const productGrid = select("#product-grid");
  const emptyMessage = select("#empty-state");
  const selectedCount = select("#selected-count");

  if (productGrid) {
    productGrid.innerHTML = visibleProducts
      .map((product, index) => createProductCard(product, index))
      .join("");
    observeScrollEntrances();
  }

  if (emptyMessage) {
    emptyMessage.classList.toggle("hidden", visibleProducts.length > 0);
  }

  if (selectedCount) {
    selectedCount.textContent = String(visibleProducts.length).padStart(2, "0");
  }
}

function changeCategory(category) {
  activeCategory = category;

  select("#category-tabs")
    ?.querySelectorAll("button[data-category]")
    .forEach((button) => {
      const isActive = button.dataset.category === category;

      button.classList.toggle("category-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

  displayProducts();
}

// --------------------------------------------------
// 5. SHOPPING BAG AND WISHLIST
// --------------------------------------------------

function openDrawer(title, content, footer = "") {
  select("#drawer-title").textContent = title;
  select("#drawer-content").innerHTML = content;
  select("#drawer-foot").innerHTML = footer;
  const drawer = select("#drawer");
  if (window.bootstrap && drawer) window.bootstrap.Offcanvas.getOrCreateInstance(drawer).show();
}

function closeDrawer() {
  const drawer = select("#drawer");
  if (window.bootstrap && drawer) window.bootstrap.Offcanvas.getOrCreateInstance(drawer).hide();
}

function addToCart(productId) {
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.qty = Math.min(99, existingItem.qty + 1);
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveStorage("cart", cart);
  updateHeaderCounts();
  const bagCount = select("#cart-count");
  if (bagCount) {
    bagCount.classList.remove("animate__animated", "animate__bounceIn");
    void bagCount.offsetWidth;
    bagCount.classList.add("animate__animated", "animate__bounceIn");
    bagCount.addEventListener("animationend", () => bagCount.classList.remove("animate__animated", "animate__bounceIn"), { once: true });
  }

  const finishMessage = productId === 1
    ? " (" + selectedFinish.toUpperCase() + ")"
    : "";

  showMessage("Added to your bag" + finishMessage);
}

function showCart() {
  if (cart.length === 0) {
    openDrawer(
      "Your bag",
      '<p class="empty-state">Your bag is waiting for something good.</p>'
    );
    return;
  }

  const rows = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);

    if (!product) {
      return "";
    }

    return `
      <div class="drawer-row">
        <img src="${product.image}" alt="${product.name}">

        <div>
          <h3>${product.name}</h3>
          <p>${formatMoney(product.price)}</p>

          <div class="qty-control">
            <button
              type="button"
              data-qty="${product.id}"
              data-delta="-1"
              aria-label="Decrease ${product.name} quantity"
            >−</button>

            <span>${item.qty}</span>

            <button
              type="button"
              data-qty="${product.id}"
              data-delta="1"
              aria-label="Increase ${product.name} quantity"
            >+</button>
          </div>
        </div>

        <button
          type="button"
          class="icon-button"
          data-remove="${product.id}"
          aria-label="Remove ${product.name}"
        >×</button>
      </div>
    `;
  }).join("");

  const total = cartSubtotal(cart);

  openDrawer(
    "Your bag",
    rows,
    `
      <div class="drawer-total">
        <span>Subtotal</span>
        <span>${formatMoney(total)}</span>
      </div>

      <button
        type="button"
        class="button button-primary"
        id="checkout-start"
      >
        Continue to checkout ↗
      </button>
    `
  );
}

function showWishlist() {
  const savedProducts = products.filter((product) =>
    wishlist.includes(product.id)
  );

  const content = savedProducts.length
    ? savedProducts.map((product) => `
        <div class="drawer-row">
          <img src="${product.image}" alt="${product.name}">

          <div>
            <h3>${product.name}</h3>
            <p>${formatMoney(product.price)}</p>
            <button
              type="button"
              class="text-link"
              data-add="${product.id}"
            >
              Add to bag +
            </button>
          </div>

          <button
            type="button"
            class="icon-button"
            data-wish="${product.id}"
            aria-label="Remove ${product.name} from wishlist"
          >♥</button>
        </div>
      `).join("")
    : '<p class="empty-state">Save the pieces you want to come back to.</p>';

  openDrawer("Saved pieces", content);
}

function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
    showMessage("Removed from saved pieces");
  } else {
    wishlist.push(productId);
    showMessage("Saved to wishlist");
  }

  saveStorage("wishlist", wishlist);
  updateHeaderCounts();
  displayProducts();
}

// --------------------------------------------------
// 6. PRODUCT DETAILS
// --------------------------------------------------

function showProductDetails(productId) {
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return;
  }

  // Every catalogue record is sample data, so every detail view carries the disclosure.
  const isDemoListing = true;
  const details = `
    <div class="detail-layout">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <span class="product-category">${product.category}${product.rating ? " · ★ " + product.rating : " · Catalogue listing"}</span>
        <h2 id="product-modal-title">${product.name}</h2>
        <p>${product.description}</p>
        <div class="detail-price">${formatMoney(product.price)}</div>
        ${createFinishOptions(product, "modal")}
        ${isDemoListing ? '<p class="demo-product-notice" role="note">ILLUSTRATIVE DEMO ENTRY — confirm the exact model, specifications, availability and final price before purchase.</p>' : ""}
        <h4>At a glance</h4>
        <ul>${product.specs.map((specification) => `<li>${specification}</li>`).join("")}</ul>
        <button class="button button-primary" type="button" data-modal-add="${product.id}">Add to bag ↗</button>
      </div>
    </div>
  `;
  select("#product-dialog-content").innerHTML = details;
  window.bootstrap?.Modal.getOrCreateInstance(select("#product-dialog")).show();
}

// --------------------------------------------------
// 7. DEMO CUSTOMER ACCOUNT
// --------------------------------------------------

function showAccount() {
  const account = normalizeAccount(readStorage("user"));

  if (account) {
    select("#account-content").innerHTML = `
      <div class="account-panel">
        <p class="eyebrow">YOUR VOLT ACCOUNT</p>
        <h2>Welcome back, ${account.name}</h2>
        <p>
          Signed in as ${account.email}.
          This is a local demo account on this browser.
        </p>

        <button
          type="button"
          class="button button-primary"
          id="account-logout"
        >
          Sign out
        </button>
      </div>
    `;
  } else {
    select("#account-content").innerHTML = `
      <div class="account-panel">
        <p class="eyebrow">YOUR VOLT ACCOUNT</p>
        <h2>Welcome to Volt.</h2>
        <p>
          Create a demo account or sign in.
          Details stay in this browser only.
        </p>

        <form id="account-form">
          <div class="form-field">
            <label for="account-name">Name</label>
            <input id="account-name" name="name" required>
          </div>

          <div class="form-field">
            <label for="account-email">Email</label>
            <input
              id="account-email"
              name="email"
              type="email"
              required
            >
          </div>

          <button type="submit" class="button button-primary">
            Create demo account ↗
          </button>
        </form>
      </div>
    `;
  }

  select("#account-dialog").showModal();
}

function handleAccountSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const account = normalizeAccount({
    name: formData.get("name"),
    email: formData.get("email")
  });

  if (!account) {
    showMessage("Please enter a valid name and email");
    return;
  }

  saveStorage("user", account);
  select("#account-dialog").close();
  showMessage("Demo account created");
}

// --------------------------------------------------
// 8. CHECKOUT AND ORDER CREATION
// --------------------------------------------------

function createCheckoutDialog() {
  if (select("#checkout-dialog")) {
    return;
  }

  const dialog = document.createElement("dialog");
  dialog.id = "checkout-dialog";
  dialog.className = "account-dialog";
  dialog.setAttribute("aria-label", "Demo checkout");

  dialog.innerHTML = `
    <button
      class="dialog-close"
      type="button"
      data-checkout-close
      aria-label="Close checkout"
    >×</button>

    <div class="account-panel">
      <p class="eyebrow">A SIMPLE DEMO CHECKOUT</p>
      <h2>Delivery details.</h2>
      <p>
        This is a simulated order. No payment will be collected
        and no real transaction is made.
      </p>

      <div id="checkout-summary"></div>

      <form id="checkout-form">
        <div class="form-field">
          <label for="co-name">Full name</label>
          <input id="co-name" name="name" autocomplete="name" required>
        </div>

        <div class="form-field">
          <label for="co-email">Email address</label>
          <input
            id="co-email"
            name="email"
            type="email"
            autocomplete="email"
            required
          >
        </div>

        <div class="form-field">
          <label for="co-phone">Phone number</label>
          <input
            id="co-phone"
            name="phone"
            type="tel"
            autocomplete="tel"
            required
          >
        </div>

        <div class="form-field">
          <label for="co-address">Delivery address</label>
          <input
            id="co-address"
            name="address"
            autocomplete="street-address"
            required
          >
        </div>

        <div class="form-field">
          <label for="co-city">City</label>
          <input id="co-city" name="city" required>
        </div>

        <div class="form-field">
          <label for="co-payment">Demo payment option</label>
          <select id="co-payment" name="payment">
            <option>Pay on delivery (simulation)</option>
            <option>Bank transfer (simulation)</option>
          </select>
        </div>

        <button class="button button-primary" type="submit">
          Place demo order ↗
        </button>
      </form>
    </div>
  `;

  document.body.append(dialog);
}

function openCheckout() {
  if (cart.length === 0) {
    return;
  }

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);
  const totalPrice = cartSubtotal(cart);

  select("#checkout-summary").innerHTML = `
    <p>
      <strong>${totalItems} items</strong> · ${formatMoney(totalPrice)}
    </p>
  `;

  select("#checkout-dialog").showModal();
}

function finishCheckout(event) {
  event.preventDefault();

  if (cart.length === 0) {
    select("#checkout-dialog").close();
    return;
  }

  const formData = new FormData(event.target);

  const orderItems = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      qty: item.qty,
      image: product.image
    };
  });

  const total = orderItems.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  const orders = readStorage("orders", []);

  const order = {
    id: "VLT-" + Date.now().toString(36).toUpperCase(),
    createdAt: new Date().toISOString(),
    status: "Processing",
    payment: "Simulation — " + formData.get("payment"),
    customer: {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city")
    },
    items: orderItems,
    total
  };

  orders.unshift(order);
  saveStorage("orders", orders);
  cart = [];
  saveStorage("cart", cart);
  updateHeaderCounts();

  select("#checkout-dialog").close();
  event.target.reset();

  showOrderConfirmation(order);
  closeDrawer();
}

function showOrderConfirmation(order) {
  const dialog = document.createElement("dialog");
  dialog.className = "account-dialog";
  dialog.setAttribute("aria-label", "Demo order confirmation");

  dialog.innerHTML = `
    <div class="account-panel">
      <p class="eyebrow">ORDER CONFIRMED</p>
      <h2>Thank you.</h2>
      <p>
        Your demo order <strong>${order.id}</strong> has been saved
        in this browser. No payment was taken.
      </p>

      <button class="button button-primary" id="order-done">
        Continue shopping ↗
      </button>
    </div>
  `;

  document.body.append(dialog);
  dialog.showModal();

  dialog.querySelector("#order-done").addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("close", () => {
    dialog.remove();
  });
}

// --------------------------------------------------
// 9. ORDER HISTORY
// --------------------------------------------------

function showOrderHistory() {
  const orders = readStorage("orders", []);
  const dialog = document.createElement("dialog");

  dialog.className = "account-dialog";
  dialog.setAttribute("aria-label", "Demo order history");

  const orderCards = orders.map((order) => {
    const itemCount = order.items.reduce((total, item) => {
      return total + item.qty;
    }, 0);

    return `
      <article class="order-card">
        <strong>${order.id}</strong>
        <p>
          ${new Date(order.createdAt).toLocaleDateString()}
          · ${order.status}
        </p>
        <p>
          ${itemCount} items ·
          <strong>${formatMoney(order.total)}</strong>
        </p>
        <small>
          ${order.customer?.name || "Guest"} · ${order.payment}
        </small>
      </article>
    `;
  }).join("");

  dialog.innerHTML = `
    <button class="dialog-close" type="button" data-close>×</button>

    <div class="account-panel">
      <p class="eyebrow">YOUR PURCHASES</p>
      <h2>Order history.</h2>

      <div id="order-list">
        ${orders.length
          ? orderCards
          : '<p class="empty-state">No orders yet. Your next great find is waiting.</p>'}
      </div>
    </div>
  `;

  document.body.append(dialog);
  dialog.showModal();

  dialog.querySelector("[data-close]").addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("close", () => {
    dialog.remove();
  });
}

// --------------------------------------------------
// 10. LOCAL DEMO ADMIN DASHBOARD
// --------------------------------------------------

function showAdminDashboard() {
  const orders = readStorage("orders", []);
  const processingOrders = orders.filter((order) =>
    order.status === "Processing"
  ).length;

  const totalValue = orders.reduce((total, order) => {
    return total + order.total;
  }, 0);

  const dialog = document.createElement("dialog");
  dialog.className = "account-dialog admin-dialog";
  dialog.setAttribute("aria-label", "Local demo administration");

  const orderRows = orders.map((order) => `
    <div class="admin-order">
      <div>
        <strong>${order.id}</strong>
        <small>
          ${order.customer?.name || "Guest"} ·
          ${formatMoney(order.total)}
        </small>
      </div>

      <select
        data-status="${order.id}"
        aria-label="Update status for ${order.id}"
      >
        <option ${order.status === "Processing" ? "selected" : ""}>Processing</option>
        <option ${order.status === "Shipped" ? "selected" : ""}>Shipped</option>
        <option ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
        <option ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
      </select>
    </div>
  `).join("");

  dialog.innerHTML = `
    <button class="dialog-close" type="button" data-close>×</button>

    <div class="account-panel">
      <p class="eyebrow">LOCAL DEMONSTRATION ONLY</p>
      <h2>Store overview.</h2>
      <p>
        These controls are not protected by server authentication.
        Changes affect only this browser.
      </p>

      <div class="admin-stats">
        <div><strong>${orders.length}</strong><span>Orders</span></div>
        <div><strong>${processingOrders}</strong><span>Processing</span></div>
        <div><strong>${formatMoney(totalValue)}</strong><span>Order value</span></div>
      </div>

      <h3>Recent orders</h3>

      <div id="admin-orders">
        ${orders.length
          ? orderRows
          : '<p class="empty-state">Orders placed through the demo checkout will appear here.</p>'}
      </div>
    </div>
  `;

  document.body.append(dialog);
  dialog.showModal();

  dialog.querySelector("[data-close]").addEventListener("click", () => {
    dialog.close();
  });

  dialog.querySelector("#admin-orders").addEventListener("change", (event) => {
    const orderId = event.target.dataset.status;

    if (!orderId) {
      return;
    }

    const savedOrders = readStorage("orders", []);
    const selectedOrder = savedOrders.find((order) => order.id === orderId);

    if (selectedOrder) {
      selectedOrder.status = event.target.value;
      saveStorage("orders", savedOrders);
    }
  });

  dialog.addEventListener("close", () => {
    dialog.remove();
  });
}

function addFooterTools() {
  const footer = select(".site-footer");

  if (!footer) {
    return;
  }

  const orderButton = document.createElement("button");
  orderButton.className = "text-link";
  orderButton.type = "button";
  orderButton.textContent = "Order history →";
  orderButton.addEventListener("click", showOrderHistory);

  const adminButton = document.createElement("button");
  adminButton.className = "text-link";
  adminButton.type = "button";
  adminButton.textContent = "Demo admin ↗";
  adminButton.addEventListener("click", showAdminDashboard);

  footer.insertBefore(orderButton, footer.lastElementChild);
  footer.insertBefore(adminButton, footer.lastElementChild);
}

// --------------------------------------------------
// 11. THEME SWITCHER
// --------------------------------------------------

function setupThemes() {
  const themeInputs = document.querySelectorAll('input[name="site-theme"]');

  const themeColors = {
    obsidian: "#090d12",
    arctic: "#f3f6fa",
    luxe: "#f0e9df",
    neo: "#0d0a17"
  };

  const themeMeta = select('meta[name="theme-color"]');

  function applyTheme(themeName) {
    const validTheme = themeColors[themeName] ? themeName : "obsidian";

    document.documentElement.dataset.theme = validTheme;
    saveStorage("theme", validTheme);

    const selectedInput = select("#theme-" + validTheme);

    if (selectedInput) {
      selectedInput.checked = true;
    }

    if (themeMeta) {
      themeMeta.setAttribute("content", themeColors[validTheme]);
    }
  }

  const savedTheme = readStorage("theme", "obsidian");
  applyTheme(savedTheme);

  themeInputs.forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) {
        applyTheme(input.value);
      }
    });
  });

  // Design directions change layout and visual treatment, independently
  // from the four colour themes above.
  const directionSelect = select("#direction-select");
  const validDirections = ["obsidian", "arctic", "editorial"];

  function applyDirection(directionName) {
    const validDirection = validDirections.includes(directionName)
      ? directionName
      : "obsidian";

    document.documentElement.dataset.direction = validDirection;
    saveStorage("direction", validDirection);

    if (directionSelect) {
      directionSelect.value = validDirection;
    }
  }

  applyDirection(readStorage("direction", "obsidian"));

  directionSelect?.addEventListener("change", () => {
    applyDirection(directionSelect.value);
  });
}

// --------------------------------------------------
// 12. EVENT LISTENERS
// --------------------------------------------------

function setupProductEvents() {
  select("#category-tabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");

    if (button) {
      changeCategory(button.dataset.category);
    }
  });

  select("#product-search")?.addEventListener("input", (event) => {
    searchText = event.target.value.toLowerCase().trim();
    displayProducts();
  });

  select("#sort-products")?.addEventListener("change", (event) => {
    sortOption = event.target.value;
    displayProducts();
  });

  const productGrid = select("#product-grid");

  productGrid?.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    const wishlistButton = event.target.closest("[data-wish]");
    const viewButton = event.target.closest("[data-view]");

    if (addButton) {
      event.stopPropagation();
      addToCart(Number(addButton.dataset.add));
      return;
    }

    if (wishlistButton) {
      event.stopPropagation();
      const productId = Number(wishlistButton.dataset.wish);
      toggleWishlist(productId);
      const updatedButton = productGrid.querySelector('[data-wish="' + productId + '"]');
      if (updatedButton) {
        updatedButton.classList.add("animate__animated", "animate__heartBeat");
        updatedButton.addEventListener("animationend", () => updatedButton.classList.remove("animate__animated", "animate__heartBeat"), { once: true });
      }
      return;
    }

    if (viewButton && !event.target.closest("button:not(.product-title-btn)")) {
      showProductDetails(Number(viewButton.dataset.view));
    }
  });

  productGrid?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    const productVisual = event.target.closest(".product-visual[data-view]");

    if (!productVisual || event.target.closest("button")) {
      return;
    }

    event.preventDefault();
    showProductDetails(Number(productVisual.dataset.view));
  });

  productGrid?.addEventListener("change", (event) => {
    const finishInput = event.target.closest(
      'input[name^="vm-headphone-finish"]'
    );

    if (!finishInput) {
      return;
    }

    selectedFinish = finishInput.value;
    saveStorage("headphone-finish", selectedFinish);

    const card = finishInput.closest(".product-card");

    if (card) {
      card.classList.remove(
        "vm-card-finish-graphite",
        "vm-card-finish-silver",
        "vm-card-finish-midnight"
      );

      card.classList.add("vm-card-finish-" + selectedFinish);
    }

    showMessage("Selected " + selectedFinish.toUpperCase() + " finish");
  });

  select(".collection-grid")?.addEventListener("click", (event) => {
    const collection = event.target.closest("[data-category]");

    if (collection) {
      changeCategory(collection.dataset.category);
    }
  });
}

function setupDrawerEvents() {
  select("#cart-open")?.addEventListener("click", showCart);
  select("#wishlist-open")?.addEventListener("click", showWishlist);
  select("#account-open")?.addEventListener("click", showAccount);
  select("#drawer-close")?.addEventListener("click", closeDrawer);

  select("#drawer-content")?.addEventListener("click", (event) => {
    const quantityButton = event.target.closest("[data-qty]");
    const removeButton = event.target.closest("[data-remove]");
    const addButton = event.target.closest("[data-add]");
    const wishlistButton = event.target.closest("[data-wish]");

    if (quantityButton) {
      const productId = Number(quantityButton.dataset.qty);
      const cartItem = cart.find((item) => item.id === productId);

      if (!cartItem) {
        return;
      }

      cartItem.qty += Number(quantityButton.dataset.delta);

      if (cartItem.qty < 1) {
        cart = cart.filter((item) => item.id !== productId);
      }

      saveStorage("cart", cart);
      updateHeaderCounts();
      showCart();
    }

    if (removeButton) {
      const productId = Number(removeButton.dataset.remove);

      cart = cart.filter((item) => item.id !== productId);
      saveStorage("cart", cart);
      updateHeaderCounts();
      showCart();
    }

    if (addButton) {
      addToCart(Number(addButton.dataset.add));
      showCart();
    }

    if (wishlistButton) {
      const productId = Number(wishlistButton.dataset.wish);

      wishlist = wishlist.filter((id) => id !== productId);
      saveStorage("wishlist", wishlist);
      updateHeaderCounts();
      displayProducts();
      showWishlist();
    }
  });
}

function setupDialogEvents() {
  select("#product-dialog-content")?.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-modal-add]");
    if (addButton) {
      addToCart(Number(addButton.dataset.modalAdd));
      window.bootstrap?.Modal.getOrCreateInstance(select("#product-dialog")).hide();
    }
  });
  select("#product-dialog-content")?.addEventListener("change", (event) => {
    const finishInput = event.target.closest('input[name^="vm-headphone-finish"]');
    if (finishInput) {
      selectedFinish = finishInput.value;
      saveStorage("headphone-finish", selectedFinish);
      const detailLayout = finishInput.closest(".detail-layout");
      detailLayout?.classList.remove("vm-card-finish-graphite", "vm-card-finish-silver", "vm-card-finish-midnight");
      detailLayout?.classList.add("vm-card-finish-" + selectedFinish);
      showMessage("Selected " + selectedFinish.toUpperCase() + " finish");
    }
  });

  select("#account-close")?.addEventListener("click", () => {
    select("#account-dialog").close();
  });

  select("#account-dialog")?.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  });

  select("#account-content")?.addEventListener("submit", (event) => {
    if (event.target.id === "account-form") {
      handleAccountSubmit(event);
    }
  });

  select("#account-content")?.addEventListener("click", (event) => {
    if (event.target.id === "account-logout") {
      localStorage.removeItem("volt-user");
      select("#account-dialog").close();
      showMessage("Signed out");
    }
  });

  select("#checkout-dialog")?.addEventListener("click", (event) => {
    if (
      event.target === event.currentTarget ||
      event.target.closest("[data-checkout-close]")
    ) {
      event.currentTarget.close();
    }
  });

  select("#checkout-form")?.addEventListener("submit", finishCheckout);
}

function setupGeneralEvents() {
  select("#search-toggle")?.addEventListener("click", () => {
    select("#shop")?.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
      select("#product-search")?.focus();
    }, 200);
  });

  select("#menu-toggle")?.addEventListener("click", () => {
    const navigation = select(".main-nav");
    const menuButton = select("#menu-toggle");

    if (!navigation || !menuButton) {
      return;
    }

    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  select(".main-nav")?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      select(".main-nav").classList.remove("open");
      select("#menu-toggle")?.setAttribute("aria-expanded", "false");
    }
  });

  select("#newsletter-form")?.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = select("#newsletter-message");

    if (message) {
      message.textContent = "Demo only — no email was stored or sent.";
    }

    event.target.reset();
    showMessage("Demo newsletter interaction only — nothing was sent");
  });

  select("#drawer")?.addEventListener("click", (event) => {
    if (event.target.closest("#checkout-start")) {
      openCheckout();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });
}

// --------------------------------------------------
/* Reveal category and catalogue cards as they enter the viewport. */
function observeScrollEntrances() {
  const targets = document.querySelectorAll(".collection-card, #product-grid .product-card");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((item) => item.classList.add("animate__animated", "animate__fadeInUp"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("animate__animated", "animate__fadeInUp");
      entry.target.addEventListener("animationend", () => entry.target.classList.remove("animate__animated", "animate__fadeInUp"), { once: true });
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach((item) => observer.observe(item));
}

// 13. START THE WEBSITE
// --------------------------------------------------

export function startStore() {
  const year = select("#year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  createCheckoutDialog();
  addFooterTools();
  setupThemes();
  setupProductEvents();
  setupDrawerEvents();
  setupDialogEvents();
  setupGeneralEvents();

  displayProducts();
  updateHeaderCounts();
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", startStore);
}
