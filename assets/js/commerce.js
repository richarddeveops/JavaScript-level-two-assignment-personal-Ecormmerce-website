function getCartStorageKey() {
  const currentUser = getCurrentUser();

  if (currentUser && currentUser.email) {
    return "cart-" + currentUser.email;
  } else {
    return "cart-guest";
  }
}

function getCart() {
  const savedCart = getData(getCartStorageKey(), []);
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
  saveData(getCartStorageKey(), cart);
  updateHeader();
}

let cartBadgePulseTimer;

function pulseCartBadge() {
  const cartCount = document.getElementById("cart-count");

  if (cartCount) {
    if (cartBadgePulseTimer) {
      clearTimeout(cartBadgePulseTimer);
    }

    cartCount.classList.remove("animate__animated", "animate__pulse", "animate__fast");
    void cartCount.offsetWidth;
    cartCount.classList.add("animate__animated", "animate__pulse", "animate__fast");

    cartBadgePulseTimer = setTimeout(function () {
      cartCount.classList.remove("animate__animated", "animate__pulse", "animate__fast");
    }, 800);
  }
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
    pulseCartBadge();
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

let quickViewTrigger;

function openQuickView(productId) {
  const product = findProduct(productId);

  if (product) {
    quickViewTrigger = document.activeElement;
    let quickView = document.getElementById("quick-view-modal");

    if (!quickView) {
      document.body.insertAdjacentHTML("beforeend", `
        <div class="quick-view-backdrop" id="quick-view-modal" hidden>
          <section class="quick-view-panel" role="dialog" aria-modal="true" aria-labelledby="quick-view-title">
            <button class="quick-view-close" type="button" onclick="closeQuickView()" aria-label="Close quick view">×</button>
            <div id="quick-view-content"></div>
          </section>
        </div>`);
      quickView = document.getElementById("quick-view-modal");
    }

    const specifications = product.specs.map(function (specification) {
      return "<li>" + escapeHTML(specification) + "</li>";
    }).join("");

    document.getElementById("quick-view-content").innerHTML = `
      <div class="quick-view-layout">
        <div class="quick-view-image"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"></div>
        <div class="quick-view-copy">
          <span class="product-category">${escapeHTML(product.category)} / ${escapeHTML(product.tag || "VOLT EDIT")}</span>
          <h2 id="quick-view-title">${escapeHTML(product.name)}</h2>
          <p>${escapeHTML(product.description)}</p>
          <strong class="quick-view-price">${formatMoney(product.price)}</strong>
          <p class="quick-view-rating">${product.rating ? "★ " + product.rating + " / 5" : "Catalogue listing"} · ${product.reviewCount || 0} sample reviews</p>
          <h3>At a glance</h3>
          <ul class="spec-list">${specifications}</ul>
          <div class="quick-view-actions">
            <button class="button button-primary" type="button" onclick="addQuickViewToCart(${product.id})">Add to bag ↗</button>
            <a class="button button-quiet" href="product.html?id=${product.id}">Full details</a>
          </div>
          <p class="quick-view-note">Illustrative product information. Specifications and prices are sample data.</p>
        </div>
      </div>`;

    quickView.hidden = false;
    document.body.classList.add("quick-view-open");
    const closeButton = quickView.querySelector(".quick-view-close");
    if (closeButton) {
      closeButton.focus();
    }

    document.onkeydown = handleQuickViewKeydown;
  }
}

function handleQuickViewKeydown(event) {
  const quickView = document.getElementById("quick-view-modal");

  if (event.key === "Escape" && quickView && !quickView.hidden) {
    closeQuickView();
  }
}

function closeQuickView() {
  const quickView = document.getElementById("quick-view-modal");

  if (quickView) {
    quickView.hidden = true;
    document.body.classList.remove("quick-view-open");
  }


  if (quickViewTrigger && quickViewTrigger.focus) {
    quickViewTrigger.focus();
  }
}

function addQuickViewToCart(productId) {
  addToCart(productId, 1);
  closeQuickView();
}

function createProductCard(product) {
  const wishlist = getWishlist();
  const isSaved = wishlist.indexOf(product.id) !== -1;
  const heart = isSaved ? "♥" : "♡";

  return `<article class="product-card">
    <div class="product-image-wrap">
      <span class="product-tag">${escapeHTML(product.tag || "VOLT EDIT")}</span>
      <button class="wish-button" type="button" data-wish="${product.id}" onclick="toggleWishlist(${product.id})" aria-label="Save ${escapeHTML(product.name)}" aria-pressed="${isSaved}">${heart}</button>
      <button class="product-quick-view" type="button" onclick="openQuickView(${product.id})" aria-label="Quick view ${escapeHTML(product.name)}">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
        <span>QUICK VIEW ↗</span>
      </button>
    </div>
    <div class="product-card-body">
      <span class="product-category">${escapeHTML(product.category)}</span>
      <h3><button class="product-title-trigger" type="button" onclick="openQuickView(${product.id})">${escapeHTML(product.name)}</button></h3>
      <div class="product-card-rating" aria-label="Sample rating">${product.rating ? "★ " + product.rating : "NEW"} <span>(${product.reviewCount || 0})</span></div>
      <strong class="product-card-price">${formatMoney(product.price)}</strong>
      <div class="product-card-actions">
        <button type="button" onclick="openQuickView(${product.id})">Quick view</button>
        <a href="product.html?id=${product.id}">Full details</a>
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