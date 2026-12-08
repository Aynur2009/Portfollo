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
  linkedinUrl: "https://www.linkedin.com/in/aynur-mammadzade/",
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
  { label: "Game", href: "game.html", page: "game" },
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

// LinkedIn logo ("in" in a rounded square), same size grid as the GitHub logo
const LINKEDIN_ICON = `
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path fill-rule="evenodd" d="M1.2 0h13.6C15.46 0 16 .54 16 1.2v13.6c0 .66-.54 1.2-1.2 1.2H1.2C.54 16 0 15.46 0 14.8V1.2C0 .54.54 0 1.2 0zM2.4 6.1v7.4h2.45V6.1H2.4zm1.23-3.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM6.6 6.1v7.4h2.45V9.6c0-1.02.4-1.7 1.3-1.7.85 0 1.15.7 1.15 1.7v3.9h2.45V9.15c0-2.1-1.1-3.2-2.75-3.2-1.2 0-1.85.6-2.15 1.15V6.1H6.6z"/>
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
        <li class="navbar__socials">
          <a class="navbar__github" href="${SITE_CONFIG.repoUrl}"
             target="_blank" rel="noopener" aria-label="Source code on GitHub" title="Source code on GitHub">
            ${GITHUB_ICON}
          </a>
          <a class="navbar__linkedin" href="${SITE_CONFIG.linkedinUrl}"
             target="_blank" rel="noopener" aria-label="LinkedIn profile (opens in a new tab)" title="LinkedIn">
            ${LINKEDIN_ICON}
          </a>
        </li>
      </ul>
    </nav>`;
}

// Small icons for the copy button: two sheets of paper, and a check mark
const COPY_ICON = `
  <svg class="footer__copy-icon footer__copy-icon--copy" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect x="9" y="9" width="11" height="11" rx="2"/>
    <path d="M5 15V6a2 2 0 0 1 2-2h8"/>
  </svg>
  <svg class="footer__copy-icon footer__copy-icon--check" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M5 12.5l4.5 4.5L19 7.5"/>
  </svg>`;

// ---------- 3. Footer ----------
// Compact: "Let's talk" on the left, the emails (with copy buttons) on the
// right, and a thin bottom line with copyright, GitHub and "Back to top".
function createEmailRow(email) {
  return `
    <li class="footer__email">
      <span class="footer__label">${email.label}</span>
      <a class="footer__email-link" href="mailto:${email.address}">${email.address}</a>
      <button class="footer__copy" type="button" data-copy="${email.address}"
              aria-label="Copy ${email.label.toLowerCase()} email address" title="Copy">
        ${COPY_ICON}
      </button>
    </li>`;
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const emailItems = SITE_CONFIG.emails.map(createEmailRow).join("");
  const year = new Date().getFullYear(); // updates itself every year

  footer.innerHTML = `
    <div class="footer container" id="contact">
      <div class="footer__main" data-reveal>
        <div class="footer__intro">
          <p class="label footer__number" aria-hidden="true">04 — contact</p>
          <h2 class="footer__title">Let's <em>talk</em></h2>
        </div>

        <ul class="footer__emails">
          ${emailItems}
          <li class="footer__email">
            <span class="footer__label">LinkedIn</span>
            <a class="footer__email-link" href="${SITE_CONFIG.linkedinUrl}" target="_blank" rel="noopener"
               aria-label="LinkedIn profile: aynur-mammadzade (opens in a new tab)">linkedin.com/in/aynur-mammadzade</a>
          </li>
        </ul>
      </div>

      <div class="footer__bottom">
        <p>&copy; ${year} ${SITE_CONFIG.name}. Built with HTML, CSS and JavaScript.</p>
        <div class="footer__links">
          <a class="footer__repo" href="${SITE_CONFIG.repoUrl}" target="_blank" rel="noopener">
            ${GITHUB_ICON}
            <span>View this site on GitHub</span>
          </a>
          <a class="footer__top-link" href="#">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </div>

    <!-- Small message at the bottom of the screen ("Copied!").
         role="status": screen readers read it out when its text changes. -->
    <p class="toast" role="status" aria-live="polite"></p>`;

  footer.addEventListener("click", handleCopyClick);
}

// ---------- 4. Copy email button ----------
let toastTimer = null;

// Shows the message at the bottom of the screen for about 2 seconds
function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

// Copies text to the clipboard. The modern way works on https:// and
// localhost; the older way is a backup when the modern one is missing
// or blocked (for example for a file opened from disk, or inside some apps).
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      // Blocked by the browser: try the older way below
    }
  }
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand("copy");
  helper.remove();
  if (!copied) throw new Error("Copy was blocked");
}

// One listener on the whole footer: finds out if a copy button was clicked
async function handleCopyClick(event) {
  const button = event.target.closest("[data-copy]");
  if (!button) return;

  const address = button.dataset.copy;

  try {
    await copyText(address);
    button.classList.add("is-copied"); // the icon turns into a check mark
    showToast(`Copied! ${address}`);
    setTimeout(() => button.classList.remove("is-copied"), 2000);
  } catch (error) {
    showToast("Could not copy. Please select the email and copy it by hand.");
  }
}

// ---------- 5. Run ----------
renderHeader();
renderFooter();
