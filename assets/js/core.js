/* VOLT MARKET — shared helpers, browser storage and notifications. */
/*
  VOLT MARKET — Storefront JavaScript
  Built with beginner-friendly functions, variables, arrays, objects and DOM methods.
  This is a front-end demonstration. It does not process payments or contact a server.
*/

function getElement(id) {
  return document.getElementById(id);
}

function selectAll(selector) {
  return document.querySelectorAll(selector);
}

function formatMoney(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    var characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return characters[character];
  });
}

/* -------------------- NOTIFICATIONS -------------------- */

function showToast(message) {
  var toast = getElement("toast");

  if (!toast) {
    return;
  }

  toast.innerText = message;
  toast.className = "toast-message show";

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () {
    toast.className = "toast-message";
  }, 2200);
}

var toastTimer;
