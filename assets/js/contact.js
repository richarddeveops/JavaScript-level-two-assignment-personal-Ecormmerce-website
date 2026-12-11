/* -------------------- CONTACT PAGE -------------------- */

function setupContactPage() {
  var contactForm = getElement("contact-form");

  if (!contactForm) {
    return;
  }

  contactForm.onsubmit = function (event) {
    event.preventDefault();

    var name = getElement("contact-name").value.trim();
    var feedback = getElement("contact-feedback");

    feedback.innerText = "Preview ready for " + name + ". This demo does not send or store messages.";
    contactForm.reset();
  };
}

if (document.body.dataset.page === "contact") {
  setupContactPage();
}

setupRevealEffects();
