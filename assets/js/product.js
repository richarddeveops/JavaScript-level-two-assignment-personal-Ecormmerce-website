/* -------------------- PRODUCT DETAILS PAGE -------------------- */

function setupProductPage() {
  var productPage = getElement("product-page");

  if (!productPage) {
    return;
  }

  var pageParameters = new URLSearchParams(window.location.search);
  var product = findProduct(pageParameters.get("id"));

  if (!product) {
    productPage.innerHTML = '<div class="empty-state">That product could not be found. <a href="shop.html">Return to the shop ↗</a></div>';
    return;
  }

  document.title = product.name + " | VOLT MARKET";

  var specifications = "";

  for (var i = 0; i < product.specs.length; i++) {
    specifications += "<li>" + escapeHTML(product.specs[i]) + "</li>";
  }

  productPage.innerHTML =
    '<p class="eyebrow">' + escapeHTML(product.category.toUpperCase()) + ' / PRODUCT ' + String(product.id).padStart(2, "0") + '</p>' +
    '<div class="product-detail-layout">' +
      '<div class="product-detail-image"><img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.name) + '"></div>' +
      '<div class="product-detail-copy">' +
        '<span class="product-category">' + escapeHTML(product.tag || "VOLT EDIT") + ' · ' + (product.rating ? "★ " + product.rating : "CATALOGUE LISTING") + '</span>' +
        '<h1>' + escapeHTML(product.name) + '</h1>' +
        '<p>' + escapeHTML(product.description) + '</p>' +
        '<div class="detail-price">' + formatMoney(product.price) + '</div>' +
        '<p class="demo-notice">ILLUSTRATIVE DEMO LISTING — confirm exact model, specifications, availability and final price before any real purchase.</p>' +
        '<h3>At a glance</h3><ul class="spec-list">' + specifications + '</ul>' +
        '<label class="sr-only" for="product-quantity">Quantity</label>' +
        '<input class="quantity-input" id="product-quantity" type="number" min="1" max="99" value="1">' +
        '<button class="button button-primary" id="product-add" type="button">Add to bag ↗</button>' +
        '<p><a class="text-link" href="shop.html">← Back to the edit</a></p>' +
      '</div>' +
    '</div>';

  getElement("product-add").onclick = function () {
    var quantityInput = getElement("product-quantity");
    var quantity = Number(quantityInput.value);

    if (quantity < 1 || quantity > 99 || isNaN(quantity)) {
      showToast("Choose a quantity between 1 and 99.");
      return;
    }

    addToCart(product.id, quantity);
  };
}

if (document.body.dataset.page === "product") {
  setupProductPage();
}

setupRevealEffects();
