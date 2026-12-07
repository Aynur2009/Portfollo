// ==========================================================================
// nav.js
// Behavior of the navigation bar (the HTML is built by components.js):
//   1. highlight the link of the page you are on
//   2. open and close the menu on phones (hamburger button)
//   3. slide the rose pill behind the hovered link (desktop)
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

// ---------- 3. Sliding pill ----------
// One rose pill sits behind the current page's link. When you hover (or tab
// to) another link, it slides over to it, and slides back when you leave.
// The movement itself is a CSS transition (components.css); this function
// only tells the pill where to go, using two CSS variables.
function setupSlidingPill() {
  const menu = document.getElementById("nav-menu");
  const pill = menu && menu.querySelector(".navbar__pill");
  if (!pill) return;

  const links = menu.querySelectorAll(".navbar__link");
  const activeLink = menu.querySelector(".navbar__link.is-active");

  function moveTo(link) {
    if (!link) {
      pill.classList.remove("is-visible");
      return;
    }
    pill.style.setProperty("--pill-x", `${link.offsetLeft}px`);
    pill.style.setProperty("--pill-width", `${link.offsetWidth}px`);
    pill.classList.add("is-visible");
  }

  links.forEach((link) => {
    link.addEventListener("mouseenter", () => moveTo(link));
    link.addEventListener("focus", () => moveTo(link)); // keyboard users too
  });
  menu.addEventListener("mouseleave", () => moveTo(activeLink));
  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget)) moveTo(activeLink);
  });

  // Place it without animation first, then turn the sliding on
  moveTo(activeLink);
  requestAnimationFrame(() => pill.classList.add("is-ready"));

  // Link positions change when fonts load or the window is resized
  window.addEventListener("resize", () => moveTo(activeLink));
  if (document.fonts) document.fonts.ready.then(() => moveTo(activeLink));
}

// ---------- Run ----------
highlightCurrentPage();
setupMobileMenu();
setupSlidingPill();
