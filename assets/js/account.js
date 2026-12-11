/* -------------------- SIGN IN / REGISTER PAGE -------------------- */

function showAccountStatus(user) {
  var status = getElement("account-status");

  if (!status) {
    return;
  }

  status.hidden = false;
  status.innerHTML =
    '<strong>Signed in locally as ' + escapeHTML(user.name) + '.</strong>' +
    '<p>' + escapeHTML(user.email) + '</p>' +
    '<button class="button button-quiet" id="signout" type="button">Sign out</button>';

  getElement("signout").onclick = function () {
    localStorage.removeItem("volt-user");
    window.location.reload();
  };
}

function setupSigninPage() {
  var signinForm = getElement("signin-form");
  var registerForm = getElement("register-form");
  var feedback = getElement("auth-feedback");
  var status = getElement("account-status");
  var tabs = selectAll("[data-auth-mode]");
  var savedUser = getData("user", null);

  function changeMode(mode) {
    signinForm.hidden = mode !== "signin";
    registerForm.hidden = mode !== "register";

    for (var i = 0; i < tabs.length; i++) {
      var active = tabs[i].dataset.authMode === mode;
      tabs[i].classList.toggle("is-active", active);
      tabs[i].setAttribute("aria-selected", String(active));
    }

    feedback.innerText = "";
  }

  for (var i = 0; i < tabs.length; i++) {
    tabs[i].onclick = function () {
      changeMode(this.dataset.authMode);
    };
  }

  if (savedUser) {
    showAccountStatus(savedUser);
  }

  signinForm.onsubmit = function (event) {
    event.preventDefault();

    var email = getElement("signin-email").value.trim().toLowerCase();
    var user = getData("user", null);

    if (user && user.email === email) {
      feedback.innerText = "Welcome back, " + user.name + ". This demo profile is active in this browser.";
      showAccountStatus(user);
    } else {
      feedback.innerText = "No local demo profile matches that email. Create an account first. The password field is not stored or verified.";
    }
  };

  registerForm.onsubmit = function (event) {
    event.preventDefault();

    var name = getElement("register-name").value.trim();
    var email = getElement("register-email").value.trim().toLowerCase();

    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      feedback.innerText = "Enter a valid name and email address.";
      return;
    }

    var user = {
      name: name,
      email: email,
      createdAt: new Date().toISOString()
    };

    saveData("user", user);
    feedback.innerText = "Demo profile created. Only your name and email are saved locally; the password is discarded.";
    showAccountStatus(user);
    registerForm.reset();
  };
}

if (document.body.dataset.page === "signin") {
  setupSigninPage();
}

setupRevealEffects();
