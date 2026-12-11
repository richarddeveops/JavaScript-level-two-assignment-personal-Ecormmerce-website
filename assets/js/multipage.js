/*
  VOLT MARKET — Storefront JavaScript
  Built with beginner-friendly functions, variables, arrays, objects and DOM methods.
  This is a front-end demonstration. It does not process payments or contact a server.
*/

function getElement(id) {
  return document.getElementById(id);
}

function selectAll(selector) {
  return document.querySelectorAll(selector);
}

function formatMoney(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    var characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return characters[character];
  });
}

/* -------------------- BROWSER STORAGE -------------------- */

function saveData(key, value) {
  localStorage.setItem("volt-" + key, JSON.stringify(value));
}

function getData(key, defaultValue) {
  var savedValue = localStorage.getItem("volt-" + key);

  if (savedValue === null) {
    return defaultValue;
  }

  try {
    return JSON.parse(savedValue);
  } catch (error) {
    return defaultValue;
  }
}

function findProduct(productId) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === Number(productId)) {
      return products[i];
    }
  }

  return null;
}

/* -------------------- CART -------------------- */

function getCart() {
  var savedCart = getData("cart", []);
  var cleanCart = [];

  if (!Array.isArray(savedCart)) {
    return cleanCart;
  }

  for (var i = 0; i < savedCart.length; i++) {
    var productId = Number(savedCart[i].id);
    var quantity = Math.floor(Number(savedCart[i].qty));
    var product = findProduct(productId);
    var existingItem = null;

    if (product && quantity > 0) {
      for (var j = 0; j < cleanCart.length; j++) {
        if (cleanCart[j].id === productId) {
          existingItem = cleanCart[j];
          break;
        }
      }

      if (existingItem) {
        existingItem.qty = Math.min(99, existingItem.qty + quantity);
      } else {
        cleanCart.push({
          id: productId,
          qty: Math.min(99, quantity)
        });
      }
    }
  }

  return cleanCart;
}

function saveCart(cart) {
  saveData("cart", cart);
  updateHeader();
}

function addToCart(productId, quantity) {
  var cart = getCart();
  var product = findProduct(productId);
  var amount = Number(quantity) || 1;
  var found = false;

  if (!product) {
    showToast("This product could not be found.");
    return;
  }

  amount = Math.max(1, Math.min(99, Math.floor(amount)));

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      cart[i].qty = Math.min(99, cart[i].qty + amount);
      found = true;
      break;
    }
  }

  if (!found) {
    cart.push({
      id: product.id,
      qty: amount
    });
  }

  saveCart(cart);
  showToast("Added to your bag.");
}

function changeCartQuantity(productId, change) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === Number(productId)) {
      cart[i].qty += Number(change);

      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      } else if (cart[i].qty > 99) {
        cart[i].qty = 99;
      }

      break;
    }
  }

  saveCart(cart);
  renderCart();
}

function removeFromCart(productId) {
  var cart = getCart();
  var updatedCart = [];

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== Number(productId)) {
      updatedCart.push(cart[i]);
    }
  }

  saveCart(updatedCart);
  renderCart();
}

function updateHeader() {
  var cart = getCart();
  var totalItems = 0;
  var cartCount = getElement("cart-count");

  for (var i = 0; i < cart.length; i++) {
    totalItems += cart[i].qty;
  }

  if (cartCount) {
    cartCount.innerText = String(totalItems).padStart(2, "0");
  }
}

/* -------------------- WISHLIST -------------------- */

function getWishlist() {
  var savedWishlist = getData("wishlist", []);
  var wishlist = [];

  if (!Array.isArray(savedWishlist)) {
    return wishlist;
  }

  for (var i = 0; i < savedWishlist.length; i++) {
    var productId = Number(savedWishlist[i]);

    if (findProduct(productId) && wishlist.indexOf(productId) === -1) {
      wishlist.push(productId);
    }
  }

  return wishlist;
}

function toggleWishlist(productId) {
  var wishlist = getWishlist();
  var position = wishlist.indexOf(Number(productId));

  if (position === -1) {
    wishlist.push(Number(productId));
    showToast("Saved to your wishlist.");
  } else {
    wishlist.splice(position, 1);
    showToast("Removed from your wishlist.");
  }

  saveData("wishlist", wishlist);
  renderCurrentProductLists();
}

function renderCurrentProductLists() {
  var page = document.body.dataset.page;

  if (page === "home") {
    renderProducts("featured-grid", products.slice(0, 4));
  }

  if (page === "shop") {
    updateShop();
  }
}

/* -------------------- NOTIFICATIONS -------------------- */

function showToast(message) {
  var toast = getElement("toast");

  if (!toast) {
    return;
  }

  toast.innerText = message;
  toast.className = "toast-message show";

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () {
    toast.className = "toast-message";
  }, 2200);
}

var toastTimer;

/* -------------------- PRODUCT DISPLAY -------------------- */

function createProductCard(product) {
  var wishlist = getWishlist();
  var isSaved = wishlist.indexOf(product.id) !== -1;
  var heart = isSaved ? "♥" : "♡";

  return '<article class="product-card">' +
    '<div class="product-image-wrap">' +
      '<span class="product-tag">' + escapeHTML(product.tag || "VOLT EDIT") + '</span>' +
      '<button class="wish-button" type="button" data-wish="' + product.id + '" onclick="toggleWishlist(' + product.id + ')" aria-label="Save ' + escapeHTML(product.name) + '" aria-pressed="' + isSaved + '">' + heart + '</button>' +
      '<a href="product.html?id=' + product.id + '" aria-label="View ' + escapeHTML(product.name) + '">' +
        '<img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.name) + '" loading="lazy">' +
      '</a>' +
    '</div>' +
    '<div class="product-card-body">' +
      '<span class="product-category">' + escapeHTML(product.category) + '</span>' +
      '<h3><a href="product.html?id=' + product.id + '">' + escapeHTML(product.name) + '</a></h3>' +
      '<strong class="product-card-price">' + formatMoney(product.price) + '</strong>' +
      '<div class="product-card-actions">' +
        '<a href="product.html?id=' + product.id + '">Details ↗</a>' +
        '<button type="button" data-add="' + product.id + '" onclick="addToCart(' + product.id + ', 1)">Add to bag +</button>' +
      '</div>' +
    '</div>' +
  '</article>';
}

function renderProducts(containerId, productList) {
  var container = getElement(containerId);

  if (!container) {
    return;
  }

  var output = "";

  for (var i = 0; i < productList.length; i++) {
    output += createProductCard(productList[i]);
  }

  container.innerHTML = output;
}

/* -------------------- LANDING PAGE -------------------- */

function setupHomePage() {
  renderProducts("featured-grid", products.slice(0, 4));
}

/* -------------------- SHOP PAGE -------------------- */

var selectedCategory = "All";

function updateShop() {
  var searchInput = getElement("product-search");
  var sortSelect = getElement("sort-products");
  var searchText = "";

  if (searchInput) {
    searchText = searchInput.value.toLowerCase().trim();
  }

  var matchingProducts = [];

  for (var i = 0; i < products.length; i++) {
    var product = products[i];
    var matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    var productText = (product.name + " " + product.category + " " + product.description).toLowerCase();
    var matchesSearch = productText.indexOf(searchText) !== -1;

    if (matchesCategory && matchesSearch) {
      matchingProducts.push(product);
    }
  }

  if (sortSelect) {
    if (sortSelect.value === "price-low") {
      matchingProducts.sort(function (a, b) {
        return a.price - b.price;
      });
    }

    if (sortSelect.value === "price-high") {
      matchingProducts.sort(function (a, b) {
        return b.price - a.price;
      });
    }

    if (sortSelect.value === "name") {
      matchingProducts.sort(function (a, b) {
        return a.name.localeCompare(b.name);
      });
    }
  }

  renderProducts("product-grid", matchingProducts);

  var emptyMessage = getElement("empty-state");

  if (emptyMessage) {
    emptyMessage.hidden = matchingProducts.length !== 0;
  }

  var categoryButtons = selectAll("[data-category]");

  for (var j = 0; j < categoryButtons.length; j++) {
    if (categoryButtons[j].dataset.category === selectedCategory) {
      categoryButtons[j].classList.add("is-active");
    } else {
      categoryButtons[j].classList.remove("is-active");
    }
  }
}

function setupShopPage() {
  var searchInput = getElement("product-search");
  var sortSelect = getElement("sort-products");
  var categoryButtons = selectAll("[data-category]");
  var pageParameters = new URLSearchParams(window.location.search);
  var startingCategory = pageParameters.get("category");

  if (startingCategory) {
    selectedCategory = startingCategory;
  }

  var validCategories = ["All", "Audio", "Phones", "Computers", "Accessories", "Wearables", "Gaming"];

  if (validCategories.indexOf(selectedCategory) === -1) {
    selectedCategory = "All";
  }

  for (var i = 0; i < categoryButtons.length; i++) {
    categoryButtons[i].onclick = function () {
      selectedCategory = this.dataset.category;
      updateShop();
    };
  }

  if (searchInput) {
    searchInput.oninput = updateShop;
  }

  if (sortSelect) {
    sortSelect.onchange = updateShop;
  }

  updateShop();
}

/* -------------------- PRODUCT DETAILS PAGE -------------------- */

function setupProductPage() {
  var productPage = getElement("product-page");

  if (!productPage) {
    return;
  }

  var pageParameters = new URLSearchParams(window.location.search);
  var product = findProduct(pageParameters.get("id"));

  if (!product) {
    productPage.innerHTML = '<div class="empty-state">That product could not be found. <a href="shop.html">Return to the shop ↗</a></div>';
    return;
  }

  document.title = product.name + " | VOLT MARKET";

  var specifications = "";

  for (var i = 0; i < product.specs.length; i++) {
    specifications += "<li>" + escapeHTML(product.specs[i]) + "</li>";
  }

  productPage.innerHTML =
    '<p class="eyebrow">' + escapeHTML(product.category.toUpperCase()) + ' / PRODUCT ' + String(product.id).padStart(2, "0") + '</p>' +
    '<div class="product-detail-layout">' +
      '<div class="product-detail-image"><img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.name) + '"></div>' +
      '<div class="product-detail-copy">' +
        '<span class="product-category">' + escapeHTML(product.tag || "VOLT EDIT") + ' · ' + (product.rating ? "★ " + product.rating : "CATALOGUE LISTING") + '</span>' +
        '<h1>' + escapeHTML(product.name) + '</h1>' +
        '<p>' + escapeHTML(product.description) + '</p>' +
        '<div class="detail-price">' + formatMoney(product.price) + '</div>' +
        '<p class="demo-notice">ILLUSTRATIVE DEMO LISTING — confirm exact model, specifications, availability and final price before any real purchase.</p>' +
        '<h3>At a glance</h3><ul class="spec-list">' + specifications + '</ul>' +
        '<label class="sr-only" for="product-quantity">Quantity</label>' +
        '<input class="quantity-input" id="product-quantity" type="number" min="1" max="99" value="1">' +
        '<button class="button button-primary" id="product-add" type="button">Add to bag ↗</button>' +
        '<p><a class="text-link" href="shop.html">← Back to the edit</a></p>' +
      '</div>' +
    '</div>';

  getElement("product-add").onclick = function () {
    var quantityInput = getElement("product-quantity");
    var quantity = Number(quantityInput.value);

    if (quantity < 1 || quantity > 99 || isNaN(quantity)) {
      showToast("Choose a quantity between 1 and 99.");
      return;
    }

    addToCart(product.id, quantity);
  };
}

/* -------------------- CART PAGE -------------------- */

function renderCart() {
  var cartPage = getElement("cart-page");

  if (!cartPage) {
    return;
  }

  var cart = getCart();

  if (cart.length === 0) {
    cartPage.innerHTML =
      '<div class="empty-state"><h2>Your bag is empty.</h2>' +
      '<p>Find something worth bringing home.</p>' +
      '<a class="button button-primary" href="shop.html">Explore the shop ↗</a></div>';
    return;
  }

  var cartRows = "";
  var subtotal = 0;
  var totalItems = 0;

  for (var i = 0; i < cart.length; i++) {
    var product = findProduct(cart[i].id);
    var quantity = cart[i].qty;
    var itemTotal = product.price * quantity;

    subtotal += itemTotal;
    totalItems += quantity;

    cartRows +=
      '<article class="cart-row">' +
        '<a href="product.html?id=' + product.id + '"><img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.name) + '"></a>' +
        '<div><h3><a href="product.html?id=' + product.id + '">' + escapeHTML(product.name) + '</a></h3>' +
        '<p>' + formatMoney(product.price) + '</p>' +
        '<div class="qty-control">' +
          '<button type="button" data-qty="' + product.id + '" data-delta="-1" onclick="changeCartQuantity(' + product.id + ', -1)" aria-label="Decrease quantity">−</button>' +
          '<span>' + quantity + '</span>' +
          '<button type="button" data-qty="' + product.id + '" data-delta="1" onclick="changeCartQuantity(' + product.id + ', 1)" aria-label="Increase quantity">+</button>' +
        '</div></div>' +
        '<div><strong>' + formatMoney(itemTotal) + '</strong>' +
        '<p><button class="remove-item" type="button" data-remove="' + product.id + '" onclick="removeFromCart(' + product.id + ')">Remove</button></p></div>' +
      '</article>';
  }

  cartPage.innerHTML =
    '<div class="cart-layout"><div class="cart-items">' + cartRows + '</div>' +
    '<aside class="summary-card"><h2>Order summary</h2>' +
      '<div class="summary-line"><span>Items</span><span>' + totalItems + '</span></div>' +
      '<div class="summary-line"><span>Subtotal</span><span>' + formatMoney(subtotal) + '</span></div>' +
      '<div class="summary-line"><span>Delivery</span><span>Not calculated</span></div>' +
      '<div class="summary-line total"><span>Estimated total</span><span>' + formatMoney(subtotal) + '</span></div>' +
      '<a class="button button-primary" href="checkout.html">Continue to checkout ↗</a>' +
      '<small>Demo pricing only. No payment is collected and no delivery is arranged.</small>' +
    '</aside></div>';
}

function setupCartPage() {
  renderCart();
}

/* -------------------- CHECKOUT PAGE -------------------- */

function setupCheckoutPage() {
  var checkoutPage = getElement("checkout-page");

  if (!checkoutPage) {
    return;
  }

  var cart = getCart();

  if (cart.length === 0) {
    checkoutPage.innerHTML =
      '<div class="empty-state"><h2>Nothing to check out yet.</h2>' +
      '<p>Your bag is empty.</p><a class="button button-primary" href="shop.html">Browse products ↗</a></div>';
    return;
  }

  var orderItems = "";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var product = findProduct(cart[i].id);
    var itemTotal = product.price * cart[i].qty;

    total += itemTotal;
    orderItems += '<div class="summary-line"><span>' + escapeHTML(product.name) + ' × ' + cart[i].qty + '</span><span>' + formatMoney(itemTotal) + '</span></div>';
  }

  checkoutPage.innerHTML =
    '<form class="form-panel" id="checkout-form">' +
      '<p class="eyebrow">CUSTOMER & DELIVERY DETAILS</p><h2>Where should we send it?</h2>' +
      '<label for="co-name">Full name</label><input id="co-name" name="name" required autocomplete="name">' +
      '<label for="co-email">Email address</label><input id="co-email" name="email" type="email" required autocomplete="email">' +
      '<label for="co-phone">Phone number</label><input id="co-phone" name="phone" type="tel" required autocomplete="tel">' +
      '<label for="co-address">Delivery address</label><input id="co-address" name="address" required autocomplete="street-address">' +
      '<label for="co-city">City</label><input id="co-city" name="city" required autocomplete="address-level2">' +
      '<label for="co-payment">Demo payment method</label>' +
      '<select id="co-payment" name="payment"><option>Pay on delivery (simulation)</option><option>Bank transfer (simulation)</option></select>' +
      '<button class="button button-primary" type="submit">Place demo order ↗</button>' +
      '<p class="form-feedback" id="checkout-feedback">No payment is processed. This creates a local sample order only.</p>' +
    '</form>' +
    '<aside class="summary-card"><h2>Your order</h2>' + orderItems +
      '<div class="summary-line total"><span>Total</span><span>' + formatMoney(total) + '</span></div>' +
    '</aside>';

  var checkoutForm = getElement("checkout-form");

  checkoutForm.onsubmit = function (event) {
    event.preventDefault();

    var customerName = getElement("co-name").value.trim();
    var customerEmail = getElement("co-email").value.trim();
    var customerPhone = getElement("co-phone").value.trim();
    var customerAddress = getElement("co-address").value.trim();
    var customerCity = getElement("co-city").value.trim();

    if (!customerName || !customerEmail || !customerPhone || !customerAddress || !customerCity) {
      getElement("checkout-feedback").innerText = "Please complete every required field.";
      return;
    }

    var order = {
      id: "VLT-" + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      status: "Demo order",
      customer: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        address: customerAddress,
        city: customerCity
      },
      items: cart,
      total: total,
      payment: "Simulation — " + getElement("co-payment").value
    };

    var orders = getData("orders", []);
    orders.unshift(order);
    saveData("orders", orders);
    saveCart([]);

    checkoutPage.innerHTML =
      '<div class="empty-state"><p class="eyebrow">DEMO ORDER CREATED</p>' +
      '<h2>Thank you, ' + escapeHTML(customerName) + '.</h2>' +
      '<p>Reference: <strong>' + order.id + '</strong></p>' +
      '<p>Your sample order is saved in this browser. No payment was taken and no delivery was arranged.</p>' +
      '<a class="button button-primary" href="shop.html">Continue exploring ↗</a></div>';
  };
}

/* -------------------- SIGN IN / REGISTER PAGE -------------------- */

function showAccountStatus(user) {
  var status = getElement("account-status");

  if (!status) {
    return;
  }

  status.hidden = false;
  status.innerHTML =
    '<strong>Signed in locally as ' + escapeHTML(user.name) + '.</strong>' +
    '<p>' + escapeHTML(user.email) + '</p>' +
    '<button class="button button-quiet" id="signout" type="button">Sign out</button>';

  getElement("signout").onclick = function () {
    localStorage.removeItem("volt-user");
    window.location.reload();
  };
}

function setupSigninPage() {
  var signinForm = getElement("signin-form");
  var registerForm = getElement("register-form");
  var feedback = getElement("auth-feedback");
  var status = getElement("account-status");
  var tabs = selectAll("[data-auth-mode]");
  var savedUser = getData("user", null);

  function changeMode(mode) {
    signinForm.hidden = mode !== "signin";
    registerForm.hidden = mode !== "register";

    for (var i = 0; i < tabs.length; i++) {
      var active = tabs[i].dataset.authMode === mode;
      tabs[i].classList.toggle("is-active", active);
      tabs[i].setAttribute("aria-selected", String(active));
    }

    feedback.innerText = "";
  }

  for (var i = 0; i < tabs.length; i++) {
    tabs[i].onclick = function () {
      changeMode(this.dataset.authMode);
    };
  }

  if (savedUser) {
    showAccountStatus(savedUser);
  }

  signinForm.onsubmit = function (event) {
    event.preventDefault();

    var email = getElement("signin-email").value.trim().toLowerCase();
    var user = getData("user", null);

    if (user && user.email === email) {
      feedback.innerText = "Welcome back, " + user.name + ". This demo profile is active in this browser.";
      showAccountStatus(user);
    } else {
      feedback.innerText = "No local demo profile matches that email. Create an account first. The password field is not stored or verified.";
    }
  };

  registerForm.onsubmit = function (event) {
    event.preventDefault();

    var name = getElement("register-name").value.trim();
    var email = getElement("register-email").value.trim().toLowerCase();

    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      feedback.innerText = "Enter a valid name and email address.";
      return;
    }

    var user = {
      name: name,
      email: email,
      createdAt: new Date().toISOString()
    };

    saveData("user", user);
    feedback.innerText = "Demo profile created. Only your name and email are saved locally; the password is discarded.";
    showAccountStatus(user);
    registerForm.reset();
  };
}

/* -------------------- CONTACT PAGE -------------------- */

function setupContactPage() {
  var contactForm = getElement("contact-form");

  if (!contactForm) {
    return;
  }

  contactForm.onsubmit = function (event) {
    event.preventDefault();

    var name = getElement("contact-name").value.trim();
    var feedback = getElement("contact-feedback");

    feedback.innerText = "Preview ready for " + name + ". This demo does not send or store messages.";
    contactForm.reset();
  };
}

/* -------------------- SHARED HEADER AND THEMES -------------------- */

function applyTheme(theme) {
  var availableThemes = ["obsidian", "arctic", "luxe", "neo"];

  if (availableThemes.indexOf(theme) === -1) {
    theme = "obsidian";
  }

  document.documentElement.dataset.theme = theme;
  saveData("theme", theme);

  var themeButtons = selectAll("[data-theme-choice]");

  for (var i = 0; i < themeButtons.length; i++) {
    themeButtons[i].setAttribute("aria-pressed", String(themeButtons[i].dataset.themeChoice === theme));
  }
}

function setupHeader() {
  var savedTheme = getData("theme", "obsidian");
  var savedDirection = getData("direction", "obsidian");
  var directionSelect = getElement("direction-select");
  var menuButton = getElement("menu-toggle");
  var navigation = getElement("primary-navigation");
  var themeButtons = selectAll("[data-theme-choice]");
  var currentYear = getElement("year");

  applyTheme(savedTheme);

  var directions = ["obsidian", "arctic", "editorial"];

  if (directions.indexOf(savedDirection) === -1) {
    savedDirection = "obsidian";
  }

  document.documentElement.dataset.direction = savedDirection;

  if (directionSelect) {
    directionSelect.value = savedDirection;

    directionSelect.onchange = function () {
      var direction = this.value;

      if (directions.indexOf(direction) !== -1) {
        document.documentElement.dataset.direction = direction;
        saveData("direction", direction);
      }
    };
  }

  for (var i = 0; i < themeButtons.length; i++) {
    themeButtons[i].onclick = function () {
      applyTheme(this.dataset.themeChoice);
    };
  }

  if (menuButton && navigation) {
    menuButton.onclick = function () {
      var isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    };
  }

  if (currentYear) {
    currentYear.innerText = new Date().getFullYear();
  }

  updateHeader();
}

/* -------------------- LANDING PAGE HERO -------------------- */

function setupHero() {
  var image = getElement("hero-feature-image");
  var caption = getElement("hero-feature-caption");
  var controls = selectAll("[data-hero-slide]");

  if (!image || !caption || controls.length === 0) {
    return;
  }

  var slides = [
    {
      image: "assets/images/audio/studio-headphones.avif",
      alt: "Studio Wireless Headphones",
      caption: "STUDIO WIRELESS / ₦189,000"
    },
    {
      image: "assets/images/smartphones/nova-smartphone.avif",
      alt: "Nova Pro Smartphone",
      caption: "NOVA PRO SMARTPHONE / ₦625,000"
    },
    {
      image: "assets/images/laptops/airlite-laptop.avif",
      alt: "AirLite Ultrabook 14",
      caption: "AIRLITE ULTRABOOK 14 / ₦1,249,000"
    },
    {
      image: "assets/images/smartwatches/pulse-smartwatch.avif",
      alt: "Pulse Smart Watch",
      caption: "PULSE SMART WATCH / ₦215,000"
    }
  ];

  var activeSlide = 0;
  var heroTimer = null;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showSlide(slideNumber) {
    activeSlide = slideNumber;

    if (activeSlide < 0) {
      activeSlide = slides.length - 1;
    }

    if (activeSlide >= slides.length) {
      activeSlide = 0;
    }

    image.style.opacity = "0";

    window.setTimeout(function () {
      image.src = slides[activeSlide].image;
      image.alt = slides[activeSlide].alt;
      caption.innerText = slides[activeSlide].caption;
      image.style.opacity = "1";
    }, 180);

    for (var i = 0; i < controls.length; i++) {
      controls[i].setAttribute("aria-pressed", String(i === activeSlide));
    }
  }

  function stopHero() {
    if (heroTimer !== null) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function startHero() {
    if (reducedMotion || document.hidden || heroTimer !== null) {
      return;
    }

    heroTimer = window.setInterval(function () {
      showSlide(activeSlide + 1);
    }, 5200);
  }

  for (var i = 0; i < controls.length; i++) {
    controls[i].onclick = function () {
      stopHero();
      showSlide(Number(this.dataset.heroSlide));
      startHero();
    };
  }

  var heroStage = image.closest(".hero-art");

  if (heroStage) {
    heroStage.onmouseenter = stopHero;
    heroStage.onmouseleave = startHero;
    heroStage.onfocusin = stopHero;
    heroStage.onfocusout = startHero;
  }

  document.onvisibilitychange = function () {
    if (document.hidden) {
      stopHero();
    } else {
      startHero();
    }
  };

  startHero();
}

/* -------------------- SCROLL REVEAL EFFECTS -------------------- */

function setupRevealEffects() {
  var revealTargets = selectAll(
    ".page-hero, .home-hero, .section-heading, .collection-card, .product-card, .product-detail-layout, .cart-layout, .checkout-layout, .auth-layout, .contact-layout, .values-grid, .story-grid, .summary-card, .form-panel, .cart-row"
  );

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    for (var i = 0; i < revealTargets.length; i++) {
      revealTargets[i].classList.add("is-revealed");
    }
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add("is-revealed");
        observer.unobserve(entries[i].target);
      }
    }
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -45px 0px"
  });

  for (var i = 0; i < revealTargets.length; i++) {
    if (i === 0 && revealTargets[i].classList.contains("home-hero")) {
      continue;
    }

    revealTargets[i].classList.add("reveal-on-scroll");
    observer.observe(revealTargets[i]);
  }
}

/* -------------------- START THE CORRECT PAGE -------------------- */

function startStorefront() {
  setupHeader();
  setupHero();

  var page = document.body.dataset.page;

  if (page === "home") {
    setupHomePage();
  } else if (page === "shop") {
    setupShopPage();
  } else if (page === "product") {
    setupProductPage();
  } else if (page === "cart") {
    setupCartPage();
  } else if (page === "checkout") {
    setupCheckoutPage();
  } else if (page === "signin") {
    setupSigninPage();
  } else if (page === "contact") {
    setupContactPage();
  }

  setupRevealEffects();
}

startStorefront();
