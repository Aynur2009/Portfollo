// ==========================================================================
// game.js
// Memory match on game.html: 16 cards (8 pairs from js/data/game-cards.js).
// Click "Start game", turn over two cards at a time and find all pairs.
//
// All names here start with "memory" or "game", because every classic
// script shares one global scope (motion.js already has its own names).
// ==========================================================================

const MEMORY_WRONG_DELAY = 1000;          // ms the wrong pair stays visible
const MEMORY_BEST_KEY = "memory-best";    // localStorage key for the best result

// Everything the game needs to remember while you play
const memoryState = {
  round: 0,           // counts games, so timers from an old game are ignored
  started: false,     // true after "Start game"
  firstCard: null,    // first card turned over in this move
  locked: false,      // true while a wrong pair is shown (no clicking)
  moves: 0,           // one move = two cards turned over
  pairsFound: 0,
  seconds: 0,
  timerId: null,
};

// Elements on the page (looked up once)
const gameElements = {
  board: document.getElementById("game-board"),
  time: document.getElementById("game-time"),
  moves: document.getElementById("game-moves"),
  pairs: document.getElementById("game-pairs"),
  total: document.getElementById("game-total"),
  progress: document.querySelector(".game__progress"),
  start: document.getElementById("game-start"),
  best: document.getElementById("game-best"),
  win: document.getElementById("game-win"),
  winText: document.getElementById("game-win-text"),
  stars: document.getElementById("game-stars"),
  again: document.getElementById("game-again"),
  status: document.getElementById("game-status"),
};

// ---------- Small helpers ----------

// Fisher–Yates shuffle: every order of the cards is equally likely
function memoryShuffle(list) {
  const cards = [...list];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

// 75 seconds → "1:15"
function memoryFormatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// Stars from the number of moves: 8 moves is the perfect game
function memoryStars(moves) {
  if (moves <= 12) return 3;
  if (moves <= 18) return 2;
  return 1;
}

// Message for screen readers (read out by the role="status" element)
function memoryAnnounce(message) {
  gameElements.status.textContent = message;
}

// ---------- Drawing the board ----------

function createMemoryCardHTML(card, index) {
  return `
    <li>
      <button class="memory-card" type="button" data-id="${card.id}"
              data-label="${card.label}" style="--deal-index: ${index}"
              aria-label="Card ${index + 1}, face down">
        <span class="memory-card__inner">
          <span class="memory-card__face memory-card__face--back" aria-hidden="true"></span>
          <span class="memory-card__face memory-card__face--front" aria-hidden="true">
            <span class="memory-card__symbol">${card.symbol}</span>
            <span class="memory-card__label">${card.label}</span>
          </span>
        </span>
      </button>
    </li>`;
}

// Two of every card, shuffled (or in order before the first game)
function renderMemoryBoard(shuffle) {
  const deck = [...MEMORY_CARDS, ...MEMORY_CARDS];
  const cards = shuffle ? memoryShuffle(deck) : deck;
  gameElements.board.innerHTML = cards.map(createMemoryCardHTML).join("");
}

// ---------- Stats on the left ----------

function updateMemoryStats() {
  const total = MEMORY_CARDS.length;
  gameElements.time.textContent = memoryFormatTime(memoryState.seconds);
  gameElements.moves.textContent = memoryState.moves;
  gameElements.pairs.textContent = memoryState.pairsFound;
  gameElements.progress.style.setProperty("--progress", memoryState.pairsFound / total);
  gameElements.progress.setAttribute("aria-valuenow", memoryState.pairsFound);
}

function showMemoryBest() {
  const saved = JSON.parse(localStorage.getItem(MEMORY_BEST_KEY) || "null");
  gameElements.best.textContent = saved
    ? `Best: ${saved.moves} moves · ${memoryFormatTime(saved.seconds)}`
    : "Best: no result yet";
}

// Saves the result if it is better: fewer moves, or same moves but faster
function saveMemoryBest() {
  const saved = JSON.parse(localStorage.getItem(MEMORY_BEST_KEY) || "null");
  const result = { moves: memoryState.moves, seconds: memoryState.seconds };
  const isBetter = !saved
    || result.moves < saved.moves
    || (result.moves === saved.moves && result.seconds < saved.seconds);
  if (isBetter) localStorage.setItem(MEMORY_BEST_KEY, JSON.stringify(result));
  return isBetter;
}

// ---------- Timer ----------
// Starts with the first card you turn over, so reading the page is not counted

function startMemoryTimer() {
  if (memoryState.timerId) return;
  memoryState.timerId = setInterval(() => {
    memoryState.seconds++;
    updateMemoryStats();
  }, 1000);
}

function stopMemoryTimer() {
  clearInterval(memoryState.timerId);
  memoryState.timerId = null;
}

// ---------- Game flow ----------

function startMemoryGame() {
  stopMemoryTimer();
  memoryState.round++;
  Object.assign(memoryState, {
    started: true, firstCard: null, locked: false,
    moves: 0, pairsFound: 0, seconds: 0,
  });

  renderMemoryBoard(true);
  gameElements.board.classList.remove("is-waiting");
  gameElements.win.hidden = true;
  gameElements.start.innerHTML = 'Restart <span class="button__arrow" aria-hidden="true">→</span>';
  updateMemoryStats();
  memoryAnnounce("New game. The cards are shuffled.");
}

function turnMemoryCard(card, faceUp) {
  card.classList.toggle("is-flipped", faceUp);
  const position = [...gameElements.board.querySelectorAll(".memory-card")].indexOf(card) + 1;
  card.setAttribute("aria-label", faceUp
    ? `Card ${position}, ${card.dataset.label}`
    : `Card ${position}, face down`);
}

function handleMemoryClick(event) {
  const card = event.target.closest(".memory-card");
  if (!card || !memoryState.started || memoryState.locked) return;
  if (card.classList.contains("is-flipped") || card.classList.contains("is-matched")) return;

  startMemoryTimer();
  turnMemoryCard(card, true);

  // First card of this move: remember it and wait for the second one
  if (!memoryState.firstCard) {
    memoryState.firstCard = card;
    return;
  }

  // Second card: one move is finished
  const first = memoryState.firstCard;
  memoryState.firstCard = null;
  memoryState.moves++;

  if (first.dataset.id === card.dataset.id) {
    handleMemoryMatch(first, card);
  } else {
    handleMemoryMiss(first, card);
  }
  updateMemoryStats();
}

function handleMemoryMatch(first, second) {
  [first, second].forEach((card) => {
    card.classList.add("is-matched");
    card.setAttribute("aria-label", `${card.dataset.label}, pair found`);
    card.disabled = true;
  });
  memoryState.pairsFound++;

  if (memoryState.pairsFound === MEMORY_CARDS.length) {
    finishMemoryGame();
  } else {
    memoryAnnounce(`Match! ${first.dataset.label}.`);
  }
}

function handleMemoryMiss(first, second) {
  memoryState.locked = true;
  first.classList.add("is-wrong");
  second.classList.add("is-wrong");
  memoryAnnounce(`No match: ${first.dataset.label} and ${second.dataset.label}.`);

  const round = memoryState.round;
  setTimeout(() => {
    if (round !== memoryState.round) return; // a new game was started meanwhile
    [first, second].forEach((card) => {
      card.classList.remove("is-wrong");
      turnMemoryCard(card, false);
    });
    memoryState.locked = false;
  }, MEMORY_WRONG_DELAY);
}

function finishMemoryGame() {
  stopMemoryTimer();
  memoryState.started = false;

  const stars = memoryStars(memoryState.moves);
  const isNewBest = saveMemoryBest();
  showMemoryBest();

  const time = memoryFormatTime(memoryState.seconds);
  gameElements.stars.innerHTML = "★".repeat(stars)
    + `<span class="is-empty">${"★".repeat(3 - stars)}</span>`;
  gameElements.winText.textContent =
    `${memoryState.moves} moves in ${time}${isNewBest ? " · new best!" : ""}`;

  // Short pause so the last pair can turn over before the message appears
  const round = memoryState.round;
  setTimeout(() => {
    if (round !== memoryState.round) return; // a new game was started meanwhile
    gameElements.win.hidden = false;
    gameElements.again.focus();   // keyboard users can press Enter to play again
    memoryAnnounce(`You won with ${memoryState.moves} moves in ${time}. ${stars} of 3 stars.`);
  }, 800);
}

// ---------- Start ----------
function initMemoryGame() {
  if (!gameElements.board || typeof MEMORY_CARDS === "undefined") return;

  gameElements.total.textContent = MEMORY_CARDS.length;
  renderMemoryBoard(false);                      // face-down cards before the first game
  gameElements.board.classList.add("is-waiting");
  gameElements.board.querySelectorAll(".memory-card").forEach((card) => (card.disabled = true));
  showMemoryBest();

  gameElements.start.addEventListener("click", startMemoryGame);
  gameElements.again.addEventListener("click", startMemoryGame);
  gameElements.board.addEventListener("click", handleMemoryClick);
}

initMemoryGame();
