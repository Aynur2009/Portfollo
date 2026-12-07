// ==========================================================================
// theme.js
// Light / dark theme, switched by the NOT gate logo in the navbar:
// NOT(light) = dark, NOT(dark) = light.
//
// This file is loaded in <head> (not at the end of <body>), so the saved
// theme is applied BEFORE the page is drawn. Otherwise a dark-theme visitor
// would see a white flash on every page load.
// ==========================================================================

const THEME_STORAGE_KEY = "theme";
const themeRoot = document.documentElement;

// ---------- 1. Pick the starting theme ----------
// The visitor's last choice wins; if there is none, follow their system setting.
function getStartingTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch (error) {
    // localStorage can be blocked (private mode): just use the system setting
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  themeRoot.dataset.theme = theme; // <html data-theme="dark">: base.css swaps the colors
}

applyTheme(getStartingTheme());

// ---------- 2. The NOT gate button ----------
function updateToggleButton(button) {
  const isDark = themeRoot.dataset.theme === "dark";
  button.setAttribute("aria-pressed", String(isDark));
  button.setAttribute("title", isDark ? "NOT(dark) = light" : "NOT(light) = dark");
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // not saved, but the switch still works for this page
  }
}

// Switch theme with a circle that grows out of the NOT gate.
// Uses the browser's View Transitions; older browsers simply switch instantly.
function toggleTheme(button) {
  const nextTheme = themeRoot.dataset.theme === "dark" ? "light" : "dark";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const switchNow = () => {
    applyTheme(nextTheme);
    updateToggleButton(button);
  };

  saveTheme(nextTheme);

  if (!document.startViewTransition || reduceMotion) {
    switchNow();
    return;
  }

  // Center of the circle = center of the button; radius = distance to the farthest corner
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  themeRoot.classList.add("is-theme-switching"); // lets animations.css target only this transition
  const transition = document.startViewTransition(switchNow);

  transition.ready.then(() => {
    themeRoot.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.6, 0.05, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
  transition.finished.finally(() => themeRoot.classList.remove("is-theme-switching"));
}

// The button is created by components.js at the end of <body>,
// so wait until the whole page has been read before connecting it.
document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".theme-toggle");
  if (!button) return;
  updateToggleButton(button);
  button.addEventListener("click", () => toggleTheme(button));
});
