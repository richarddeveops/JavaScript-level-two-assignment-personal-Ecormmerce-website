let selectedCategory = "All";

function updateShop() {
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("sort-products");
  let searchText = "";

  if (searchInput) {
    searchText = searchInput.value.toLowerCase().trim();
  }

  let matchingProducts = products.filter(function (product) {
    let matchesCategory = selectedCategory === "All" || product.category === selectedCategory;

    if (selectedCategory === "Electronics") {
      matchesCategory = product.category !== "Accessories" && product.category !== "Fashion";
    } else if (selectedCategory === "Fashion") {
      matchesCategory = product.category === "Fashion";
    }
    const productText = (product.name + " " + product.category + " " + product.description).toLowerCase();
    const matchesSearch = productText.indexOf(searchText) !== -1;

    return matchesCategory && matchesSearch;
  });

  if (sortSelect) {
    if (sortSelect.value === "price-low") {
      matchingProducts.sort(function (firstProduct, secondProduct) {
        return firstProduct.price - secondProduct.price;
      });
    } else if (sortSelect.value === "price-high") {
      matchingProducts.sort(function (firstProduct, secondProduct) {
        return secondProduct.price - firstProduct.price;
      });
    } else if (sortSelect.value === "name") {
      matchingProducts.sort(function (firstProduct, secondProduct) {
        return firstProduct.name.localeCompare(secondProduct.name);
      });
    }
  }

  renderProducts("product-grid", matchingProducts);

  const resultsCount = document.getElementById("results-count");

  if (resultsCount) {
    resultsCount.innerText = matchingProducts.length + (matchingProducts.length === 1 ? " product found" : " products found");
  }

  const emptyMessage = document.getElementById("empty-state");

  if (emptyMessage) {
    emptyMessage.hidden = matchingProducts.length !== 0;
  }

  const categoryButtons = document.querySelectorAll("[data-category]");

  for (let i = 0; i < categoryButtons.length; i++) {
    if (categoryButtons[i].dataset.category === selectedCategory) {
      categoryButtons[i].classList.add("is-active");
    } else {
      categoryButtons[i].classList.remove("is-active");
    }
  }
}

function clearShopFilters() {
  selectedCategory = "All";
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("sort-products");

  if (searchInput) {
    searchInput.value = "";
  }

  if (sortSelect) {
    sortSelect.value = "featured";
  }

  updateShop();
}

function setupShopPage() {
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("sort-products");
  const categoryButtons = document.querySelectorAll("[data-category]");
  const pageParameters = new URLSearchParams(window.location.search);
  const startingCategory = pageParameters.get("category");
  const validCategories = ["All", "Electronics", "Fashion", "Accessories", "Audio", "Phones", "Computers", "Wearables", "Gaming"];

  if (startingCategory) {
    selectedCategory = startingCategory;
  }

  if (validCategories.indexOf(selectedCategory) === -1) {
    selectedCategory = "All";
  }

  for (let i = 0; i < categoryButtons.length; i++) {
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

if (document.body.dataset.page === "shop" || document.body.dataset.page === "home") {
  setupShopPage();
}

if (document.body.dataset.page === "shop") {
  setupRevealEffects();
}