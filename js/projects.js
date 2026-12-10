// ==========================================================================
// projects.js
// Turns the PROJECTS list (from js/data/projects-data.js) into cards
// inside <section id="project-list"> on projects.html, and adds the
// mouse effects on the cards (rose spotlight + small 3D tilt).
// This file has no project content, only the logic to display it.
// ==========================================================================

// ---------- Small helpers: each builds one part of a card ----------

// "01 / 04": the card's place in the list, shown on the photo
function createNumberHTML(index, total) {
  const pad = (n) => String(n).padStart(2, "0");
  return `<span class="project-card__number" aria-hidden="true">${pad(index + 1)} / ${pad(total)}</span>`;
}

// Photo, or a colored box with the project's first letter if there is none
function createImageHTML(project) {
  if (project.image) {
    return `<img class="project-card__image" src="${project.image}"
                 alt="${project.imageAlt}" loading="lazy" decoding="async">`;
  }
  const firstLetter = project.title.replace(/[^A-Za-z0-9]/g, "").charAt(0) || "?";
  return `<div class="project-card__image project-card__image--placeholder" aria-hidden="true">
            <span>${firstLetter}</span>
          </div>`;
}

// YouTube video: turns a normal link ("watch?v=ID&t=53s") into an embedded player.
// URL reads the link for us; "t" (start time) can be "53s", "53" or "1m30s".
function createVideoHTML(project) {
  if (!project.video) return "";
  const url = new URL(project.video);
  const id = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
  if (!id) return "";

  const time = url.searchParams.get("t") || "";
  const minutes = Number((time.match(/(\d+)m/) || [0, 0])[1]);
  const seconds = Number((time.match(/(\d+)s?$/) || [0, 0])[1]);
  const start = minutes * 60 + seconds;

  // youtube-nocookie.com: YouTube's privacy mode, no tracking cookies until you press play
  const src = `https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ""}`;
  return `
    <div class="project-card__video">
      <iframe src="${src}" title="Video: ${project.title}" loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>`;
}

// List of tools used, shown as small tags
function createTagsHTML(tags) {
  if (!tags || tags.length === 0) return "";
  const items = tags.map((tag) => `<li class="project-card__tag">${tag}</li>`).join("");
  return `<ul class="project-card__tags" aria-label="Tools used">${items}</ul>`;
}

// "Code" and "Live demo" links, only the ones that have a URL
function createLinksHTML(links) {
  if (!links) return "";
  let html = "";
  if (links.codeUrl) {
    html += `<a href="${links.codeUrl}" target="_blank" rel="noopener">Code &rarr;</a>`;
  }
  if (links.demoUrl) {
    html += `<a href="${links.demoUrl}" target="_blank" rel="noopener">Live demo &rarr;</a>`;
  }
  return html ? `<div class="project-card__links">${html}</div>` : "";
}

// ---------- One full card ----------
// Two layers: the <article> is what scrolls into view (motion.js),
// the inner <div> is what tilts under the mouse (see initCardEffects).
// .map() gives each card its index and the whole list, used for the number.
function createProjectCard(project, index, allProjects) {
  const context = project.context
    ? `<p class="project-card__context">${project.context}</p>`
    : "";

  return `
    <article class="project-card">
      <div class="project-card__inner">
        <div class="project-card__media">
          ${createImageHTML(project)}
          ${createNumberHTML(index, allProjects.length)}
        </div>
        <div class="project-card__body">
          ${context}
          <h2 class="project-card__title">${project.title}</h2>
          <p class="project-card__description">${project.description}</p>
          ${createVideoHTML(project)}
          ${createTagsHTML(project.tags)}
          ${createLinksHTML(project.links)}
        </div>
        <span class="project-card__spotlight" aria-hidden="true"></span>
      </div>
    </article>`;
}

// ---------- Put all cards on the page ----------
function renderProjects() {
  const container = document.getElementById("project-list");
  if (!container) return; // not on the projects page

  // PROJECTS comes from projects-data.js. If that file failed to load, show a message.
  if (typeof PROJECTS === "undefined" || PROJECTS.length === 0) {
    container.innerHTML = `<p class="project-grid__empty">Projects are coming soon.</p>`;
    return;
  }

  container.innerHTML = PROJECTS.map(createProjectCard).join("");
}

// ---------- Mouse effects: spotlight + 3D tilt ----------
// Only for a real mouse (phones have no hover). The spotlight follows the
// pointer through two CSS variables (--spot-x, --spot-y); the tilt sets
// --tilt-x / --tilt-y, which css/pages/projects.css turns into rotations.
// With "reduce motion" on, the card does not tilt, but the spotlight stays.
const CARD_MAX_TILT = 5; // degrees, same as the concept board

function initCardEffects() {
  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!hasMouse) return;
  const allowTilt = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".project-card__inner").forEach((card) => {
    let frameRequested = false;
    let lastEvent = null;

    // Mouse events can fire many times per frame: only the latest is used
    function update() {
      frameRequested = false;
      const rect = card.getBoundingClientRect();
      const x = lastEvent.clientX - rect.left; // position inside the card, in px
      const y = lastEvent.clientY - rect.top;

      card.style.setProperty("--spot-x", `${x}px`);
      card.style.setProperty("--spot-y", `${y}px`);

      if (allowTilt) {
        // -0.5 … 0.5 from one edge to the other, times the max angle
        const tiltY = (x / rect.width - 0.5) * CARD_MAX_TILT;
        const tiltX = (y / rect.height - 0.5) * -CARD_MAX_TILT;
        card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      }
    }

    card.addEventListener("pointermove", (event) => {
      lastEvent = event;
      if (!frameRequested) {
        frameRequested = true;
        requestAnimationFrame(update);
      }
    });

    // Back to flat when the mouse leaves
    function resetTilt() {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    }
    card.addEventListener("pointerleave", resetTilt);

    // Inside a video the page gets no mouse events, so the card would stay
    // tilted: flatten it while the mouse is over the player
    const video = card.querySelector(".project-card__video");
    if (video) video.addEventListener("pointerenter", resetTilt);
  });
}

renderProjects();
initCardEffects();
