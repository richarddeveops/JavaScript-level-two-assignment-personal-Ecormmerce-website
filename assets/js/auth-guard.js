/* Early VOLT MARKET route check.
   This is a classroom demo only, not secure server-side authorization. */
(function () {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const authPages = ["login.html", "signup.html", "signin.html"];
  let currentUser = "";

  try {
    currentUser = JSON.parse(localStorage.getItem("currentUser")) || "";
  } catch (error) {
    currentUser = "";
  }

  const isLoggedIn = currentUser && typeof currentUser === "object" && currentUser.email;
  const parameters = new URLSearchParams(window.location.search);
  let nextPage = parameters.get("next") || "index.html";

  try {
    const destination = new URL(nextPage, window.location.origin);
    const destinationPage = destination.pathname.split("/").pop();

    if (
      destination.origin !== window.location.origin ||
      authPages.indexOf(destinationPage) !== -1
    ) {
      nextPage = "index.html";
    } else {
      nextPage = destination.pathname + destination.search + destination.hash;
    }
  } catch (error) {
    nextPage = "index.html";
  }

  if (authPages.indexOf(currentPage) === -1 && !isLoggedIn) {
    const currentDestination = window.location.pathname + window.location.search + window.location.hash;
    window.location.replace("login.html?next=" + encodeURIComponent(currentDestination));
  }

  if ((currentPage === "login.html" || currentPage === "signup.html") && isLoggedIn) {
    window.location.replace(nextPage);
  }
})();