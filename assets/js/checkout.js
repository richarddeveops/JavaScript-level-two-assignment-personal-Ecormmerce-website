const setupCheckoutPage = () => {
  const checkoutPage = document.getElementById("checkout-page");

  if (checkoutPage) {
    const cart = getCart();

    if (cart.length === 0) {
      checkoutPage.innerHTML = `
        <div>
          <h2>Nothing to check out yet.</h2>
          <a href="shop.html">Browse products</a>
        </div>`;
    } else {
      let total = 0;

      const orderItems = cart.map((cartItem) => {
        const product = findProduct(cartItem.id);
        const itemTotal = product.price * cartItem.qty;

        total += itemTotal;

        return `
          <p>
            ${escapeHTML(product.name)} x ${cartItem.qty}
            <strong>${formatMoney(itemTotal)}</strong>
          </p>`;
      }).join("");

      checkoutPage.innerHTML = `
        <div>
          <h2>Delivery details</h2>
          <label for="co-name">Full name</label>
          <input id="co-name" required>
          <label for="co-email">Email address</label>
          <input id="co-email" type="email" required>
          <label for="co-phone">Phone number</label>
          <input id="co-phone" type="tel" required>
          <label for="co-address">Delivery address</label>
          <input id="co-address" required>
          <label for="co-city">City</label>
          <input id="co-city" required>
          <button type="button" onclick="placeDemoOrder()">Place demo order</button>
          <p id="checkout-feedback">No payment is processed.</p>
        </div>
        <aside>
          <h2>Your order</h2>
          ${orderItems}
          <p>Total: <strong>${formatMoney(total)}</strong></p>
        </aside>`;
    }
  }
};

const placeDemoOrder = () => {
  const requiredFields = ["co-name", "co-email", "co-phone", "co-address", "co-city"];
  const missingFields = requiredFields.filter((fieldId) => {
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
    feedback.innerHTML = "Please complete every required field.";
  } else if (!emailPattern.test(customerEmail)) {
    feedback.innerHTML = "Enter a valid email address.";
  } else if (!phonePattern.test(customerPhone)) {
    feedback.innerHTML = "Enter a valid phone number.";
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
      total: total
    };

    const currentUser = getCurrentUser();
    const orderKey = "orders-" + currentUser.email;
    const orders = getData(orderKey, []);
    orders.unshift(order);
    saveData(orderKey, orders);
    saveCart([]);

    const confirmationItems = order.items.map((cartItem) => {
      const product = findProduct(cartItem.id);
      const itemSubtotal = product.price * cartItem.qty;

      return `
        <p>
          ${escapeHTML(product.name)} x ${cartItem.qty}
          <strong>${formatMoney(itemSubtotal)}</strong>
        </p>`;
    }).join("");

    document.getElementById("checkout-page").innerHTML = `
      <section>
        <h2>Thank you, ${escapeHTML(customerName)}.</h2>
        <p>Order reference: ${escapeHTML(order.id)}</p>
        <p>Your demo order is saved in this browser.</p>
        ${confirmationItems}
        <p>Order total: <strong>${formatMoney(order.total)}</strong></p>
        <a href="shop.html">Continue shopping</a>
      </section>`;
  }
};

if (document.body.dataset.page === "checkout") {
  setupCheckoutPage();
}
