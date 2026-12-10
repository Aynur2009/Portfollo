// ==========================================================================
// projects.js
// Turns PROJECT_SECTIONS (from js/data/projects-data.js) into sections
// with a heading and a grid of cards inside <div id="project-list"> on
// projects.html. Adds the mouse effects on the cards (rose spotlight +
// small 3D tilt) and plays a card's YouTube video when its ▶ is clicked.
// This file has no project content, only the logic to display it.
// ==========================================================================

// ---------- Small helpers: each builds one part of a card ----------

// "Project 1" pill on the image (only in numbered sections)
function createNumberHTML(number) {
  if (!number) return "";
  return `<span class="project-card__number">Project ${number}</span>`;
}

// Reads a normal YouTube link ("watch?v=ID&t=53s" or "youtu.be/ID").
// Gives back the video ID and the start time in seconds.
// "t" can be "53s", "53" or "1m30s".
function parseYouTubeLink(link) {
  const url = new URL(link);
  const id = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
  const time = url.searchParams.get("t") || "";
  const minutes = Number((time.match(/(\d+)m/) || [0, 0])[1]);
  const seconds = Number((time.match(/(\d+)s?$/) || [0, 0])[1]);
  return { id, start: minutes * 60 + seconds };
}

// Video projects: YouTube's thumbnail with a round ▶ button on top.
// The video itself is only loaded when the button is clicked (playVideo).
function createVideoThumbnailHTML(project) {
  const { id, start } = parseYouTubeLink(project.video);
  return `
    <img class="project-card__image" src="https://img.youtube.com/vi/${id}/hqdefault.jpg"
         alt="${project.imageAlt}" loading="lazy" decoding="async">
    <button class="project-card__play" type="button"
            data-video-id="${id}" data-start="${start}" data-title="${project.title}"
            aria-label="Play video: ${project.title}">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l11-6.5z"/></svg>
    </button>`;
}

// Photo, or a colored box with the project's first letter if there is none
function createImageHTML(project) {
  if (project.video) return createVideoThumbnailHTML(project);
  if (project.image) {
    return `<img class="project-card__image" src="${project.image}"
                 alt="${project.imageAlt}" loading="lazy" decoding="async">`;
  }
  const firstLetter = project.title.replace(/[^A-Za-z0-9]/g, "").charAt(0) || "?";
  return `<div class="project-card__image project-card__image--placeholder" aria-hidden="true">
            <span>${firstLetter}</span>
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
// number: 1, 2, 3 … in numbered sections, null otherwise.
function createProjectCard(project, number) {
  const context = project.context
    ? `<p class="project-card__context">${project.context}</p>`
    : "";
  const mediaClass = project.video ? " project-card__media--video" : "";

  return `
    <article class="project-card">
      <div class="project-card__inner">
        <div class="project-card__media${mediaClass}">
          ${createImageHTML(project)}
          ${createNumberHTML(number)}
        </div>
        <div class="project-card__body">
          ${context}
          <h3 class="project-card__title">${project.title}</h3>
          <p class="project-card__description">${project.description}</p>
          ${createTagsHTML(project.tags)}
          ${createLinksHTML(project.links)}
        </div>
        <span class="project-card__spotlight" aria-hidden="true"></span>
      </div>
    </article>`;
}

// ---------- One section: small label, heading, grid of cards ----------
// data-reveal / data-reveal-stagger: js/motion.js fades them in while scrolling
function createProjectSection(section) {
  const label = section.label ? ` · ${section.label}` : "";
  const cards = section.projects
    .map((project, index) => createProjectCard(project, section.numbered ? index + 1 : null))
    .join("");
  // Three cards in a row on wide screens when the section has three projects
  const gridClass = section.projects.length === 3 ? " project-grid--three" : "";

  return `
    <section class="project-section" aria-labelledby="${section.id}-title">
      <header class="project-section__header" data-reveal>
        <p class="label">${section.number}${label}</p>
        <h2 id="${section.id}-title">${section.title}</h2>
      </header>
      <div class="project-grid${gridClass}" data-reveal-stagger>${cards}</div>
    </section>`;
}

// ---------- Put all sections on the page ----------
function renderProjects() {
  const container = document.getElementById("project-list");
  if (!container) return; // not on the projects page

  // PROJECT_SECTIONS comes from projects-data.js. If that file failed to load, show a message.
  if (typeof PROJECT_SECTIONS === "undefined" || PROJECT_SECTIONS.length === 0) {
    container.innerHTML = `<p class="project-grid__empty">Projects are coming soon.</p>`;
    return;
  }

  container.innerHTML = PROJECT_SECTIONS.map(createProjectSection).join("");
}

// ---------- Play a video on its card ----------
// The ▶ button is swapped for YouTube's player (16:9) with autoplay on.
// youtube-nocookie.com: YouTube's privacy mode, no tracking cookies.
// The thumbnail + ▶ of each playing card, to put back when another video starts
const videoThumbnails = new Map();

function stopOtherVideos() {
  videoThumbnails.forEach((thumbnailHTML, media) => {
    media.classList.remove("is-playing");
    media.innerHTML = thumbnailHTML;   // removing the player also stops the sound
  });
  videoThumbnails.clear();
}

function playVideo(button) {
  const media = button.closest(".project-card__media");
  const { videoId, start, title } = button.dataset;
  const params = `autoplay=1&rel=0${Number(start) ? `&start=${start}` : ""}`;

  stopOtherVideos();                   // only one video plays at a time
  videoThumbnails.set(media, media.innerHTML);
  media.classList.add("is-playing");
  media.innerHTML = `
    <iframe src="https://www.youtube-nocookie.com/embed/${videoId}?${params}"
            title="Video: ${title}"
            allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  media.querySelector("iframe").focus(); // keyboard users land on the player
}

function initVideoButtons() {
  const container = document.getElementById("project-list");
  if (!container) return;
  // One listener for all ▶ buttons ("event delegation")
  container.addEventListener("click", (event) => {
    const button = event.target.closest(".project-card__play");
    if (button) playVideo(button);
  });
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

      // While a video plays on this card, the card stays flat (easier to watch)
      if (card.querySelector(".is-playing")) {
        resetTilt();
      } else if (allowTilt) {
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

    // Inside a playing video the page gets no mouse events, so the card
    // would stay tilted: flatten it when the mouse moves onto the player
    const media = card.querySelector(".project-card__media");
    media.addEventListener("pointerenter", () => {
      if (media.classList.contains("is-playing")) resetTilt();
    });
  });
}

renderProjects();
initVideoButtons();
initCardEffects();
