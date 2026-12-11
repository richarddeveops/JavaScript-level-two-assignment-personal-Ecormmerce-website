/* -------------------- SHOP PAGE -------------------- */

var selectedCategory = "All";

function updateShop() {
  var searchInput = getElement("product-search");
  var sortSelect = getElement("sort-products");
  var searchText = "";

  if (searchInput) {
    searchText = searchInput.value.toLowerCase().trim();
  }

  var matchingProducts = [];

  for (var i = 0; i < products.length; i++) {
    var product = products[i];
    var matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    var productText = (product.name + " " + product.category + " " + product.description).toLowerCase();
    var matchesSearch = productText.indexOf(searchText) !== -1;

    if (matchesCategory && matchesSearch) {
      matchingProducts.push(product);
    }
  }

  if (sortSelect) {
    if (sortSelect.value === "price-low") {
      matchingProducts.sort(function (a, b) {
        return a.price - b.price;
      });
    }

    if (sortSelect.value === "price-high") {
      matchingProducts.sort(function (a, b) {
        return b.price - a.price;
      });
    }

    if (sortSelect.value === "name") {
      matchingProducts.sort(function (a, b) {
        return a.name.localeCompare(b.name);
      });
    }
  }

  renderProducts("product-grid", matchingProducts);

  var emptyMessage = getElement("empty-state");

  if (emptyMessage) {
    emptyMessage.hidden = matchingProducts.length !== 0;
  }

  var categoryButtons = selectAll("[data-category]");

  for (var j = 0; j < categoryButtons.length; j++) {
    if (categoryButtons[j].dataset.category === selectedCategory) {
      categoryButtons[j].classList.add("is-active");
    } else {
      categoryButtons[j].classList.remove("is-active");
    }
  }
}

function setupShopPage() {
  var searchInput = getElement("product-search");
  var sortSelect = getElement("sort-products");
  var categoryButtons = selectAll("[data-category]");
  var pageParameters = new URLSearchParams(window.location.search);
  var startingCategory = pageParameters.get("category");

  if (startingCategory) {
    selectedCategory = startingCategory;
  }

  var validCategories = ["All", "Audio", "Phones", "Computers", "Accessories", "Wearables", "Gaming"];

  if (validCategories.indexOf(selectedCategory) === -1) {
    selectedCategory = "All";
  }

  for (var i = 0; i < categoryButtons.length; i++) {
    categoryButtons[i].onclick = function () {
      selectedCategory = this.dataset.category;
      updateShop();
    };
  }

  if (searchInput) {
    searchInput.oninput = updateShop;
  }

  if (sortSelect) {
    sortSelect.onchange = updateShop;
  }

  updateShop();
}

if (document.body.dataset.page === "shop") {
  setupShopPage();
}

setupRevealEffects();
