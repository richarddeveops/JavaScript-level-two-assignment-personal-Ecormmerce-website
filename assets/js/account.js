function showAccountStatus(user) {
  const status = document.getElementById("account-status");

  if (status) {
    status.hidden = false;
    status.innerHTML = `
      <strong>Signed in locally as ${escapeHTML(user.name)}.</strong>
      <p>${escapeHTML(user.email)}</p>
      <button class="button button-quiet" id="signout" type="button" onclick="signOutDemo()">Sign out</button>`;
  }
}

function changeAccountMode(mode) {
  const signinForm = document.getElementById("signin-form");
  const registerForm = document.getElementById("register-form");
  const feedback = document.getElementById("auth-feedback");
  const tabs = document.querySelectorAll("[data-auth-mode]");

  signinForm.hidden = mode !== "signin";
  registerForm.hidden = mode !== "register";

  for (let i = 0; i < tabs.length; i++) {
    const active = tabs[i].dataset.authMode === mode;
    tabs[i].classList.toggle("is-active", active);
    tabs[i].setAttribute("aria-selected", String(active));
  }

  feedback.innerText = "";
}

function signInDemo() {
  const email = document.getElementById("signin-email").value.trim().toLowerCase();
  const password = document.getElementById("signin-password").value;
  const feedback = document.getElementById("auth-feedback");
  const user = getData("user", "");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !password) {
    feedback.innerText = "Enter your email address and demo password.";
  } else if (!emailPattern.test(email)) {
    feedback.innerText = "Enter a valid email address.";
  } else if (user && user.email === email) {
    feedback.innerText = "Welcome back, " + user.name + ". This demo profile is active in this browser.";
    showAccountStatus(user);
  } else {
    feedback.innerText = "No local demo profile matches that email. Create an account first. The password field is not stored or verified.";
  }
}

function registerDemo() {
  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim().toLowerCase();
  const password = document.getElementById("register-password").value;
  const feedback = document.getElementById("auth-feedback");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !password) {
    feedback.innerText = "Complete every field to create your demo profile.";
  } else if (!emailPattern.test(email)) {
    feedback.innerText = "Enter a valid email address.";
  } else if (password.length < 6) {
    feedback.innerText = "Your demo password must contain at least six characters.";
  } else {
    const user = {
      name: name,
      email: email,
      createdAt: new Date().toISOString()
    };

    saveData("user", user);
    feedback.innerText = "Demo profile created. Only your name and email are saved locally; the password is discarded.";
    showAccountStatus(user);
    document.getElementById("register-name").value = "";
    document.getElementById("register-email").value = "";
    document.getElementById("register-password").value = "";
  }
}

function signOutDemo() {
  localStorage.removeItem("volt-user");
  window.location.reload();
}

function setupSigninPage() {
  const savedUser = getData("user", "");
  const tabs = document.querySelectorAll("[data-auth-mode]");

  for (let i = 0; i < tabs.length; i++) {
    tabs[i].onclick = function () {
      changeAccountMode(this.dataset.authMode);
    };
  }

  if (savedUser) {
    showAccountStatus(savedUser);
  }
}

if (document.body.dataset.page === "signin") {
  setupSigninPage();
}

setupRevealEffects();