const getCartStorageKey = () => {
  const currentUser = getCurrentUser();

  if (currentUser && currentUser.email) {
    return "cart-" + currentUser.email;
  }

  return "cart-guest";
};

const getCart = () => {
  const savedCart = getData(getCartStorageKey(), []);
  const cleanCart = [];

  if (Array.isArray(savedCart)) {
    const validCart = savedCart.filter((item) => {
      return item && findProduct(Number(item.id)) && Number(item.qty) > 0;
    });

    for (let i = 0; i < validCart.length; i++) {
      const productId = Number(validCart[i].id);
      const quantity = Math.floor(Number(validCart[i].qty));
      const existingItem = cleanCart.find((item) => {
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
};

const saveCart = (cart) => {
  saveData(getCartStorageKey(), cart);
  updateHeader();
};

const updateHeader = () => {
  const cart = getCart();
  const cartCount = document.getElementById("cart-count");
  let totalItems = 0;

  for (let i = 0; i < cart.length; i++) {
    totalItems += cart[i].qty;
  }

  if (cartCount) {
    cartCount.innerHTML = String(totalItems);
  }
};

const addToCart = (productId, quantity) => {
  const cart = getCart();
  const product = findProduct(productId);
  let amount = Number(quantity) || 1;

  if (!product) {
    showToast("This product could not be found.");
    return;
  }

  amount = Math.max(1, Math.min(99, Math.floor(amount)));

  const existingItem = cart.find((item) => {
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
};

const changeCartQuantity = (productId, change) => {
  const cart = getCart();
  const productIdNumber = Number(productId);
  const selectedItem = cart.find((item) => {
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

      if (typeof renderCart === "function") {
        renderCart();
      }
    }
  }
};

const removeFromCart = (productId) => {
  const updatedCart = getCart().filter((item) => {
    return item.id !== Number(productId);
  });

  saveCart(updatedCart);

  if (typeof renderCart === "function") {
    renderCart();
  }
};

const openQuickView = (productId) => {
  const product = findProduct(productId);
  const modal = document.getElementById("quick-view-modal");
  const content = document.getElementById("quick-view-content");

  if (product && modal && content) {
    const specifications = product.specs.map((specification) => {
      return "<li>" + escapeHTML(specification) + "</li>";
    }).join("");

    content.innerHTML = `
      <div>
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
        <p>${escapeHTML(product.category)}</p>
        <h2>${escapeHTML(product.name)}</h2>
        <p>${escapeHTML(product.description)}</p>
        <strong>${formatMoney(product.price)}</strong>
        <h3>Specifications</h3>
        <ul>${specifications}</ul>
        <button type="button" onclick="addToCart(${product.id}, 1)">Add to bag</button>
      </div>`;
    modal.hidden = false;
    document.body.classList.add("quick-view-open");
  }
};

const closeQuickView = () => {
  const modal = document.getElementById("quick-view-modal");

  if (modal) {
    modal.hidden = true;
    document.body.classList.remove("quick-view-open");
  }
};

const createProductCard = (product) => {
  return `
    <article class="product-card">
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
      <p>${escapeHTML(product.category)}</p>
      <h3>${escapeHTML(product.name)}</h3>
      <strong>${formatMoney(product.price)}</strong>
      <div>
        <button type="button" onclick="openQuickView(${product.id})">View details</button>
        <button type="button" onclick="addToCart(${product.id}, 1)">Add to bag</button>
      </div>
    </article>`;
};

const renderProducts = (containerId, productList) => {
  const container = document.getElementById(containerId);

  if (container) {
    container.innerHTML = productList.map((product) => {
      return createProductCard(product);
    }).join("");
  }
};

updateHeader();
