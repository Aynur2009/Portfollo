// ==========================================================================
// logic-game.js
// Logic gate challenge on game.html. Uses LOGIC_GATES, LOGIC_LEVELS and
// LOGIC_QUESTIONS_PER_ROUND from js/data/logic-gates.js.
//
// A round = 10 questions. Each question shows a small circuit drawn as SVG:
// inputs on the left, one gate (or two gates on Hard), "?" on the right.
// The player chooses 0 or 1 and gets feedback with the gate's rule.
//
// All names here start with "logic", because every classic script shares
// one global scope with the other files on the page.
// ==========================================================================

// ---------- 1. Gate symbols ----------
// Each shape is drawn around (0, 0), about 60 wide and 50 high.
//   body    the main outline        extra   XOR's second curve
//   bubble  x of the small "NOT" circle on the output
//   outX    where the output wire starts
//   labelX  where the gate name is written inside the symbol
const LOGIC_AND_BODY = "M-30 -25 H0 A25 25 0 0 1 0 25 H-30 Z";
const LOGIC_OR_BODY = "M-30 -25 Q-16 0 -30 25 Q6 25 26 0 Q6 -25 -30 -25 Z";

const LOGIC_SHAPES = {
  AND:  { body: LOGIC_AND_BODY, outX: 25, labelX: -4 },
  OR:   { body: LOGIC_OR_BODY, outX: 26, labelX: 0 },
  NOT:  { body: "M-26 -22 L18 0 L-26 22 Z", bubble: 23, outX: 28, labelX: -11 },
  NAND: { body: LOGIC_AND_BODY, bubble: 30, outX: 35, labelX: -4 },
  NOR:  { body: LOGIC_OR_BODY, bubble: 31, outX: 36, labelX: 0 },
  XOR:  {
    body: "M-24 -25 Q-10 0 -24 25 Q12 25 32 0 Q12 -25 -24 -25 Z",
    extra: "M-32 -25 Q-18 0 -32 25",
    outX: 32,
    labelX: 5,
  },
};

// One gate symbol, moved to (x, y)
function logicGateSVG(type, x, y, withLabel = true) {
  const shape = LOGIC_SHAPES[type];
  return `
    <g transform="translate(${x} ${y})">
      <path class="gate__body" d="${shape.body}"/>
      ${shape.extra ? `<path class="gate__extra" d="${shape.extra}"/>` : ""}
      ${shape.bubble ? `<circle class="gate__bubble" cx="${shape.bubble}" cy="0" r="5"/>` : ""}
      ${withLabel ? `<text class="gate__label" x="${shape.labelX}" y="4">${type}</text>` : ""}
    </g>`;
}

// A wire. value 1 = rose with a flowing signal, 0 = grey, null = not known yet (dotted)
function logicWire(path, value) {
  const state = value === null ? "unknown" : value ? "on" : "off";
  const pulse = value === 1 ? `<path class="wire-pulse" d="${path}"/>` : "";
  return `<path class="wire wire--${state}" d="${path}"/>${pulse}`;
}

// Input box: the letter on the left, the value inside (rose when it is 1)
function logicInputNode(name, value, cx, cy) {
  return `
    <g class="node${value ? " is-on" : ""}" transform="translate(${cx} ${cy})">
      <text class="node__name" x="-26" y="5" text-anchor="end">${name}</text>
      <rect class="node__box" x="-18" y="-18" width="36" height="36" rx="8"/>
      <text class="node__value" y="6">${value}</text>
    </g>`;
}

// Output circle: "?" until the player answers, then the real value
function logicOutputNode(value, cx, cy, revealed) {
  const state = revealed ? `is-revealed${value ? " is-on" : ""}` : "is-unknown";
  return `
    <g class="node node--output ${state}" transform="translate(${cx} ${cy})">
      <circle class="node__box" r="20"/>
      <text class="node__value" y="6">${revealed ? value : "?"}</text>
      <text class="node__name" y="-28" text-anchor="middle">OUT</text>
    </g>`;
}

// Small icon of a gate (level cards)
function logicGateIcon(type) {
  const shape = LOGIC_SHAPES[type];
  const inputWires = LOGIC_GATES[type].inputs === 2 ? "M-44 -12 H-10 M-44 12 H-10" : "M-44 0 H-10";
  return `
    <svg class="logic-icon" viewBox="-46 -28 96 56" aria-hidden="true" focusable="false">
      <path class="wire wire--off" d="${inputWires}"/>
      <path class="wire wire--on" d="M${shape.outX} 0 H50"/>
      ${logicGateSVG(type, 0, 0, false)}
    </svg>`;
}

// ---------- 2. Circuit diagrams ----------

// Text for screen readers, describing the same circuit as the drawing
function logicCircuitLabel(question, revealed) {
  const [a, b, c] = question.inputs;
  let text;
  if (question.chained) {
    text = `Inputs A = ${a} and B = ${b} go into ${question.gate1}. `
      + `Its output and input C = ${c} go into ${question.gate2}.`;
  } else if (question.inputs.length === 1) {
    text = `NOT gate with input A = ${a}.`;
  } else {
    text = `${question.gate} gate with inputs A = ${a} and B = ${b}.`;
  }
  return revealed ? `${text} The output is ${question.answer}.` : text;
}

// One gate: inputs at x 60, gate at x 210, output at x 342
function buildSingleCircuit(question, revealed) {
  const gx = 210;
  const gy = 90;
  const shape = LOGIC_SHAPES[question.gate];
  const [a, b] = question.inputs;
  let wires = "";
  let nodes = "";

  if (question.inputs.length === 1) {
    wires += logicWire(`M78 90 H${gx - 10}`, a);
    nodes += logicInputNode("A", a, 60, 90);
  } else {
    // Circuit-style wires: right, down/up, right
    wires += logicWire(`M78 55 H130 V78 H${gx - 10}`, a);
    wires += logicWire(`M78 125 H130 V102 H${gx - 10}`, b);
    nodes += logicInputNode("A", a, 60, 55) + logicInputNode("B", b, 60, 125);
  }
  wires += logicWire(`M${gx + shape.outX} ${gy} H322`, revealed ? question.answer : null);

  return `
    <svg viewBox="0 0 380 180" role="img" aria-label="${logicCircuitLabel(question, revealed)}">
      ${wires}
      ${logicGateSVG(question.gate, gx, gy)}
      ${nodes}
      ${logicOutputNode(question.answer, 342, gy, revealed)}
    </svg>`;
}

// Two gates (Hard): A and B into gate 1, its output and C into gate 2
function buildChainedCircuit(question, revealed) {
  const [a, b, c] = question.inputs;
  const out1 = LOGIC_SHAPES[question.gate1].outX;
  const out2 = LOGIC_SHAPES[question.gate2].outX;
  const midValue = revealed ? question.mid : null;

  const wires = logicWire("M78 45 H120 V63 H180", a)
    + logicWire("M78 105 H120 V87 H180", b)
    + logicWire(`M${190 + out1} 75 H290 V108 H350`, midValue)
    + logicWire("M78 165 H290 V132 H350", c)
    + logicWire(`M${360 + out2} 120 H462`, revealed ? question.answer : null);

  // After answering, the value between the two gates is written on its wire
  const midLabel = revealed
    ? `<text class="logic-mid" x="258" y="66" text-anchor="middle">${question.mid}</text>`
    : "";

  return `
    <svg viewBox="0 0 520 210" role="img" aria-label="${logicCircuitLabel(question, revealed)}">
      ${wires}
      ${logicGateSVG(question.gate1, 190, 75)}
      ${logicGateSVG(question.gate2, 360, 120)}
      ${midLabel}
      ${logicInputNode("A", a, 60, 45)}
      ${logicInputNode("B", b, 60, 105)}
      ${logicInputNode("C", c, 60, 165)}
      ${logicOutputNode(question.answer, 482, 120, revealed)}
    </svg>`;
}

function buildLogicCircuit(question, revealed) {
  return question.chained
    ? buildChainedCircuit(question, revealed)
    : buildSingleCircuit(question, revealed);
}

// ---------- 3. Questions ----------

function logicRandomBit() {
  return Math.random() < 0.5 ? 0 : 1;
}

function logicPick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createLogicQuestion(level) {
  if (level.chained) {
    const gate1 = logicPick(level.gates);
    const gate2 = logicPick(level.gates);
    const inputs = [logicRandomBit(), logicRandomBit(), logicRandomBit()];
    const mid = LOGIC_GATES[gate1].compute(inputs[0], inputs[1]);
    const answer = LOGIC_GATES[gate2].compute(mid, inputs[2]);
    return { chained: true, gate1, gate2, inputs, mid, answer, key: gate1 + gate2 + inputs.join("") };
  }

  const gate = logicPick(level.gates);
  const inputs = LOGIC_GATES[gate].inputs === 1
    ? [logicRandomBit()]
    : [logicRandomBit(), logicRandomBit()];
  const answer = LOGIC_GATES[gate].compute(...inputs);
  return { chained: false, gate, inputs, answer, key: gate + inputs.join("") };
}

// 10 questions, never the same question twice in a row
function createLogicRound(level) {
  const questions = [];
  while (questions.length < LOGIC_QUESTIONS_PER_ROUND) {
    const question = createLogicQuestion(level);
    const previous = questions[questions.length - 1];
    if (previous && previous.key === question.key) continue;
    questions.push(question);
  }
  return questions;
}

// ---------- 4. Feedback ----------

// Truth table of one gate, with the row of this question highlighted
function logicTruthTable(gate, inputs) {
  const twoInputs = LOGIC_GATES[gate].inputs === 2;
  const rows = twoInputs ? [[0, 0], [0, 1], [1, 0], [1, 1]] : [[0], [1]];
  const body = rows.map((row) => {
    const isCurrent = row.join("") === inputs.join("");
    const cells = row.map((value) => `<td>${value}</td>`).join("");
    return `<tr${isCurrent ? ' class="is-current"' : ""}>${cells}<td>${LOGIC_GATES[gate].compute(...row)}</td></tr>`;
  }).join("");

  return `
    <table class="logic-table">
      <caption>${gate} truth table</caption>
      <thead><tr><th scope="col">A</th>${twoInputs ? '<th scope="col">B</th>' : ""}<th scope="col">out</th></tr></thead>
      <tbody>${body}</tbody>
    </table>`;
}

function createLogicFeedback(question, isCorrect, isLastQuestion) {
  const title = isCorrect ? "Correct!" : `Not quite: the output is ${question.answer}.`;
  const [a, b, c] = question.inputs;
  let explanation;
  let table = "";

  if (question.chained) {
    const rules = question.gate1 === question.gate2
      ? LOGIC_GATES[question.gate1].rule
      : `${LOGIC_GATES[question.gate1].rule} ${LOGIC_GATES[question.gate2].rule}`;
    explanation = `First <strong>${a} ${question.gate1} ${b} = ${question.mid}</strong>, `
      + `then <strong>${question.mid} ${question.gate2} ${c} = ${question.answer}</strong>. ${rules}`;
  } else {
    const sum = question.inputs.length === 1
      ? `NOT ${a} = ${question.answer}`
      : `${a} ${question.gate} ${b} = ${question.answer}`;
    explanation = `<strong>${sum}</strong>. ${LOGIC_GATES[question.gate].rule}`;
    table = logicTruthTable(question.gate, question.inputs);
  }

  return `
    <div class="logic-feedback__text">
      <p class="logic-feedback__title">${title}</p>
      <p class="logic-feedback__rule">${explanation}</p>
    </div>
    ${table}
    <button class="button button--primary" id="logic-next" type="button">
      ${isLastQuestion ? "See result" : "Next question"} <span class="button__arrow" aria-hidden="true">→</span>
    </button>`;
}

// ---------- 5. Game state and page elements ----------

const logicState = {
  level: LOGIC_LEVELS[0],
  questions: [],
  index: 0,          // which question is shown (0–9)
  score: 0,
  results: [],       // true / false for every answered question
  answered: true,    // true while feedback is shown (no answering)
  playing: false,
};

const logicElements = {
  panel: document.getElementById("panel-logic"),
  levels: document.getElementById("logic-levels"),
  levelStat: document.getElementById("logic-level"),
  score: document.getElementById("logic-score"),
  number: document.getElementById("logic-number"),
  total: document.getElementById("logic-total"),
  dots: document.getElementById("logic-dots"),
  restart: document.getElementById("logic-restart"),
  begin: document.getElementById("logic-begin"),
  start: document.getElementById("logic-start"),
  play: document.getElementById("logic-play"),
  end: document.getElementById("logic-end"),
  count: document.getElementById("logic-count"),
  question: document.getElementById("logic-question"),
  circuit: document.getElementById("logic-circuit"),
  answers: document.querySelectorAll(".logic-answer"),
  feedback: document.getElementById("logic-feedback"),
  endLevel: document.getElementById("logic-end-level"),
  endScore: document.getElementById("logic-end-score"),
  endStars: document.getElementById("logic-end-stars"),
  endMessage: document.getElementById("logic-end-message"),
  again: document.getElementById("logic-again"),
  change: document.getElementById("logic-change"),
  status: document.getElementById("logic-status"),
};

function logicAnnounce(message) {
  logicElements.status.textContent = message;
}

// Shows one of the three views: "start", "play" or "end"
function showLogicView(name) {
  logicElements.start.hidden = name !== "start";
  logicElements.play.hidden = name !== "play";
  logicElements.end.hidden = name !== "end";
  logicElements.restart.hidden = name !== "play";
}

// ---------- 6. Level cards ----------

function renderLogicLevels() {
  logicElements.levels.innerHTML = LOGIC_LEVELS.map((level, index) => `
    <button class="logic-level" type="button" data-level="${level.id}"
            aria-pressed="${level === logicState.level}">
      <span class="logic-level__step">level ${index + 1}</span>
      <span class="logic-level__name">${level.name}</span>
      <span class="logic-level__desc">${level.description}</span>
      <span class="logic-level__icons">${level.gates.map(logicGateIcon).join("")}</span>
    </button>`).join("");
}

function selectLogicLevel(levelId) {
  logicState.level = LOGIC_LEVELS.find((level) => level.id === levelId);
  logicElements.levels.querySelectorAll(".logic-level").forEach((card) => {
    card.setAttribute("aria-pressed", String(card.dataset.level === levelId));
  });
  updateLogicStats();
}

// ---------- 7. Stats and progress dots ----------

function createLogicDots() {
  logicElements.dots.innerHTML = Array.from({ length: LOGIC_QUESTIONS_PER_ROUND }, (_, index) =>
    `<li><span class="visually-hidden">Question ${index + 1}: not answered</span></li>`).join("");
}

function updateLogicStats() {
  const { level, score, index, results, playing } = logicState;
  logicElements.levelStat.textContent = level.name;
  logicElements.score.textContent = score;
  logicElements.number.textContent = playing ? index + 1 : results.length;

  [...logicElements.dots.children].forEach((dot, i) => {
    const result = results[i];
    dot.className = result === true ? "is-correct"
      : result === false ? "is-wrong"
      : playing && i === index ? "is-current" : "";
    const text = result === true ? "correct" : result === false ? "wrong" : "not answered";
    dot.firstElementChild.textContent = `Question ${i + 1}: ${text}`;
  });
}

// ---------- 8. Game flow ----------

function startLogicRound() {
  Object.assign(logicState, {
    questions: createLogicRound(logicState.level),
    index: 0,
    score: 0,
    results: [],
    playing: true,
  });
  showLogicView("play");
  showLogicQuestion();
  logicAnnounce(`${logicState.level.name} level. Question 1 of ${LOGIC_QUESTIONS_PER_ROUND}.`);
}

function showLogicQuestion() {
  const question = logicState.questions[logicState.index];
  logicState.answered = false;

  logicElements.count.textContent =
    `question ${logicState.index + 1} of ${LOGIC_QUESTIONS_PER_ROUND}`;
  logicElements.question.innerHTML = question.chained
    ? `Follow the signal: what comes out of the <em>${question.gate2}</em> gate?`
    : `What does this <em>${question.gate}</em> gate output?`;
  logicElements.circuit.innerHTML = buildLogicCircuit(question, false);

  logicElements.answers.forEach((button) => {
    button.disabled = false;
    button.classList.remove("is-correct", "is-wrong");
  });
  logicElements.feedback.hidden = true;
  logicElements.feedback.innerHTML = "";
  updateLogicStats();
}

function answerLogic(value) {
  if (logicState.answered || !logicState.playing) return;
  logicState.answered = true;

  const question = logicState.questions[logicState.index];
  const isCorrect = value === question.answer;
  const isLast = logicState.index === LOGIC_QUESTIONS_PER_ROUND - 1;
  logicState.results[logicState.index] = isCorrect;
  if (isCorrect) logicState.score++;

  // Buttons: the chosen one turns teal (right) or rose (wrong); the right one is always shown
  logicElements.answers.forEach((button) => {
    const buttonValue = Number(button.dataset.answer);
    button.disabled = true;
    if (buttonValue === question.answer) button.classList.add("is-correct");
    else if (buttonValue === value) button.classList.add("is-wrong");
  });

  // Show the real output in the circuit, then the explanation
  logicElements.circuit.innerHTML = buildLogicCircuit(question, true);
  logicElements.feedback.className = `logic-feedback${isCorrect ? "" : " is-wrong"}`;
  logicElements.feedback.innerHTML = createLogicFeedback(question, isCorrect, isLast);
  logicElements.feedback.hidden = false;
  updateLogicStats();

  logicAnnounce(isCorrect
    ? `Correct! The output is ${question.answer}.`
    : `Not quite. The output is ${question.answer}.`);

  const next = document.getElementById("logic-next");
  next.focus({ preventScroll: true });
  logicElements.feedback.scrollIntoView({ block: "nearest" });
}

function nextLogicQuestion() {
  logicState.index++;
  if (logicState.index >= LOGIC_QUESTIONS_PER_ROUND) {
    finishLogicRound();
    return;
  }
  showLogicQuestion();
  logicElements.answers[0].focus({ preventScroll: true });
}

function finishLogicRound() {
  const { score, level } = logicState;
  const total = LOGIC_QUESTIONS_PER_ROUND;
  logicState.playing = false;
  logicState.answered = true;

  const stars = score >= 9 ? 3 : score >= 6 ? 2 : 1;
  const message = score === total ? "Perfect! Every signal went the right way."
    : score >= 8 ? "Great work: you really know your gates."
    : score >= 5 ? "Good job! Have a look at the truth tables and try again."
    : "Keep practising: every gate follows one simple rule. Try again!";

  logicElements.endLevel.textContent = level.name;
  logicElements.endScore.textContent = score;
  logicElements.endStars.innerHTML = "★".repeat(stars)
    + `<span class="is-empty">${"★".repeat(3 - stars)}</span>`;
  logicElements.endMessage.textContent = message;

  showLogicView("end");
  updateLogicStats();
  logicAnnounce(`Round complete. You scored ${score} out of ${total}. ${stars} of 3 stars.`);
  logicElements.again.focus({ preventScroll: true });
}

// Back to the level cards, with empty stats
function showLogicLevels() {
  Object.assign(logicState, { index: 0, score: 0, results: [], playing: false, answered: true });
  showLogicView("start");
  updateLogicStats();
  const selected = logicElements.levels.querySelector('[aria-pressed="true"]');
  if (selected) selected.focus({ preventScroll: true });
}

// ---------- 9. Start ----------
function initLogicGame() {
  if (!logicElements.panel || typeof LOGIC_GATES === "undefined") return;

  logicElements.total.textContent = LOGIC_QUESTIONS_PER_ROUND;
  renderLogicLevels();
  createLogicDots();
  updateLogicStats();

  logicElements.levels.addEventListener("click", (event) => {
    const card = event.target.closest(".logic-level");
    if (card) selectLogicLevel(card.dataset.level);
  });
  logicElements.begin.addEventListener("click", startLogicRound);
  logicElements.restart.addEventListener("click", startLogicRound);
  logicElements.again.addEventListener("click", startLogicRound);
  logicElements.change.addEventListener("click", showLogicLevels);

  logicElements.answers.forEach((button) => {
    button.addEventListener("click", () => answerLogic(Number(button.dataset.answer)));
  });

  // The "Next question" button is created again after every answer,
  // so one listener on the feedback box handles it
  logicElements.feedback.addEventListener("click", (event) => {
    if (event.target.closest("#logic-next")) nextLogicQuestion();
  });

  // Keyboard shortcut: 0 and 1 answer the question
  document.addEventListener("keydown", (event) => {
    if (event.key !== "0" && event.key !== "1") return;
    if (logicElements.panel.hidden || logicElements.play.hidden || logicState.answered) return;
    event.preventDefault();
    answerLogic(Number(event.key));
  });
}

initLogicGame();
