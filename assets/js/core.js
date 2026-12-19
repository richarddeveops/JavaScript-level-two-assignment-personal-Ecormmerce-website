let toastTimer = 0;

const saveData = (key, value) => {
  localStorage.setItem("volt-" + key, JSON.stringify(value));
};

const getData = (key, defaultValue) => {
  const savedData = localStorage.getItem("volt-" + key);

  if (savedData) {
    return JSON.parse(savedData);
  }

  return defaultValue;
};

const formatMoney = (amount) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
};

const escapeHTML = (value) => {
  const characters = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value).replace(/[&<>"']/g, (character) => {
    return characters[character];
  });
};

const showToast = (message) => {
  const toast = document.getElementById("toast");

  if (toast) {
    toast.innerHTML = message;
    toast.className = "toast-message show";
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.className = "toast-message";
    }, 2200);
  }
};
