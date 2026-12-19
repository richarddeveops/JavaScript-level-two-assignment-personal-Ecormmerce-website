(() => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const protectedPages = ["index.html", "cart.html", "checkout.html"];
  const authPages = ["login.html", "signup.html", "signin.html"];
  const savedUser = localStorage.getItem("currentUser") || "{}";
  const currentUser = JSON.parse(savedUser);
  const isLoggedIn = currentUser && typeof currentUser === "object" && currentUser.email;

  if (protectedPages.includes(currentPage) && !isLoggedIn) {
    window.location.replace("login.html");
  }

  if (authPages.includes(currentPage) && isLoggedIn) {
    window.location.replace("index.html");
  }
})();
