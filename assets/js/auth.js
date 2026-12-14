function getCurrentUser() {
  let currentUser = "";

  try {
    currentUser = JSON.parse(localStorage.getItem("currentUser")) || "";
  } catch (error) {
    currentUser = "";
  }

  return currentUser;
}

function getUsers() {
  let users = [];

  try {
    users = JSON.parse(localStorage.getItem("users")) || [];
  } catch (error) {
    users = [];
  }

  if (!Array.isArray(users)) {
    users = [];
  }

  return users;
}

function getSafeNextDestination() {
  const parameters = new URLSearchParams(window.location.search);
  const nextPage = parameters.get("next") || "index.html";

  try {
    const destination = new URL(nextPage, window.location.href);
    const pageName = destination.pathname.split("/").pop();

    if (
      destination.origin !== window.location.origin ||
      ["login.html", "signup.html", "signin.html"].indexOf(pageName) !== -1
    ) {
      return "index.html";
    }

    return destination.pathname + destination.search + destination.hash;
  } catch (error) {
    return "index.html";
  }
}

const authFeedbackTimers = {};

function showAuthFeedback(feedback, message, isError) {
  if (!feedback) {
    return;
  }

  const feedbackId = feedback.id || "auth-feedback";

  if (authFeedbackTimers[feedbackId]) {
    clearTimeout(authFeedbackTimers[feedbackId]);
  }

  feedback.textContent = message;
  feedback.classList.toggle("is-error", Boolean(isError));
  feedback.classList.remove("animate__fadeOut", "animate__headShake");
  feedback.classList.add("animate__animated", "animate__faster");

  // Reflow lets a repeated error replay its entrance animation.
  void feedback.offsetWidth;

  if (isError) {
    feedback.classList.add("animate__headShake");

    authFeedbackTimers[feedbackId] = setTimeout(function () {
      feedback.classList.remove("animate__headShake");
      feedback.classList.add("animate__fadeOut");

      authFeedbackTimers[feedbackId] = setTimeout(function () {
        feedback.textContent = "";
        feedback.classList.remove(
          "is-error",
          "animate__animated",
          "animate__faster",
          "animate__fadeOut"
        );
        delete authFeedbackTimers[feedbackId];
      }, 450);
    }, 4500);
  }
}

function signUp() {
  const fullName = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById("signup-confirm-password").value;
  const feedback = document.getElementById("signup-feedback");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const users = getUsers();

  if (!fullName || !email || !password || !confirmPassword) {
    showAuthFeedback(feedback, "Please complete every required field.", true);
  } else if (!emailPattern.test(email)) {
    showAuthFeedback(feedback, "Enter a valid email address.", true);
  } else if (password.length < 6) {
    showAuthFeedback(feedback, "Your password must contain at least six characters.", true);
  } else if (password !== confirmPassword) {
    showAuthFeedback(feedback, "Your passwords do not match.", true);
  } else if (users.find(function (user) {
    return user.email === email;
  })) {
    showAuthFeedback(feedback, "An account with this email already exists. Please log in.", true);
  } else {
    const user = {
      id: Date.now(),
      name: fullName,
      email: email,
      password: password,
      createdAt: new Date().toISOString()
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    showAuthFeedback(feedback, "Account created successfully. Redirecting to login...", false);
    window.location.href = "login.html?registered=1&next=" + encodeURIComponent(getSafeNextDestination());
  }
}

function logIn() {
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const feedback = document.getElementById("login-feedback");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const users = getUsers();

  if (!email || !password) {
    showAuthFeedback(feedback, "Enter your email address and password.", true);
  } else if (!emailPattern.test(email)) {
    showAuthFeedback(feedback, "Enter a valid email address.", true);
  } else {
    const user = users.find(function (savedUser) {
      return savedUser.email === email && savedUser.password === password;
    });

    if (user) {
      const currentUser = {
        id: user.id,
        name: user.name,
        email: user.email
      };

      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      window.location.href = getSafeNextDestination();
    } else {
      showAuthFeedback(feedback, "Incorrect email or password. Check your details and try again.", true);
    }
  }
}

function signOut() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

function togglePassword(inputId, button) {
  const passwordInput = document.getElementById(inputId);

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    button.innerText = "Hide";
  } else {
    passwordInput.type = "password";
    button.innerText = "Show";
  }
}

function protectPage() {
  const page = document.body.dataset.page;
  const protectedPages = ["home", "cart", "checkout"];
  const currentUser = getCurrentUser();

  if (protectedPages.indexOf(page) !== -1 && !currentUser) {
    const currentPath = window.location.pathname.split("/").pop();
    window.location.href = "login.html?next=" + encodeURIComponent(currentPath);
  }

  if (page === "home" && currentUser) {
    const greeting = document.getElementById("user-greeting");

    if (greeting) {
      const firstName = currentUser.name.split(" ")[0];
      greeting.innerText = "HELLO, " + firstName.toUpperCase();
    }
  }
}

function setupAuthPage() {
  const page = document.body.dataset.page;
  const parameters = new URLSearchParams(window.location.search);
  const feedback = document.getElementById("login-feedback");

  if (page === "login" && parameters.get("registered") === "1" && feedback) {
    showAuthFeedback(feedback, "Your account is ready. Log in to continue.", false);
  }

  if ((page === "login" || page === "signup") && getCurrentUser()) {
    window.location.replace(getSafeNextDestination());
  }
}

function renderOrderHistory() {
  const currentUser = getCurrentUser();
  const orderHistory = document.getElementById("order-history-list");

  if (currentUser && orderHistory) {
    const orders = getData("orders-" + currentUser.email, []);

    if (orders.length === 0) {
      orderHistory.innerHTML = "<p class='order-history-empty'>Your demo orders will appear here after checkout.</p>";
    } else {
      orderHistory.innerHTML = orders.map(function (order) {
        const orderDate = new Date(order.createdAt).toLocaleDateString("en-NG");
        let itemCount = 0;

        for (let i = 0; i < order.items.length; i++) {
          itemCount += order.items[i].qty;
        }

        return `
          <article class="order-history-item">
            <div><span class="eyebrow">ORDER / ${escapeHTML(order.id)}</span><p>${orderDate} · ${itemCount} items</p></div>
            <div><strong>${formatMoney(order.total)}</strong><p>${escapeHTML(order.status)}</p></div>
          </article>`;
      }).join("");
    }
  }
}

protectPage();
setupAuthPage();
renderOrderHistory();


/* Mobile account card: button switching and horizontal touch gestures. */
function setupMobileAuthSwipe() {
  const page = document.body.dataset.page;
  const card = document.querySelector(".auth-unified-grid");
  const toggle = document.getElementById("auth-view-toggle");

  if ((page !== "login" && page !== "signup") || !card || !toggle) {
    return;
  }

  const modeButtons = document.querySelectorAll("[data-auth-mode]");
  const firstMode = page === "signup" ? "signup" : "login";
  const secondMode = page === "signup" ? "login" : "signup";

  function syncModeButtons() {
    const activeMode = toggle.checked ? "signup" : "login";

    for (let i = 0; i < modeButtons.length; i++) {
      modeButtons[i].setAttribute("aria-pressed", String(modeButtons[i].dataset.authMode === activeMode));
    }
  }

  function setMode(mode) {
    toggle.checked = mode === "signup";
    toggle.dispatchEvent(new Event("change", { bubbles: true }));
    syncModeButtons();
  }

  for (let i = 0; i < modeButtons.length; i++) {
    modeButtons[i].addEventListener("click", function () {
      setMode(this.dataset.authMode);
    });
  }

  toggle.addEventListener("change", syncModeButtons);
  syncModeButtons();

  let startX = 0;
  let startY = 0;
  let trackingTouch = false;

  card.addEventListener("touchstart", function (event) {
    if (!window.matchMedia("(max-width: 767px)").matches || !event.touches.length) {
      trackingTouch = false;
      return;
    }

    if (event.target.closest("input, textarea, select, button")) {
      trackingTouch = false;
      return;
    }

    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
    trackingTouch = true;
  }, { passive: true });

  card.addEventListener("touchend", function (event) {
    if (!trackingTouch || !event.changedTouches.length) {
      trackingTouch = false;
      return;
    }

    const deltaX = event.changedTouches[0].clientX - startX;
    const deltaY = event.changedTouches[0].clientY - startY;
    trackingTouch = false;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) {
      return;
    }

    setMode(deltaX < 0 ? secondMode : firstMode);
  }, { passive: true });
}

setupMobileAuthSwipe();
