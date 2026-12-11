let toastTimer = 0;

function saveData(key, value) {
  localStorage.setItem("volt-" + key, JSON.stringify(value));
}

function getData(key, defaultValue) {
  const savedData = localStorage.getItem("volt-" + key);

  if (savedData) {
    try {
      return JSON.parse(savedData);
    } catch (error) {
      return defaultValue;
    }
  } else {
    return defaultValue;
  }
}

function formatMoney(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

function escapeHTML(value) {
  const characters = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value).replace(/[&<>"']/g, function (character) {
    return characters[character];
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");

  if (toast) {
    toast.innerText = message;
    toast.className = "toast-message show";

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.className = "toast-message";
    }, 2200);
  }
}