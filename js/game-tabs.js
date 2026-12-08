// ==========================================================================
// game-tabs.js
// The switcher at the top of game.html: shows one game at a time.
// Follows the usual "tabs" pattern, so screen readers announce it as tabs
// and the arrow keys move between them.
// ==========================================================================

function initGameTabs() {
  const tabs = [...document.querySelectorAll(".game-tabs__tab")];
  if (tabs.length === 0) return;

  // Shows the panel of one game and hides the others
  function selectGameTab(selected, { focus = false, updateUrl = false } = {}) {
    tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1; // only the selected tab is in the Tab order
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !isSelected;
    });
    if (focus) selected.focus();
    // #memory / #logic in the address bar, so a link can open the right game
    if (updateUrl) history.replaceState(null, "", `#${selected.dataset.game}`);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectGameTab(tab, { updateUrl: true }));

    // Left / right arrow keys move to the previous / next tab
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(index + step + tabs.length) % tabs.length];
      selectGameTab(next, { focus: true, updateUrl: true });
    });
  });

  // Opening game.html#logic starts on the Logic gate challenge
  const fromUrl = tabs.find((tab) => `#${tab.dataset.game}` === location.hash);
  if (fromUrl) selectGameTab(fromUrl);
}

initGameTabs();
