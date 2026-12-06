// ==========================================================================
// nav.js
// Behavior of the navigation bar (the HTML is built by components.js):
//   1. highlight the link of the page you are on
//   2. open and close the menu on phones (hamburger button)
// This file must load AFTER components.js, because it needs the navbar to exist.
// ==========================================================================

// ---------- 1. Highlight the current page ----------
function highlightCurrentPage() {
  // Each page says which page it is: <body data-page="about">
  const currentPage = document.body.dataset.page;

  document.querySelectorAll(".navbar__link").forEach((link) => {
    if (link.dataset.page === currentPage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page"); // tells screen readers too
    }
  });
}

// ---------- 2. Mobile menu ----------
function setupMobileMenu() {
  const toggle = document.querySelector(".navbar__toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  function setMenuOpen(isOpen) {
    menu.classList.toggle("is-open", isOpen);
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  // Click the hamburger: open if closed, close if open
  toggle.addEventListener("click", () => {
    setMenuOpen(!menu.classList.contains("is-open"));
  });

  // Click a link inside the menu: close it (useful for "Contact")
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  // Press Escape: close the menu
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });
}

// ---------- Run ----------
highlightCurrentPage();
setupMobileMenu();
