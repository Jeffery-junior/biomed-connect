// Feature 1: mobile navigation menu toggle
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

// Display the current year in each page footer
const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Feature 2: client-side form validation
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value;
    const message = document.querySelector("#message").value.trim();

    const errors = {
      name: name.length >= 2 ? "" : "Please enter at least 2 characters.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email address.",
      subject: subject ? "" : "Please choose a subject.",
      message: message.length >= 10 ? "" : "Your message must be at least 10 characters."
    };

    Object.entries(errors).forEach(([field, error]) => {
      document.querySelector(`#${field}-error`).textContent = error;
    });

    const status = document.querySelector("#form-status");
    const isValid = Object.values(errors).every((error) => error === "");

    if (isValid) {
      status.textContent = "Thank you! The form is valid. This demo does not send messages to a server.";
      status.className = "form-status success";
      contactForm.reset();
    } else {
      status.textContent = "Please correct the highlighted fields and try again.";
      status.className = "form-status failure";
    }
  });
}
