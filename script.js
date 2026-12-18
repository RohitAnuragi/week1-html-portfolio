// Week 3: Interactive Features for Portfolio Page

document.addEventListener("DOMContentLoaded", () => {
  // Feature 1: Dark / Light Mode Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggleBtn) {
      themeToggleBtn.textContent = "Light Mode";
      themeToggleBtn.setAttribute("aria-pressed", "true");
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-mode");
      themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    });
  }

  // Feature 2: Contact Form Email Validation
  const contactForm = document.getElementById("contact-form");
  const emailInput = document.getElementById("email");
  const nameInput = document.getElementById("name");
  const messageInput = document.getElementById("message");
  const formFeedback = document.getElementById("form-feedback");

  function isValidEmail(emailValue) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailPattern.test(emailValue.trim());
  }

  if (contactForm && emailInput && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const emailVal = emailInput.value.trim();

      if (!emailVal) {
        formFeedback.textContent = "Error: Please enter your email address.";
        formFeedback.className = "form-feedback error";
        emailInput.focus();
        return;
      }

      if (!isValidEmail(emailVal)) {
        formFeedback.textContent = "Error: Please enter a valid email address (e.g., name@example.com).";
        formFeedback.className = "form-feedback error";
        emailInput.focus();
        return;
      }

      formFeedback.textContent = "Success: Your message has been validated and is ready to send.";
      formFeedback.className = "form-feedback success";

      if (nameInput) nameInput.value = "";
      emailInput.value = "";
      if (messageInput) messageInput.value = "";
    });
  }

  // Feature 3: Back to Top Button (appears on scroll)
  const backToTopBtn = document.getElementById("back-to-top");

  function toggleBackToTopVisibility() {
    if (!backToTopBtn) return;
    if (window.scrollY > 250) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", toggleBackToTopVisibility);
  toggleBackToTopVisibility();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
