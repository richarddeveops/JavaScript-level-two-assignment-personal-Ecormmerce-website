function getCart() {
  const savedCart = getData("cart", []);
  const cleanCart = [];

  if (Array.isArray(savedCart)) {
    const validCart = savedCart.filter(function (item) {
      return item && findProduct(Number(item.id)) && Number(item.qty) > 0;
    });

    for (let i = 0; i < validCart.length; i++) {
      const productId = Number(validCart[i].id);
      const quantity = Math.floor(Number(validCart[i].qty));
      const existingItem = cleanCart.find(function (item) {
        return item.id === productId;
      });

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
  const cart = getCart();
  const product = findProduct(productId);
  let amount = Number(quantity) || 1;

  if (product) {
    amount = Math.max(1, Math.min(99, Math.floor(amount)));

    const existingItem = cart.find(function (item) {
      return item.id === product.id;
    });

    if (existingItem) {
      existingItem.qty = Math.min(99, existingItem.qty + amount);
    } else {
      cart.push({
        id: product.id,
        qty: amount
      });
    }

    saveCart(cart);
    showToast("Added to your bag.");
  } else {
    showToast("This product could not be found.");
  }
}

function changeCartQuantity(productId, change) {
  let cart = getCart();
  const productIdNumber = Number(productId);
  const selectedItem = cart.find(function (item) {
    return item.id === productIdNumber;
  });

  if (selectedItem) {
    if (selectedItem.qty + Number(change) <= 0) {
      openRemoveModal(productIdNumber);
    } else {
      selectedItem.qty += Number(change);

      if (selectedItem.qty > 99) {
        selectedItem.qty = 99;
      }

      saveCart(cart);
      renderCart();
    }
  }
}

function removeFromCart(productId) {
  const updatedCart = getCart().filter(function (item) {
    return item.id !== Number(productId);
  });

  saveCart(updatedCart);
  renderCart();
}

function updateHeader() {
  const cart = getCart();
  const cartCount = document.getElementById("cart-count");
  let totalItems = 0;

  for (let i = 0; i < cart.length; i++) {
    totalItems += cart[i].qty;
  }

  if (cartCount) {
    if (totalItems < 10) {
      cartCount.innerText = "0" + totalItems;
    } else {
      cartCount.innerText = String(totalItems);
    }
  }
}

function getWishlist() {
  const savedWishlist = getData("wishlist", []);
  let wishlist = [];

  if (Array.isArray(savedWishlist)) {
    wishlist = savedWishlist.map(function (productId) {
      return Number(productId);
    }).filter(function (productId, index, allProducts) {
      return findProduct(productId) && allProducts.indexOf(productId) === index;
    });
  }

  return wishlist;
}

function toggleWishlist(productId) {
  let wishlist = getWishlist();
  const productIdNumber = Number(productId);
  const position = wishlist.indexOf(productIdNumber);

  if (position === -1) {
    wishlist.push(productIdNumber);
    showToast("Saved to your wishlist.");
  } else {
    wishlist = wishlist.filter(function (id) {
      return id !== productIdNumber;
    });
    showToast("Removed from your wishlist.");
  }

  saveData("wishlist", wishlist);
  renderCurrentProductLists();
}

function renderCurrentProductLists() {
  const page = document.body.dataset.page;

  if (page === "home") {
    renderProducts("featured-grid", products.slice(0, 4));
  } else if (page === "shop") {
    updateShop();
  }
}

function createProductCard(product) {
  const wishlist = getWishlist();
  const isSaved = wishlist.indexOf(product.id) !== -1;
  const heart = isSaved ? "♥" : "♡";

  return `<article class="product-card">
    <div class="product-image-wrap">
      <span class="product-tag">${escapeHTML(product.tag || "VOLT EDIT")}</span>
      <button class="wish-button" type="button" data-wish="${product.id}" onclick="toggleWishlist(${product.id})" aria-label="Save ${escapeHTML(product.name)}" aria-pressed="${isSaved}">${heart}</button>
      <a href="product.html?id=${product.id}" aria-label="View ${escapeHTML(product.name)}">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
      </a>
    </div>
    <div class="product-card-body">
      <span class="product-category">${escapeHTML(product.category)}</span>
      <h3><a href="product.html?id=${product.id}">${escapeHTML(product.name)}</a></h3>
      <strong class="product-card-price">${formatMoney(product.price)}</strong>
      <div class="product-card-actions">
        <a href="product.html?id=${product.id}">Details ↗</a>
        <button type="button" data-add="${product.id}" onclick="addToCart(${product.id}, 1)">Add to bag +</button>
      </div>
    </div>
  </article>`;
}

function renderProducts(containerId, productList) {
  const container = document.getElementById(containerId);

  if (container) {
    container.innerHTML = productList.map(function (product) {
      return createProductCard(product);
    }).join("");
  }
}