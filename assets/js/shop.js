let selectedCategory = "All";

const setCategory = (category) => {
  selectedCategory = category;
  updateShop();
};

const updateShop = () => {
  const searchInput = document.getElementById("product-search");
  let searchText = "";

  if (searchInput) {
    searchText = searchInput.value.toLowerCase().trim();
  }

  const matchingProducts = products.filter((product) => {
    let matchesCategory = selectedCategory === "All";

    if (selectedCategory === "Electronics") {
      matchesCategory = product.category !== "Accessories" && product.category !== "Fashion";
    } else if (selectedCategory === "Fashion") {
      matchesCategory = product.category === "Fashion";
    } else if (selectedCategory === "Accessories") {
      matchesCategory = product.category === "Accessories";
    }

    const productText = (product.name + " " + product.category + " " + product.description).toLowerCase();
    const matchesSearch = productText.includes(searchText);

    return matchesCategory && matchesSearch;
  });

  renderProducts("product-grid", matchingProducts);

  const resultsCount = document.getElementById("results-count");

  if (resultsCount) {
    let resultLabel = " products found";

    if (matchingProducts.length === 1) {
      resultLabel = " product found";
    }

    resultsCount.innerHTML = matchingProducts.length + resultLabel;
  }

  const emptyMessage = document.getElementById("empty-state");

  if (emptyMessage) {
    emptyMessage.hidden = matchingProducts.length !== 0;
  }

  const categoryAll = document.getElementById("category-all");
  const categoryElectronics = document.getElementById("category-electronics");
  const categoryFashion = document.getElementById("category-fashion");
  const categoryAccessories = document.getElementById("category-accessories");

  if (categoryAll) {
    categoryAll.classList.toggle("is-active", selectedCategory === "All");
  }

  if (categoryElectronics) {
    categoryElectronics.classList.toggle("is-active", selectedCategory === "Electronics");
  }

  if (categoryFashion) {
    categoryFashion.classList.toggle("is-active", selectedCategory === "Fashion");
  }

  if (categoryAccessories) {
    categoryAccessories.classList.toggle("is-active", selectedCategory === "Accessories");
  }
};

const clearShopFilters = () => {
  selectedCategory = "All";
  const searchInput = document.getElementById("product-search");

  if (searchInput) {
    searchInput.value = "";
  }

  updateShop();
};

const setupShopPage = () => {
  const page = document.body.dataset.page;

  if (page === "home") {
    renderProducts("featured-grid", products.slice(0, 4));
  }

  updateShop();
};

if (document.body.dataset.page === "shop" || document.body.dataset.page === "home") {
  setupShopPage();
}
