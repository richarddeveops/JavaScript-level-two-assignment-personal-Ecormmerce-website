function previewMessage() {
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const subject = document.getElementById("contact-subject").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  const feedback = document.getElementById("contact-feedback");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    feedback.innerText = "Please complete every field before previewing your message.";
  } else if (!emailPattern.test(email)) {
    feedback.innerText = "Enter a valid email address.";
  } else {
    feedback.innerText = "Message preview ready for " + name + ". Subject: " + subject + ". This demo does not send or store messages.";
  }
}

function setupContactPage() {
  const previewButton = document.getElementById("contact-preview");

  if (previewButton) {
    previewButton.onclick = previewMessage;
  }

  setupRevealEffects();
}

if (document.body.dataset.page === "contact") {
  setupContactPage();
}