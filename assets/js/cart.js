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

if (document.body.dataset.page === "cart") {
  setupCartPage();
}

setupRevealEffects();
