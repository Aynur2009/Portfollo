// ==========================================================================
// motion.js
// Scroll reveals: shows elements with a soft animation the first time they
// scroll into view. The animations themselves are in css/animations.css;
// this file only decides WHEN an element becomes visible.
//
// Load this file LAST on every page, so content created by other scripts
// (like the project cards) already exists when it runs.
// ==========================================================================

// true if the user turned on "reduce motion" in their system settings
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Time between items in a [data-reveal-stagger] group, in milliseconds
const STAGGER_STEP = 90;

let revealObserver = null;

// Give each child of a stagger group a growing delay: 0ms, 90ms, 180ms…
function applyStaggerDelays() {
  document.querySelectorAll("[data-reveal-stagger]").forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      child.style.setProperty("--reveal-delay", `${index * STAGGER_STEP}ms`);
    });
  });
}

// Called once per element, when it enters the screen
function handleIntersections(entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target); // animate only once, then stop watching
  });
}

// Start watching an element (also usable later for content added by other scripts)
function observeReveal(element) {
  if (revealObserver) {
    revealObserver.observe(element);
  } else {
    element.classList.add("is-visible");
  }
}

function initScrollReveal() {
  const targets = document.querySelectorAll("[data-reveal], [data-reveal-stagger] > *");

  // No animation wanted, or a very old browser: just show everything
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  // From here on, CSS hides [data-reveal] elements until they are revealed
  document.documentElement.classList.add("motion-ready");
  applyStaggerDelays();

  revealObserver = new IntersectionObserver(handleIntersections, {
    threshold: 0.15,                 // 15% of the element must be visible
    rootMargin: "0px 0px -8% 0px",   // …and a little above the bottom edge
  });

  targets.forEach(observeReveal);
}

// ---------- Pause looping animations off screen ----------
// Elements with [data-pause-offscreen] get the class "is-offscreen" while
// they are not visible; their CSS uses it to pause animations. SVG
// animations (like the robot dot) are paused with pauseAnimations().
function initOffscreenPause() {
  const sections = document.querySelectorAll("[data-pause-offscreen]");

  sections.forEach((section) => {
    const svgs = section.querySelectorAll("svg");

    // Reduced motion: stop SVG animations right away and never start them
    if (prefersReducedMotion) {
      svgs.forEach((svg) => svg.pauseAnimations && svg.pauseAnimations());
      return;
    }
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      section.classList.toggle("is-offscreen", !visible);
      svgs.forEach((svg) => {
        if (!svg.pauseAnimations) return;
        visible ? svg.unpauseAnimations() : svg.pauseAnimations();
      });
    });
    observer.observe(section);
  });
}

initScrollReveal();
initOffscreenPause();
