function setupProductPage() {
  const productPage = document.getElementById("product-page");

  if (productPage) {
    const pageParameters = new URLSearchParams(window.location.search);
    const product = findProduct(pageParameters.get("id"));

    if (product) {
      document.title = product.name + " | VOLT MARKET";

      const specifications = product.specs.map(function (specification) {
        return "<li>" + escapeHTML(specification) + "</li>";
      }).join("");

      productPage.innerHTML = `
        <a class="back-to-shop" href="shop.html">← Back to shop</a>
        <p class="eyebrow">${escapeHTML(product.category.toUpperCase())} / PRODUCT ${product.id}</p>
        <div class="product-detail-layout">
          <div class="product-detail-image"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"></div>
          <div class="product-detail-copy">
            <span class="product-category">${escapeHTML(product.tag || "VOLT EDIT")} · ${product.rating ? "★ " + product.rating + " / 5 · " + (product.reviewCount || 0) + " sample reviews" : "CATALOGUE LISTING"}</span>
            <h1>${escapeHTML(product.name)}</h1>
            <p>${escapeHTML(product.description)}</p>
            <div class="detail-price">${formatMoney(product.price)}</div>
            <p class="demo-notice">ILLUSTRATIVE DEMO LISTING — confirm exact model, specifications, availability and final price before any real purchase.</p>
            <h3>At a glance</h3>
            <ul class="spec-list">${specifications}</ul>
            <label class="sr-only" for="product-quantity">Quantity</label>
            <input class="quantity-input" id="product-quantity" type="number" min="1" max="99" value="1">
            <button class="button button-primary" id="product-add" type="button">Add to bag ↗</button>
            <p><a class="text-link" href="shop.html">Continue exploring the catalogue ↗</a></p>
          </div>
        </div>`;

      document.getElementById("product-add").onclick = function () {
        const quantityInput = document.getElementById("product-quantity");
        const quantity = Number(quantityInput.value);

        if (quantity >= 1 && quantity <= 99 && !isNaN(quantity)) {
          addToCart(product.id, quantity);
        } else {
          showToast("Choose a quantity between 1 and 99.");
        }
      };
    } else {
      productPage.innerHTML = '<div class="empty-state">That product could not be found. <a href="shop.html">Return to the shop ↗</a></div>';
    }
  }
}

if (document.body.dataset.page === "product") {
  setupProductPage();
}

setupRevealEffects();