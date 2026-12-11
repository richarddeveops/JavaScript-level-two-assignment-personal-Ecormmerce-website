/* VOLT MARKET — shared product, cart and wishlist functions. */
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
