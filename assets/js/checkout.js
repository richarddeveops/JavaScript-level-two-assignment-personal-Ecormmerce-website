function setupCheckoutPage() {
  const checkoutPage = document.getElementById("checkout-page");

  if (checkoutPage) {
    const cart = getCart();

    if (cart.length === 0) {
      checkoutPage.innerHTML = `
        <div class="empty-state">
          <h2>Nothing to check out yet.</h2>
          <p>Your bag is empty.</p>
          <a class="button button-primary" href="shop.html">Browse products ↗</a>
        </div>`;
    } else {
      let total = 0;

      const orderItems = cart.map(function (cartItem) {
        const product = findProduct(cartItem.id);
        const itemTotal = product.price * cartItem.qty;

        total += itemTotal;

        return `
          <div class="summary-line">
            <span>${escapeHTML(product.name)} × ${cartItem.qty}</span>
            <span>${formatMoney(itemTotal)}</span>
          </div>`;
      }).join("");

      checkoutPage.innerHTML = `
        <div class="checkout-progress" aria-label="Checkout progress"><span class="is-complete">01 / BAG</span><span class="is-active">02 / DELIVERY</span><span>03 / CONFIRMATION</span></div>
        <div class="form-panel" id="checkout-form">
          <a class="back-to-shop" href="cart.html">← Edit your bag</a>
          <p class="eyebrow">CUSTOMER & DELIVERY DETAILS</p>
          <h2>Where should we send it?</h2>
          <label for="co-name">Full name</label>
          <input id="co-name" name="name" required autocomplete="name">
          <label for="co-email">Email address</label>
          <input id="co-email" name="email" type="email" required autocomplete="email">
          <label for="co-phone">Phone number</label>
          <input id="co-phone" name="phone" type="tel" required autocomplete="tel">
          <label for="co-address">Delivery address</label>
          <input id="co-address" name="address" required autocomplete="street-address">
          <label for="co-city">City</label>
          <input id="co-city" name="city" required autocomplete="address-level2">
          <label for="co-payment">Demo payment method</label>
          <select id="co-payment" name="payment">
            <option>Pay on delivery (simulation)</option>
            <option>Bank transfer (simulation)</option>
          </select>
          <button class="button button-primary" type="button" onclick="placeDemoOrder()">Place demo order ↗</button>
          <p class="form-feedback" id="checkout-feedback">No payment is processed. This creates a local sample order only.</p>
        </div>
        <aside class="summary-card">
          <h2>Your order</h2>
          <p class="checkout-summary-note">Review your selection before creating the demo order.</p>
          ${orderItems}
          <div class="summary-line total"><span>Total</span><span>${formatMoney(total)}</span></div>
        </aside>`;
    }
  }
}

function placeDemoOrder() {
  const requiredFields = ["co-name", "co-email", "co-phone", "co-address", "co-city"];
  const missingFields = requiredFields.filter(function (fieldId) {
    return !document.getElementById(fieldId).value.trim();
  });
  const customerName = document.getElementById("co-name").value.trim();
  const customerEmail = document.getElementById("co-email").value.trim();
  const customerPhone = document.getElementById("co-phone").value.trim();
  const customerAddress = document.getElementById("co-address").value.trim();
  const customerCity = document.getElementById("co-city").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9+()\-\s]{7,20}$/;
  const feedback = document.getElementById("checkout-feedback");

  if (missingFields.length > 0) {
    feedback.innerText = "Please complete every required field.";
  } else if (!emailPattern.test(customerEmail)) {
    feedback.innerText = "Enter a valid email address.";
  } else if (!phonePattern.test(customerPhone)) {
    feedback.innerText = "Enter a valid phone number.";
  } else {
    const cart = getCart();
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
      const product = findProduct(cart[i].id);
      total += product.price * cart[i].qty;
    }

    const order = {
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
      payment: "Simulation — " + document.getElementById("co-payment").value
    };

    const currentUser = getCurrentUser();
    const orderKey = "orders-" + currentUser.email;
    const orders = getData(orderKey, []);
    orders.unshift(order);
    saveData(orderKey, orders);
    saveCart([]);

    document.getElementById("checkout-page").innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">DEMO ORDER CREATED</p>
        <h2>Thank you, ${escapeHTML(customerName)}.</h2>
        <p>Reference: <strong>${order.id}</strong></p>
        <p>Your sample order is saved in this browser. No payment was taken and no delivery was arranged.</p>
        <a class="button button-primary" href="shop.html">Continue exploring ↗</a>
      </div>`;
  }
}

if (document.body.dataset.page === "checkout") {
  setupCheckoutPage();
}

setupRevealEffects();