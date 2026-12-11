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

if (document.body.dataset.page === "checkout") {
  setupCheckoutPage();
}

setupRevealEffects();
