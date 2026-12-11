let pendingRemoveProductId = 0;

function renderCart() {
  const cartPage = document.getElementById("cart-page");

  if (cartPage) {
    const cart = getCart();

    if (cart.length === 0) {
      cartPage.innerHTML = `
        <div class="empty-state">
          <a class="back-to-shop" href="shop.html">← Continue shopping</a>
          <h2>Your bag is empty.</h2>
          <p>Find something worth bringing home.</p>
          <a class="button button-primary" href="shop.html">Explore the shop ↗</a>
        </div>`;
    } else {
      let subtotal = 0;
      let totalItems = 0;

      const cartRows = cart.map(function (cartItem) {
        const product = findProduct(cartItem.id);
        const itemTotal = product.price * cartItem.qty;

        subtotal += itemTotal;
        totalItems += cartItem.qty;

        return `
          <article class="cart-row">
            <a href="product.html?id=${product.id}">
              <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
            </a>
            <div>
              <h3><a href="product.html?id=${product.id}">${escapeHTML(product.name)}</a></h3>
              <p>${formatMoney(product.price)}</p>
              <div class="qty-control">
                <button type="button" data-qty="${product.id}" data-delta="-1" onclick="changeCartQuantity(${product.id}, -1)" aria-label="Decrease quantity">−</button>
                <span>${cartItem.qty}</span>
                <button type="button" data-qty="${product.id}" data-delta="1" onclick="changeCartQuantity(${product.id}, 1)" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div>
              <strong>${formatMoney(itemTotal)}</strong>
              <p><button class="remove-item" type="button" onclick="openRemoveModal(${product.id})">Remove</button></p>
            </div>
          </article>`;
      }).join("");

      cartPage.innerHTML = `
        <a class="back-to-shop" href="shop.html">← Continue shopping</a>
        <div class="cart-layout">
          <div class="cart-items">${cartRows}</div>
          <aside class="summary-card">
            <h2>Order summary</h2>
            <div class="summary-line"><span>Items</span><span>${totalItems}</span></div>
            <div class="summary-line"><span>Subtotal</span><span>${formatMoney(subtotal)}</span></div>
            <div class="summary-line"><span>Delivery</span><span>Not calculated</span></div>
            <div class="summary-line total"><span>Estimated total</span><span>${formatMoney(subtotal)}</span></div>
            <a class="button button-primary" href="checkout.html">Continue to checkout ↗</a>
            <small>Demo pricing only. No payment is collected and no delivery is arranged.</small>
          </aside>
        </div>
        <div class="remove-modal-backdrop" id="remove-modal" hidden>
          <section class="remove-modal" role="dialog" aria-modal="true" aria-labelledby="remove-modal-title">
            <span class="remove-modal-icon">!</span>
            <p class="eyebrow">CART UPDATE</p>
            <h2 id="remove-modal-title">Remove this product?</h2>
            <p id="remove-modal-message">Are you sure you want to remove this product from your bag?</p>
            <div class="remove-modal-actions">
              <button class="button button-quiet" id="cancel-remove" type="button" onclick="closeRemoveModal()">Keep product</button>
              <button class="button button-primary" type="button" onclick="confirmRemoveProduct()">Remove product</button>
            </div>
          </section>
        </div>`;
    }
  }
}

function openRemoveModal(productId) {
  const product = findProduct(productId);
  const modal = document.getElementById("remove-modal");
  const message = document.getElementById("remove-modal-message");

  if (product && modal && message) {
    pendingRemoveProductId = product.id;
    message.innerText = "Are you sure you want to remove " + product.name + " from your bag?";
    modal.hidden = false;
    document.getElementById("cancel-remove").focus();
  }
}

function closeRemoveModal() {
  const modal = document.getElementById("remove-modal");

  if (modal) {
    modal.hidden = true;
  }

  pendingRemoveProductId = 0;
}

function confirmRemoveProduct() {
  if (pendingRemoveProductId > 0) {
    const productId = pendingRemoveProductId;
    closeRemoveModal();
    removeFromCart(productId);
    showToast("Product removed from your bag.");
  }
}

function setupCartPage() {
  renderCart();
}

if (document.body.dataset.page === "cart") {
  setupCartPage();
}

setupRevealEffects();