// ==========================================================================
// projects.js
// Turns the PROJECTS list (from js/data/projects-data.js) into cards
// inside <section id="project-list"> on projects.html.
// This file has no project content, only the logic to display it.
// ==========================================================================

// ---------- Small helpers: each builds one part of a card ----------

// Screenshot, or a colored box with the project's first letter if there is none
function createImageHTML(project) {
  if (project.image) {
    return `<img class="project-card__image" src="${project.image}"
                 alt="${project.imageAlt}" loading="lazy">`;
  }
  const firstLetter = project.title.replace(/[^A-Za-z0-9]/g, "").charAt(0) || "?";
  return `<div class="project-card__image project-card__image--placeholder" aria-hidden="true">
            ${firstLetter}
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
function createProjectCard(project) {
  const context = project.context
    ? `<p class="project-card__context">${project.context}</p>`
    : "";

  return `
    <article class="project-card">
      ${createImageHTML(project)}
      <div class="project-card__body">
        ${context}
        <h2 class="project-card__title">${project.title}</h2>
        <p class="project-card__description">${project.description}</p>
        ${createTagsHTML(project.tags)}
        ${createLinksHTML(project.links)}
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

renderProjects();
