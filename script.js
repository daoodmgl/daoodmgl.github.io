/* ================================================
   YOUR CONTACT LINKS — EDIT ONLY THE TEXT BETWEEN QUOTES.
   Example: email: "hello@yourdomain.com",
   Leave a value empty ("") to hide that button.
   ================================================ */
const PROFILE = {
  email: "",         // Example: "hello@yourdomain.com"
  linkedin: "",      // Example: "https://www.linkedin.com/in/your-profile/"
  github: "",        // Example: "https://github.com/your-username"
  resume: ""         // Example: "resume.pdf" (put the PDF in this folder)
};

// Update the year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Set up contact buttons only when you've provided a real link above.
let visibleContactButtons = 0;
for (const [type, value] of Object.entries(PROFILE)) {
  const link = document.querySelector(`[data-contact="${type}"]`);
  if (!link || !value.trim()) continue;

  // The email button needs a mailto: link; other buttons need web/file URLs.
  if (type === "email") {
    link.href = `mailto:${value.trim()}`;
  } else {
    link.href = value.trim();
  }
  link.hidden = false;
  visibleContactButtons++;
}

// Hide the placeholder note when you've added at least one contact method.
if (visibleContactButtons > 0) {
  document.getElementById("contact-note")?.setAttribute("hidden", "");
}

// Mobile menu: open/close the list of navigation links.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-nav");

function closeMenu() {
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Press Escape to close the mobile navigation when it is open.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
