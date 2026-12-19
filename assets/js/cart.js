let pendingRemoveProductId = 0;

const renderCart = () => {
  const cartPage = document.getElementById("cart-page");

  if (cartPage) {
    const cart = getCart();

    if (cart.length === 0) {
      cartPage.innerHTML = `
        <div>
          <h2>Your bag is empty.</h2>
          <a href="shop.html">Continue shopping</a>
        </div>`;
    } else {
      let subtotal = 0;
      let totalItems = 0;

      const cartRows = cart.map((cartItem) => {
        const product = findProduct(cartItem.id);
        const itemTotal = product.price * cartItem.qty;

        subtotal += itemTotal;
        totalItems += cartItem.qty;

        return `
          <article>
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
            <h3>${escapeHTML(product.name)}</h3>
            <p>${formatMoney(product.price)}</p>
            <div>
              <button type="button" onclick="changeCartQuantity(${product.id}, -1)">-</button>
              <span>${cartItem.qty}</span>
              <button type="button" onclick="changeCartQuantity(${product.id}, 1)">+</button>
            </div>
            <strong>${formatMoney(itemTotal)}</strong>
            <button type="button" onclick="openRemoveModal(${product.id})">Remove</button>
          </article>`;
      }).join("");

      cartPage.innerHTML = `
        <div>
          <div>${cartRows}</div>
          <aside>
            <h2>Order summary</h2>
            <p>Items: ${totalItems}</p>
            <p>Subtotal: ${formatMoney(subtotal)}</p>
            <a href="checkout.html">Continue to checkout</a>
          </aside>
        </div>
        <div id="remove-modal" hidden>
          <section>
            <h2>Remove this product?</h2>
            <p id="remove-modal-message"></p>
            <button type="button" onclick="closeRemoveModal()">Keep product</button>
            <button type="button" onclick="confirmRemoveProduct()">Remove product</button>
          </section>
        </div>`;
    }
  }
};

const openRemoveModal = (productId) => {
  const product = findProduct(productId);
  const modal = document.getElementById("remove-modal");
  const message = document.getElementById("remove-modal-message");

  if (product && modal && message) {
    pendingRemoveProductId = product.id;
    message.innerHTML = "Remove " + product.name + " from your bag?";
    modal.hidden = false;
  }
};

const closeRemoveModal = () => {
  const modal = document.getElementById("remove-modal");

  if (modal) {
    modal.hidden = true;
  }

  pendingRemoveProductId = 0;
};

const confirmRemoveProduct = () => {
  if (pendingRemoveProductId > 0) {
    const productId = pendingRemoveProductId;
    closeRemoveModal();
    removeFromCart(productId);
    showToast("Product removed from your bag.");
  }
};

const setupCartPage = () => {
  renderCart();
};

if (document.body.dataset.page === "cart") {
  setupCartPage();
}
