function applyTheme(theme) {
  const availableThemes = ["obsidian", "arctic", "luxe", "neo"];

  if (availableThemes.indexOf(theme) === -1) {
    theme = "obsidian";
  }

  document.documentElement.dataset.theme = theme;
  saveData("theme", theme);

  const themeButtons = document.querySelectorAll("[data-theme-choice]");

  for (let i = 0; i < themeButtons.length; i++) {
    themeButtons[i].setAttribute("aria-pressed", String(themeButtons[i].dataset.themeChoice === theme));
  }
}

function setupHeader() {
  const savedTheme = getData("theme", "obsidian");
  let savedDirection = getData("direction", "obsidian");
  const directionSelect = document.getElementById("direction-select");
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("primary-navigation");
  const themeButtons = document.querySelectorAll("[data-theme-choice]");
  const currentYear = document.getElementById("year");
  const directions = ["obsidian", "arctic", "editorial"];

  applyTheme(savedTheme);

  if (directions.indexOf(savedDirection) === -1) {
    savedDirection = "obsidian";
  }

  document.documentElement.dataset.direction = savedDirection;

  if (directionSelect) {
    directionSelect.value = savedDirection;
    directionSelect.onchange = function () {
      const direction = this.value;

      if (directions.indexOf(direction) !== -1) {
        document.documentElement.dataset.direction = direction;
        saveData("direction", direction);
      }
    };
  }

  for (let i = 0; i < themeButtons.length; i++) {
    themeButtons[i].onclick = function () {
      applyTheme(this.dataset.themeChoice);
    };
  }

  if (menuButton && navigation) {
    menuButton.onclick = function () {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    };
  }

  if (currentYear) {
    currentYear.innerText = new Date().getFullYear();
  }

  updateHeader();
}

function setupRevealEffects() {
  const revealTargets = document.querySelectorAll(
    ".page-hero, .home-hero, .section-heading, .collection-card, .product-card, .product-detail-layout, .cart-layout, .checkout-layout, .auth-layout, .contact-layout, .values-grid, .story-grid, .summary-card, .form-panel, .cart-row"
  );
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    for (let i = 0; i < revealTargets.length; i++) {
      revealTargets[i].classList.add("is-revealed");
    }
  } else {
    const observer = new IntersectionObserver(function (entries) {
      for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("is-revealed");
          observer.unobserve(entries[i].target);
        }
      }
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -45px 0px"
    });

    for (let i = 0; i < revealTargets.length; i++) {
      revealTargets[i].classList.add("reveal-on-scroll");
      observer.observe(revealTargets[i]);
    }
  }
}

setupHeader();

/* Keep the account greeting and logout action consistent across storefront pages. */
function setupAccountHeader() {
  let currentUser = null;

  try {
    currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  } catch (error) {
    currentUser = null;
  }

  const headerActions = document.querySelector(".header-actions");

  if (!headerActions || !currentUser || !currentUser.name) {
    return;
  }

  document.body.classList.add("has-current-user");
  const firstName = currentUser.name.trim().split(/\\s+/)[0].toUpperCase();
  let greeting = headerActions.querySelector(".user-greeting");

  if (!greeting) {
    const signInLink = headerActions.querySelector('a[href="login.html"]');
    if (signInLink) {
      signInLink.remove();
    }

    greeting = document.createElement("span");
    greeting.className = "user-greeting";
    greeting.setAttribute("aria-label", "Signed in as " + firstName);
    const bag = headerActions.querySelector(".bag-action");
    headerActions.insertBefore(greeting, bag || null);

    const logoutButton = document.createElement("button");
    logoutButton.className = "header-action-btn header-logout";
    logoutButton.type = "button";
    logoutButton.textContent = "LOG OUT";
    logoutButton.addEventListener("click", function () {
      if (typeof signOut === "function") {
        signOut();
      } else {
        window.location.href = "login.html";
      }
    });
    headerActions.insertBefore(logoutButton, bag || null);
  }

  greeting.textContent = "HELLO, " + firstName;
  greeting.setAttribute("aria-label", "Signed in as " + firstName);
}

setupAccountHeader();
