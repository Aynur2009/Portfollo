// ==========================================================================
// components.js
// Builds the navigation bar and the footer that appear on every page.
// They are written ONCE here, so a change (a new link, a new email)
// only has to be made in this file instead of in every HTML page.
// ==========================================================================

// ---------- 1. Site settings: edit these values ----------
const SITE_CONFIG = {
  name: "Aynur Mammadzade",
  shortName: "Aynur",            // shown next to the NOT gate logo in the navbar
  repoUrl: "https://github.com/Aynur2009/Portfollo",
  emails: [
    { label: "University", address: "amammadzada27813@ada.edu.az" },
    { label: "Personal", address: "aynurkin999@gmail.com" },
  ],
};

// Links in the navigation bar. "page" must match <body data-page="..."> on each page.
const NAV_LINKS = [
  { label: "Home", href: "index.html", page: "home" },
  { label: "About", href: "about.html", page: "about" },
  { label: "Projects", href: "projects.html", page: "projects" },
  { label: "Contact", href: "#contact", page: "contact" }, // jumps to the footer
];

// GitHub logo as inline SVG, so it needs no extra file or internet connection
const GITHUB_ICON = `
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
    0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52
    -.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2
    -3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82
    .64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08
    2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01
    1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
  </svg>`;

// NOT gate symbol: input wire, triangle (the gate), small circle (the "NOT"), output wire
const NOT_GATE_ICON = `
  <svg class="not-gate" viewBox="0 0 40 24" aria-hidden="true" focusable="false">
    <line class="not-gate__wire not-gate__wire--in" x1="0" y1="12" x2="9" y2="12"/>
    <path class="not-gate__body" d="M9 3 L27 12 L9 21 Z"/>
    <circle class="not-gate__bubble" cx="30.5" cy="12" r="3.25"/>
    <line class="not-gate__wire not-gate__wire--out" x1="34" y1="12" x2="40" y2="12"/>
  </svg>`;

// ---------- 2. Navigation bar ----------
function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return; // page has no header slot

  // Turn each link object into an <li> and join them into one string
  const linkItems = NAV_LINKS.map(
    (link) => `
      <li>
        <a class="navbar__link" href="${link.href}" data-page="${link.page}">${link.label}</a>
      </li>`
  ).join("");

  header.innerHTML = `
    <nav class="navbar container" aria-label="Main navigation">
      <div class="navbar__brand-group">
        <!-- The NOT gate I built, used as the logo. Clicking it inverts the theme (js/theme.js). -->
        <button class="theme-toggle" type="button" aria-label="Dark theme" aria-pressed="false">
          ${NOT_GATE_ICON}
        </button>
        <a class="navbar__brand" href="index.html">${SITE_CONFIG.shortName}</a>
      </div>

      <button class="navbar__toggle" type="button"
              aria-label="Open menu" aria-expanded="false" aria-controls="nav-menu">
        <span class="navbar__toggle-bar"></span>
        <span class="navbar__toggle-bar"></span>
        <span class="navbar__toggle-bar"></span>
      </button>

      <ul class="navbar__menu" id="nav-menu">
        <!-- The pill that slides behind the links (moved by js/nav.js) -->
        <li class="navbar__pill" aria-hidden="true"></li>
        ${linkItems}
        <li>
          <a class="navbar__github" href="${SITE_CONFIG.repoUrl}"
             target="_blank" rel="noopener" aria-label="Source code on GitHub" title="Source code on GitHub">
            ${GITHUB_ICON}
          </a>
        </li>
      </ul>
    </nav>`;
}

// ---------- 3. Footer ----------
function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const emailItems = SITE_CONFIG.emails.map(
    (email) => `
      <li class="footer__email">
        <span class="footer__label">${email.label}</span>
        <a href="mailto:${email.address}">${email.address}</a>
      </li>`
  ).join("");

  const year = new Date().getFullYear(); // updates itself every year

  footer.innerHTML = `
    <div class="footer container" id="contact">
      <div class="footer__top" data-reveal>
        <div class="footer__contact">
          <h2 class="footer__title">Get in touch</h2>
          <ul class="footer__emails">${emailItems}</ul>
        </div>

        <a class="footer__repo" href="${SITE_CONFIG.repoUrl}" target="_blank" rel="noopener">
          ${GITHUB_ICON}
          <span>View this site on GitHub</span>
        </a>
      </div>

      <p class="footer__bottom">&copy; ${year} ${SITE_CONFIG.name}. Built with HTML, CSS and JavaScript.</p>
    </div>`;
}

// ---------- 4. Run ----------
renderHeader();
renderFooter();
