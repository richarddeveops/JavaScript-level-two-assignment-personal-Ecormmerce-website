const getCurrentUser = () => {
  const savedUser = localStorage.getItem("currentUser") || "{}";
  return JSON.parse(savedUser);
};

const getUsers = () => {
  const savedUsers = localStorage.getItem("users") || "[]";
  const users = JSON.parse(savedUsers);

  if (Array.isArray(users)) {
    return users;
  }

  return [];
};

let authFeedbackTimer = 0;

const showAuthFeedback = (feedback, message, isError) => {
  if (!feedback) {
    return;
  }

  window.clearTimeout(authFeedbackTimer);
  feedback.innerHTML = message;
  feedback.classList.toggle("is-error", Boolean(isError));

  if (isError) {
    authFeedbackTimer = window.setTimeout(() => {
      feedback.innerHTML = "";
      feedback.classList.remove("is-error");
    }, 4500);
  }
};

const signUp = () => {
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
  } else if (users.find((user) => {
    return user.email === email;
  })) {
    showAuthFeedback(feedback, "An account with this email already exists.", true);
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
    window.location.href = "login.html";
  }
};

const logIn = () => {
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
    const user = users.find((savedUser) => {
      return savedUser.email === email && savedUser.password === password;
    });

    if (user) {
      const currentUser = {
        id: user.id,
        name: user.name,
        email: user.email
      };

      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      window.location.href = "index.html";
    } else {
      showAuthFeedback(feedback, "Incorrect email or password.", true);
    }
  }
};

const signOut = () => {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
};

const togglePassword = (inputId, button) => {
  const passwordInput = document.getElementById(inputId);

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    button.innerHTML = "HIDE";
  } else {
    passwordInput.type = "password";
    button.innerHTML = "SHOW";
  }
};

const protectPage = () => {
  const page = document.body.dataset.page;
  const currentUser = getCurrentUser();

  if (page === "home" && currentUser && currentUser.name) {
    const greeting = document.getElementById("user-greeting");

    if (greeting) {
      const firstName = currentUser.name.split(" ")[0];
      greeting.innerHTML = "HELLO, " + firstName.toUpperCase();
    }
  }
};

const setupAuthPage = () => {
  const page = document.body.dataset.page;
  const currentUser = getCurrentUser();

  if ((page === "login" || page === "signup") && currentUser && currentUser.email) {
    window.location.replace("index.html");
  }
};

const renderOrderHistory = () => {
  const currentUser = getCurrentUser();
  const orderHistory = document.getElementById("order-history-list");

  if (currentUser && currentUser.email && orderHistory) {
    const orders = getData("orders-" + currentUser.email, []);

    if (orders.length === 0) {
      orderHistory.innerHTML = "<p>Your demo orders will appear after checkout.</p>";
    } else {
      orderHistory.innerHTML = orders.map((order) => {
        const orderDate = new Date(order.createdAt).toLocaleDateString("en-NG");
        let itemCount = 0;

        for (let i = 0; i < order.items.length; i++) {
          itemCount += order.items[i].qty;
        }

        let itemLabel = "items";

        if (itemCount === 1) {
          itemLabel = "item";
        }

        return `
          <article>
            <p>ORDER / ${escapeHTML(order.id)}</p>
            <p>${orderDate} · ${itemCount} ${itemLabel}</p>
            <strong>${formatMoney(order.total)}</strong>
            <p>${escapeHTML(order.status)}</p>
          </article>`;
      }).join("");
    }
  }
};

protectPage();
setupAuthPage();
renderOrderHistory();
