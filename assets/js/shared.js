/* VOLT MARKET — shared header, theme and scroll effects. */
/* -------------------- SHARED HEADER AND THEMES -------------------- */

function applyTheme(theme) {
  var availableThemes = ["obsidian", "arctic", "luxe", "neo"];

  if (availableThemes.indexOf(theme) === -1) {
    theme = "obsidian";
  }

  document.documentElement.dataset.theme = theme;
  saveData("theme", theme);

  var themeButtons = selectAll("[data-theme-choice]");

  for (var i = 0; i < themeButtons.length; i++) {
    themeButtons[i].setAttribute("aria-pressed", String(themeButtons[i].dataset.themeChoice === theme));
  }
}

function setupHeader() {
  var savedTheme = getData("theme", "obsidian");
  var savedDirection = getData("direction", "obsidian");
  var directionSelect = getElement("direction-select");
  var menuButton = getElement("menu-toggle");
  var navigation = getElement("primary-navigation");
  var themeButtons = selectAll("[data-theme-choice]");
  var currentYear = getElement("year");

  applyTheme(savedTheme);

  var directions = ["obsidian", "arctic", "editorial"];

  if (directions.indexOf(savedDirection) === -1) {
    savedDirection = "obsidian";
  }

  document.documentElement.dataset.direction = savedDirection;

  if (directionSelect) {
    directionSelect.value = savedDirection;

    directionSelect.onchange = function () {
      var direction = this.value;

      if (directions.indexOf(direction) !== -1) {
        document.documentElement.dataset.direction = direction;
        saveData("direction", direction);
      }
    };
  }

  for (var i = 0; i < themeButtons.length; i++) {
    themeButtons[i].onclick = function () {
      applyTheme(this.dataset.themeChoice);
    };
  }

  if (menuButton && navigation) {
    menuButton.onclick = function () {
      var isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    };
  }

  if (currentYear) {
    currentYear.innerText = new Date().getFullYear();
  }

  updateHeader();
}

/* -------------------- SCROLL REVEAL EFFECTS -------------------- */

function setupRevealEffects() {
  var revealTargets = selectAll(
    ".page-hero, .home-hero, .section-heading, .collection-card, .product-card, .product-detail-layout, .cart-layout, .checkout-layout, .auth-layout, .contact-layout, .values-grid, .story-grid, .summary-card, .form-panel, .cart-row"
  );

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    for (var i = 0; i < revealTargets.length; i++) {
      revealTargets[i].classList.add("is-revealed");
    }
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add("is-revealed");
        observer.unobserve(entries[i].target);
      }
    }
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -45px 0px"
  });

  for (var i = 0; i < revealTargets.length; i++) {
    if (i === 0 && revealTargets[i].classList.contains("home-hero")) {
      continue;
    }

    revealTargets[i].classList.add("reveal-on-scroll");
    observer.observe(revealTargets[i]);
  }
}


setupHeader();
setupRevealEffects();
