// ==========================================================================
// game-cards.js
// The CONTENT of the memory game: the 8 symbols. Each one appears twice
// on the board. js/game.js does the shuffling and the game logic.
//
// Fields:
//   id      short unique name, used to check if two cards match
//   label   name shown under the symbol (and read by screen readers)
//   symbol  what is drawn on the card: a few characters of text,
//           or a small inline SVG icon (drawn with the text color)
// ==========================================================================

const MEMORY_CARDS = [
  { id: "html",   label: "HTML",       symbol: "&lt;/&gt;" },
  { id: "css",    label: "CSS",        symbol: "{ }" },
  { id: "js",     label: "JavaScript", symbol: "JS" },
  { id: "python", label: "Python",     symbol: "&gt;&gt;&gt;" },  // the Python prompt
  {
    id: "database",
    label: "Database",
    symbol: `
      <svg viewBox="0 0 24 24" focusable="false">
        <ellipse cx="12" cy="5.5" rx="7" ry="2.75"/>
        <path d="M5 5.5v13c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75v-13"/>
        <path d="M5 12c0 1.5 3.1 2.75 7 2.75s7-1.25 7-2.75"/>
      </svg>`,
  },
  {
    id: "robot",
    label: "Robotics",
    symbol: `
      <svg viewBox="0 0 24 24" focusable="false">
        <rect x="4.5" y="7.5" width="15" height="11" rx="3"/>
        <path d="M12 7.5V4"/>
        <circle cx="12" cy="3" r="1"/>
        <circle cx="9" cy="12.5" r="1.4"/>
        <circle cx="15" cy="12.5" r="1.4"/>
        <path d="M9.5 16h5M2.5 11.5v3M21.5 11.5v3"/>
      </svg>`,
  },
  {
    id: "git",
    label: "Git",
    symbol: `
      <svg viewBox="0 0 24 24" focusable="false">
        <circle cx="6" cy="5" r="2"/>
        <circle cx="6" cy="19" r="2"/>
        <circle cx="18" cy="8" r="2"/>
        <path d="M6 7v10M18 10c0 4-4 4-10.5 7"/>
      </svg>`,
  },
  {
    id: "not-gate",
    label: "Logic gate",
    // the same NOT gate as the logo in the navbar
    symbol: `
      <svg viewBox="0 0 40 24" focusable="false">
        <path d="M0 12h9M34 12h6"/>
        <path d="M9 3 L27 12 L9 21 Z"/>
        <circle cx="30.5" cy="12" r="3.25"/>
      </svg>`,
  },
];
